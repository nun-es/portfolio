import { initLanguage, t } from "./language.js";

const root = document.documentElement;
const themeButton = document.querySelector(".theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

const backgroundVideos = document.querySelectorAll(".hero-video, .section-video");
if (backgroundVideos.length) {
  const visibleVideos = new Set();

  function updateBackgroundMotion() {
    for (const video of backgroundVideos) {
      if (!visibleVideos.has(video)) {
        video.pause();
        video.classList.remove("is-playing");
        continue;
      }
      video.muted = true;
      if (!video.getAttribute("src")) video.src = video.dataset.src;
      video.play().catch(() => {
        // Keep the poster visible if the browser blocks automatic playback.
      });
    }
  }

  for (const video of backgroundVideos) {
    video.addEventListener("playing", () => video.classList.add("is-playing"));
  }
  const videoObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) visibleVideos.add(entry.target);
      else visibleVideos.delete(entry.target);
    }
    updateBackgroundMotion();
  });
  for (const video of backgroundVideos) videoObserver.observe(video);
  // Retry with a user gesture on browsers that restrict muted autoplay.
  document.addEventListener("pointerdown", updateBackgroundMotion, { once: true });
  document.addEventListener("keydown", updateBackgroundMotion, { once: true });
}

function updateThemeLabel() {
  const dark = root.dataset.theme === "dark";
  themeButton.setAttribute(
    "aria-label",
    t(`Ativar tema ${dark ? "claro" : "escuro"}`),
  );
  themeMeta.content = dark ? "#111111" : "#fafafa";
}

themeButton.hidden = false;
updateThemeLabel();
themeButton.addEventListener("click", () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    /* Theme remains usable without browser storage. */
  }
  updateThemeLabel();
});

const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#site-menu");
const mobile = window.matchMedia("(max-width: 900px)");
root.classList.add("nav-enhanced");
menuButton.hidden = false;

function setMenu(open, restoreFocus = false) {
  menu.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", t(open ? "Fechar menu" : "Abrir menu"));
  if (restoreFocus) menuButton.focus();
}

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  setMenu(open);
  // The panel precedes the toggle in the desktop DOM. Move focus into it
  // when expanded so Tab visits the navigation links on small screens.
  if (open) menu.querySelector("a").focus();
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuButton.getAttribute("aria-expanded") === "true"
  )
    setMenu(false, true);
});
document.addEventListener("click", (event) => {
  if (
    !event.target.closest(".site-header") &&
    menu.classList.contains("is-open")
  )
    setMenu(false);
});
menu.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !mobile.matches) return;
  setMenu(false);
  const url = new URL(link.href);
  if (url.pathname === location.pathname && url.hash) {
    const section = document.getElementById(url.hash.slice(1));
    if (section) {
      section.setAttribute("tabindex", "-1");
      section.focus({ preventScroll: true });
      section.addEventListener(
        "blur",
        () => section.removeAttribute("tabindex"),
        { once: true },
      );
    }
  }
});
mobile.addEventListener("change", () =>
  setMenu(false, mobile.matches && menu.contains(document.activeElement)),
);

// For this short page, one calculation per frame keeps the current section
// correct on reverse scrolling, anchor jumps and the shorter contact section.
const sections = [...document.querySelectorAll("main > section[id]")];
if (sections.length) {
  const links = [...menu.querySelectorAll("[data-section]")];
  let scheduled = false;
  let activeSection;

  function updateCurrentSection() {
    scheduled = false;
    const marker = window.innerHeight * 0.35;
    const atBottom =
      window.scrollY + window.innerHeight >= root.scrollHeight - 4;
    const current = atBottom
      ? sections.at(-1).id
      : sections.find((section) => {
          const bounds = section.getBoundingClientRect();
          return bounds.top <= marker && bounds.bottom > marker;
        })?.id;
    if (current === activeSection) return;
    activeSection = current;
    for (const link of links) {
      if (link.dataset.section === current)
        link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  function scheduleSectionUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateCurrentSection);
  }

  window.addEventListener("scroll", scheduleSectionUpdate, { passive: true });
  window.addEventListener("resize", scheduleSectionUpdate);
  document.addEventListener("languagechange", scheduleSectionUpdate);
  document.fonts.ready.then(scheduleSectionUpdate);
  scheduleSectionUpdate();
}

const copyButton = document.querySelector(".copy-email");
const toast = document.querySelector(".toast");
let toastTimer;
let toastMessage;

function notify(message) {
  clearTimeout(toastTimer);
  toastMessage = message;
  toast.textContent = t(message);
  toast.classList.add("is-visible");
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
    toast.textContent = "";
  }, 5000);
}

if (copyButton) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(copyButton.dataset.email);
      notify("E-mail copiado!");
    } catch {
      // Select the visible address so it can still be copied manually.
      const address = document.querySelector(
        ".contact-email > span:last-child",
      );
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      notify(
        "Não foi possível copiar automaticamente. Selecione e copie o e-mail acima.",
      );
    }
  });
}

document.addEventListener("languagechange", () => {
  updateThemeLabel();
  menuButton.setAttribute(
    "aria-label",
    t(menu.classList.contains("is-open") ? "Fechar menu" : "Abrir menu"),
  );
  if (toastMessage && toast.classList.contains("is-visible"))
    toast.textContent = t(toastMessage);
});
const printButton = document.querySelector(".print-resume");
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener("click", () => window.print());
}
initLanguage();
