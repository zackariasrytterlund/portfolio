// ==========================================================================
// Mobilmenyn – öppna och stäng
// ==========================================================================

const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav__toggle");
const menuLinks = document.querySelectorAll(".nav__menu a");

function setMenuOpen(open) {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Close" : "Menu";
}

toggle.addEventListener("click", () => {
  const isOpen = toggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

// Stäng menyn när man klickar på en länk
menuLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

// Stäng menyn med Escape-tangenten
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setMenuOpen(false);
    toggle.focus();
  }
});

// Stäng menyn om fönstret blir desktop-brett
window.matchMedia("(min-width: 768px)").addEventListener("change", (event) => {
  if (event.matches) setMenuOpen(false);
});

// ==========================================================================
// Content slider – pilarna bläddrar ett kort i taget
// ==========================================================================

const track = document.querySelector(".slider__track");
const prevButton = document.querySelector(".slider__button--prev");
const nextButton = document.querySelector(".slider__button--next");

if (track && prevButton && nextButton) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Avståndet till nästa kort = kortets bredd + mellanrummet
  function step() {
    const card = track.querySelector(".media-card");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  }

  // Målet för pågående scrollning, så att snabba klick inte tappas bort
  let target = null;
  let scrollTimer;

  function scrollByCards(direction) {
    const maxScroll = track.scrollWidth - track.clientWidth;
    const start = target ?? track.scrollLeft;
    target = Math.min(Math.max(start + direction * step(), 0), maxScroll);

    track.scrollTo({
      left: target,
      behavior: reduceMotion.matches ? "auto" : "smooth",
    });
  }

  // När scrollningen har stannat finns inget mål kvar
  track.addEventListener("scroll", () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => (target = null), 150);
  }, { passive: true });

  // Gör pilen grå (disabled) i början och slutet
  function updateButtons() {
    const maxScroll = track.scrollWidth - track.clientWidth;
    prevButton.disabled = track.scrollLeft <= 1;
    nextButton.disabled = track.scrollLeft >= maxScroll - 1;
  }

  prevButton.addEventListener("click", () => scrollByCards(-1));
  nextButton.addEventListener("click", () => scrollByCards(1));
  track.addEventListener("scroll", updateButtons, { passive: true });
  window.addEventListener("resize", updateButtons);
  updateButtons();
}

// ==========================================================================
// Footer – klick på mejladressen kopierar den (Figma-annotation)
// ==========================================================================

const copyButton = document.querySelector("[data-copy]");
const copyStatus = document.querySelector("#copy-status");

if (copyButton) {
  const label = copyButton.querySelector(".footer__email-text");
  const address = copyButton.dataset.copy;
  let resetTimer;

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(address);
      label.textContent = "Copied!";
      copyStatus.textContent = "Email address copied to clipboard";
    } catch {
      // Om kopiering inte är tillåten: öppna mejlprogrammet i stället
      window.location.href = `mailto:${address}`;
      return;
    }

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      label.textContent = address;
      copyStatus.textContent = "Click to copy the email address";
    }, 2000);
  });
}

// ==========================================================================
// Selected Work – klick på en projektrad visar info (Figma: Work – Clicked)
// Syns på mobil. På desktop visas infon vid hover/fokus i stället.
// ==========================================================================

document.querySelectorAll(".project__toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const project = button.closest(".project");
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    project.classList.toggle("is-open", open);
  });
});

// ==========================================================================
// TILLFÄLLIGT – jämför bildbytet "wipe" och "dissolve" i Farmmate och TON.
// Knappen nere till höger växlar. Tas bort när du har valt.
// ==========================================================================

{
  const modes = ["wipe", "dissolve"];
  const root = document.documentElement;
  const start = new URLSearchParams(location.search).get("swap");
  root.dataset.swap = modes.includes(start) ? start : "wipe";

  const switcher = document.createElement("button");
  switcher.type = "button";
  switcher.style.cssText =
    "position:fixed;right:16px;bottom:16px;z-index:20;padding:10px 16px;" +
    "border-radius:999px;background:#111110;color:#f9c76a;font:500 16px/1 'Space Grotesk',sans-serif";
  const label = () => (switcher.textContent = `Bildbyte: ${root.dataset.swap} ⇄`);
  label();
  switcher.addEventListener("click", () => {
    root.dataset.swap = root.dataset.swap === "wipe" ? "dissolve" : "wipe";
    label();
  });
  document.body.append(switcher);
}
