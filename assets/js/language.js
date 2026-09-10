let language = "pt";
let english;
let requestId = 0;
let loadFailed = false;
let loadAttempts = 0;

export function t(source) {
  if (language !== "en") return source;
  const key = source.trim().replace(/\s+/g, " ");
  let translation = english[key];
  // Project numbers are presentation, not part of the translated category.
  const numbered = key.match(/^(\d+\s*\/\s*)(.+)$/);
  if (!translation && numbered && english[numbered[2]]) {
    translation = numbered[1] + english[numbered[2]];
  }
  if (!translation) return source;
  return source.match(/^\s*/)[0] + translation + source.match(/\s*$/)[0];
}

export function initLanguage() {
  const controls = document.querySelector(".language-controls");
  const buttons = [...controls.querySelectorAll("[data-language]")];
  const records = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (
      node.textContent.trim() &&
      !node.parentElement.closest("script, style, .toast, [data-language]")
    ) {
      records.push({ node, source: node.textContent });
    }
  }
  records.push({
    node: document.querySelector("title").firstChild,
    source: document.title,
  });
  const attributes = [];
  document
    .querySelectorAll(
      "[aria-label], [alt], [title], meta[name='description'], meta[property^='og:'], meta[name^='twitter:']",
    )
    .forEach((element) => {
      if (element.matches(".theme-toggle, .menu-toggle, [data-language]"))
        return;
      for (const name of ["aria-label", "alt", "title", "content"]) {
        if (element.hasAttribute(name))
          attributes.push({
            element,
            name,
            source: element.getAttribute(name),
          });
      }
    });

  async function setLanguage(next) {
    const id = ++requestId;
    try {
      if (next === "en" && !english) {
        const moduleUrl =
          loadAttempts++ === 0
            ? "./locales/en.js"
            : `./locales/en.js?retry=${loadAttempts}`;
        english = (await import(moduleUrl)).default;
      }
    } catch {
      if (id !== requestId) return;
      loadFailed = true;
      document.querySelector(".toast").textContent =
        "Não foi possível carregar o inglês. Tente novamente.";
      document.querySelector(".toast").classList.add("is-visible");
      controls.hidden = false;
      return;
    }
    if (id !== requestId) return;
    if (loadFailed) {
      document.querySelector(".toast").textContent = "";
      document.querySelector(".toast").classList.remove("is-visible");
      loadFailed = false;
    }
    language = next;
    for (const { node, source } of records) node.textContent = t(source);
    for (const { element, name, source } of attributes)
      element.setAttribute(name, t(source));
    document.documentElement.lang = language === "en" ? "en" : "pt-BR";
    document.querySelector('meta[property="og:locale"]').content =
      language === "en" ? "en_US" : "pt_BR";
    buttons.forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.language === language),
      ),
    );
    try {
      localStorage.setItem("portfolio-language", language);
    } catch {
      /* Switching still works without storage. */
    }
    controls.hidden = false;
    document.dispatchEvent(new Event("languagechange"));
  }

  buttons.forEach((button) =>
    button.addEventListener("click", () =>
      setLanguage(button.dataset.language),
    ),
  );
  let saved = "pt";
  try {
    if (localStorage.getItem("portfolio-language") === "en") saved = "en";
  } catch {
    /* Portuguese is the default. */
  }
  return setLanguage(saved);
}
