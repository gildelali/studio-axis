/*
  Image size reader
  Returns the pixel size of a WebP, PNG, JPEG or SVG file by reading its
  header, with no dependencies, so the generator can write width/height
  on every <img> (the browser then reserves the space before the image
  loads and the layout doesn't jump).

  addImageSizes(html, resolve) fills in width/height on any <img> that
  lacks them; resolve(src) maps a src attribute to a file path.
*/

import fs from "fs";

export function imageSize(file) {
  const buf = fs.readFileSync(file);

  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
  }

  if (buf.readUInt32BE(0) === 0x89504e47) return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };

  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      const marker = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
      }
      i += 2 + len;
    }
  }

  const text = buf.toString("utf8", 0, 2000);
  const svg = text.match(/<svg\b[^>]*>/);
  if (svg) {
    const w = svg[0].match(/\swidth="([\d.]+)(px)?"/);
    const h = svg[0].match(/\sheight="([\d.]+)(px)?"/);
    if (w && h) return { width: Math.round(+w[1]), height: Math.round(+h[1]) };
    const vb = svg[0].match(/viewBox="[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)"/);
    if (vb) return { width: Math.round(+vb[1]), height: Math.round(+vb[2]) };
  }

  throw new Error(`Can't read the size of ${file}`);
}

export function addImageSizes(html, resolve) {
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    if (/\swidth=/.test(tag) && /\sheight=/.test(tag)) return tag;
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (!src) return tag;
    const { width, height } = imageSize(resolve(src));
    // Multi-line tag: one attribute per line, same indent as src.
    const multi = tag.match(/(\r?\n)([ \t]*)src=/);
    if (multi) {
      const [, nl, indent] = multi;
      return tag.replace(/(\s*)(\/?>)$/, `${nl}${indent}width="${width}"${nl}${indent}height="${height}"$1$2`);
    }
    return tag.replace(/\s*(\/?>)$/, ` width="${width}" height="${height}" $1`);
  });
}
