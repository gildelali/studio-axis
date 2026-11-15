/*==============================
  Portfolio / Cookie Notice
  Studio Axis is a fictional studio built as a portfolio piece.
  This banner says so on first visit and explains that the site
  uses no tracking cookies. Closing it stores one flag in
  localStorage so it doesn't reappear; if storage is blocked the
  banner simply shows again next time.
==============================*/

const NOTICE_KEY = "studioaxis-notice";

const readFlag = () => {
  try {
    return localStorage.getItem(NOTICE_KEY);
  } catch {
    return null;
  }
};

const saveFlag = () => {
  try {
    localStorage.setItem(NOTICE_KEY, "1");
  } catch {
    /* storage blocked - nothing to do */
  }
};

if (!readFlag()) {
  // Pages in sub-folders (blog/, proyectos/, legal/) need "../" to reach legal/.
  const depth = document.documentElement.dataset.depth === "1" ? "../" : "";

  const notice = document.createElement("div");
  notice.className = "site-notice";
  notice.setAttribute("role", "region");
  notice.setAttribute("aria-label", "Aviso de portfolio y cookies");
  notice.innerHTML = `
    <div class="site-notice-text">
      <p>
        <strong>Studio Axis no es un estudio real.</strong>
        Es un proyecto de portfolio diseñado y desarrollado por
        <a href="https://github.com/gildelali" target="_blank" rel="noopener">Gilbert Delali Cudjoe</a>.
        No usamos cookies de seguimiento.
        <a href="${depth}legal/cookies.html">Más información</a>
      </p>
      <p class="site-notice-en" lang="en">
        This is not a real studio: it's a portfolio project. No tracking cookies are used.
      </p>
    </div>
    <button type="button" class="btn btn-primary site-notice-btn">Entendido</button>
  `;

  document.body.appendChild(notice);
  requestAnimationFrame(() => notice.classList.add("is-visible"));

  notice.querySelector(".site-notice-btn").addEventListener("click", () => {
    saveFlag();
    notice.classList.remove("is-visible");
    setTimeout(() => notice.remove(), 400);
  });
}
