/*
  One-off image optimiser: converts every JPG/PNG/WebP in img/ (and
  any extra source folders passed on the command line) into resized
  WebP files in img/, then moves the originals to _original-images/.
  Usage: node scripts/optimize-images.mjs [extraFolder ...]
*/
import sharp from "sharp";
import fs from "fs";
import path from "path";

const OUT = "img";
const BACKUP = "_original-images";
const SMALL = /^(Inaki_Etxeberria|Lucia_Moreno|Javier_Ruiz|ainhoaallende|mikelolano|danielmora|raulvidal|sofiareyes)\./;

fs.mkdirSync(BACKUP, { recursive: true });
const sources = [OUT, ...process.argv.slice(2)];
let before = 0, after = 0;

for (const dir of sources) {
  for (const file of fs.readdirSync(dir)) {
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
    const src = path.join(dir, file);
    const name = path.parse(file).name;
    const dest = path.join(OUT, name + ".webp");
    const width = SMALL.test(file) ? 600 : 1600;
    const input = fs.readFileSync(src);
    const output = await sharp(input)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toBuffer();
    fs.renameSync(src, path.join(BACKUP, file));
    fs.writeFileSync(dest, output);
    before += input.length;
    after += output.length;
  }
}
console.log(`${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB`);
