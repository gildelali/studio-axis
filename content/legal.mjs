/*
  Legal pages. Each entry becomes legal/<slug>.html.
  Studio Axis is a portfolio project, so these pages say so plainly
  and describe what the site really does with data.
*/

export const AUTHOR = {
  name: "Gilbert Delali Cudjoe",
  email: "gildelali@gmail.com",
  phone: "+34 745 091 851",
  phoneHref: "+34745091851",
  github: "https://github.com/gildelali",
  repo: "https://github.com/gildelali/studio-axis",
};

export const legalPages = [
  {
    slug: "aviso-legal",
    hero: "sketch.webp",
    heroAlt: "Revista de arquitectura abierta con fotografías y planos",
    title: "Aviso legal y créditos",
    navLabel: "Aviso legal",
    description:
      "Aviso legal de Studio Axis: un proyecto de portfolio ficticio diseñado y desarrollado por Gilbert Delali Cudjoe.",
    updated: "2026-11-15",
    body: `
<div class="article-callout">
  <strong>Studio Axis no es un estudio real.</strong> Este sitio web es un proyecto de portfolio creado con fines formativos y de demostración. No se ofrecen ni se contratan servicios de arquitectura a través de él.
</div>
<h2>Titular del sitio</h2>
<p>Este sitio ha sido diseñado y desarrollado por <strong>${AUTHOR.name}</strong> como parte de su portfolio profesional.</p>
<ul>
  <li>Correo electrónico: <a href="mailto:${AUTHOR.email}">${AUTHOR.email}</a></li>
  <li>Teléfono: <a href="tel:${AUTHOR.phoneHref}">${AUTHOR.phone}</a></li>
  <li>Código fuente: <a href="${AUTHOR.repo}" target="_blank" rel="noopener">${AUTHOR.repo.replace("https://", "")}</a></li>
</ul>
<h2>Contenido ficticio</h2>
<p>El nombre «Studio Axis», los proyectos, el equipo, los testimonios, las cifras, las direcciones y los artículos del blog son ficticios. Cualquier parecido con personas, empresas o proyectos reales es pura coincidencia.</p>
<h2>Condiciones de uso</h2>
<p>Puedes navegar libremente por el sitio. Si utilizas el formulario de contacto o el de la newsletter, el mensaje llegará al autor del portfolio, no a un estudio de arquitectura. Te pedimos que no envíes información sensible.</p>
<h2>Créditos</h2>
<ul>
  <li><strong>Diseño y desarrollo:</strong> ${AUTHOR.name}.</li>
  <li><strong>Tipografías:</strong> Marcellus y Poppins, de <a href="https://fonts.google.com" target="_blank" rel="noopener">Google Fonts</a> (licencia SIL Open Font License).</li>
  <li><strong>Iconos:</strong> <a href="https://fontawesome.com" target="_blank" rel="noopener">Font Awesome</a> (licencia gratuita).</li>
  <li><strong>Herramienta de compilación:</strong> <a href="https://vitejs.dev" target="_blank" rel="noopener">Vite</a>.</li>
  <li><strong>Envío de formularios:</strong> <a href="https://formsubmit.co" target="_blank" rel="noopener">FormSubmit</a>.</li>
  <li><strong>Fotografías:</strong> imágenes gratuitas de <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> y <a href="https://www.pexels.com" target="_blank" rel="noopener">Pexels</a>, utilizadas según la <a href="https://unsplash.com/license" target="_blank" rel="noopener">Licencia de Unsplash</a> y la <a href="https://www.pexels.com/license/" target="_blank" rel="noopener">Licencia de Pexels</a>. Gracias a todos los fotógrafos que comparten su trabajo. Si eres autor de alguna imagen y quieres que se te acredite por tu nombre o que se retire, escribe a <a href="mailto:${AUTHOR.email}">${AUTHOR.email}</a>.</li>
</ul>`,
  },
  {
    slug: "privacidad",
    hero: "contacthero.webp",
    heroAlt: "Cúpula de vidrio con patrón geométrico vista desde abajo",
    title: "Política de privacidad",
    navLabel: "Privacidad",
    description:
      "Cómo trata este sitio de portfolio los datos que envías a través de los formularios de contacto y newsletter.",
    updated: "2026-11-15",
    body: `
<div class="article-callout">
  Este es un sitio de portfolio. Solo se recogen los datos que tú mismo envías a través de los formularios, y nunca se venden ni se ceden a terceros con fines comerciales.
</div>
<h2>Responsable</h2>
<p>${AUTHOR.name}. Contacto: <a href="mailto:${AUTHOR.email}">${AUTHOR.email}</a>.</p>
<h2>Qué datos se recogen</h2>
<ul>
  <li><strong>Formulario de contacto:</strong> nombre, apellidos, correo electrónico, teléfono (opcional), tipo de proyecto, presupuesto (opcional) y mensaje.</li>
  <li><strong>Newsletter:</strong> únicamente tu correo electrónico.</li>
</ul>
<h2>Para qué se usan</h2>
<p>Exclusivamente para responder a tu mensaje. Como Studio Axis es ficticio, no se enviará ninguna newsletter periódica: la suscripción solo sirve para demostrar el funcionamiento del formulario.</p>
<h2>Quién los procesa</h2>
<p>Los formularios se envían a través de <a href="https://formsubmit.co" target="_blank" rel="noopener">FormSubmit</a>, que reenvía el mensaje por correo electrónico al responsable. Puedes consultar su política de privacidad en su web.</p>
<h2>Cuánto tiempo se conservan</h2>
<p>Los mensajes se conservan en el buzón de correo del responsable solo durante el tiempo necesario para responderlos, y se eliminan a petición del interesado.</p>
<h2>Tus derechos</h2>
<p>Puedes solicitar el acceso, la rectificación o la eliminación de tus datos escribiendo a <a href="mailto:${AUTHOR.email}">${AUTHOR.email}</a>. También tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener">aepd.es</a>).</p>`,
  },
  {
    slug: "cookies",
    hero: "footer4.webp",
    heroAlt: "Fila de casas de colores con fachadas históricas",
    title: "Política de cookies",
    navLabel: "Cookies",
    description:
      "Este sitio de portfolio no utiliza cookies de seguimiento ni de publicidad. Te explicamos qué se guarda en tu navegador.",
    updated: "2026-11-15",
    body: `
<div class="article-callout">
  Este sitio <strong>no utiliza cookies de análisis, publicidad ni seguimiento</strong>.
</div>
<h2>Qué se guarda en tu navegador</h2>
<p>Cuando cierras el aviso que aparece en la parte inferior de la pantalla, el sitio guarda un pequeño dato en el <em>almacenamiento local</em> de tu navegador (<code>studioaxis-notice</code>) para no volver a mostrártelo. Este dato no contiene información personal, no se envía a ningún servidor y puedes borrarlo en cualquier momento desde la configuración de tu navegador.</p>
<h2>Servicios de terceros</h2>
<p>Para mostrar correctamente el diseño, el sitio carga recursos de:</p>
<ul>
  <li><strong>Google Fonts</strong> (tipografías), que puede registrar tu dirección IP al servir los archivos.</li>
  <li><strong>cdnjs / Cloudflare</strong> (iconos de Font Awesome), con el mismo comportamiento técnico.</li>
</ul>
<p>Ninguno de estos servicios instala cookies de seguimiento a través de este sitio.</p>
<h2>Cómo volver a ver el aviso</h2>
<p>Si quieres volver a ver el aviso de portfolio, borra los datos de este sitio en tu navegador y recarga la página.</p>`,
  },
];
