function syncLanguage() {
  const lang = location.hash === "#en" ? "en" : "nb";
  document.documentElement.lang = lang;
  for (const article of document.querySelectorAll("article")) {
    article.hidden = article.lang !== lang;
  }
  for (const link of document.querySelectorAll("nav a")) {
    if (link.lang === lang) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  document.querySelector(".brand").hash = lang;
  document.title = document.querySelector("article:not([hidden]) h1").textContent + " | Deep Sea Match";
}
window.addEventListener("hashchange", () => {
  syncLanguage();
  window.scrollTo(0, 0);
});
syncLanguage();
