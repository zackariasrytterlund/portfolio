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
// Videor i slidern – spelas utan ljud när kortet syns, pausas annars.
// Med "minska rörelse" påslaget visas bara första bilden (poster).
// ==========================================================================

const autoplayVideos = document.querySelectorAll("video[data-autoplay]");

if (autoplayVideos.length && "IntersectionObserver" in window) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target: video, isIntersecting }) => {
        if (isIntersecting && !reduceMotion.matches) {
          video.play().catch(() => {}); // webbläsaren kan neka – då syns postern
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.4 }
  );

  autoplayVideos.forEach((video) => videoObserver.observe(video));

  // Om inställningen ändras medan sidan är öppen
  reduceMotion.addEventListener("change", () => {
    autoplayVideos.forEach((video) => {
      videoObserver.unobserve(video);
      video.pause();
      videoObserver.observe(video);
    });
  });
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

const projectButtons = document.querySelectorAll(".project__toggle");

function setProjectOpen(button, open) {
  button.setAttribute("aria-expanded", String(open));
  button.closest(".project").classList.toggle("is-open", open);
}

// Bara ett projekt kan vara öppet åt gången
function closeOtherProjects(except) {
  projectButtons.forEach((other) => {
    if (other !== except) setProjectOpen(other, false);
  });
}

projectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    closeOtherProjects(button);
    setProjectOpen(button, open);
  });
});

// Tryck någon annanstans på sidan stänger det öppna projektet
// (men inte klick i film-popupen, så att projektet är öppet när man stänger den)
document.addEventListener("click", (event) => {
  if (!event.target.closest(".project, .video-dialog")) closeOtherProjects(null);
});

// ==========================================================================
// Popup med projektfilm – öppnas av "Watch film/demo" i Selected Work.
// Familjehem har en stående version som används på mobil.
// ==========================================================================

const videoDialog = document.querySelector(".video-dialog");

if (videoDialog && typeof videoDialog.showModal === "function") {
  const dialogVideo = videoDialog.querySelector(".video-dialog__video");
  const dialogTitle = videoDialog.querySelector(".video-dialog__title");
  const isMobile = window.matchMedia("(max-width: 767px)");

  document.querySelectorAll(".project__link[data-video]").forEach((button) => {
    button.addEventListener("click", () => {
      const data = button.dataset;
      const mobile = isMobile.matches && data.videoMobile;
      const width = Number(mobile ? data.widthMobile : data.width);
      const height = Number(mobile ? data.heightMobile : data.height);

      videoDialog.style.setProperty("--ratio", width / height);
      dialogVideo.width = width;
      dialogVideo.height = height;
      dialogVideo.poster = mobile ? data.posterMobile : data.poster;
      dialogVideo.src = mobile ? data.videoMobile : data.video;
      dialogVideo.loop = "loop" in data;
      dialogTitle.textContent = data.title;

      videoDialog.showModal();
      dialogVideo.play().catch(() => {}); // om webbläsaren nekar kan man trycka på play
    });
  });

  videoDialog.querySelector(".video-dialog__close").addEventListener("click", () => videoDialog.close());

  // Klick utanför rutan (på den mörka bakgrunden) stänger popupen
  videoDialog.addEventListener("click", (event) => {
    const box = videoDialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right ||
                    event.clientY < box.top || event.clientY > box.bottom;
    if (event.target === videoDialog && outside) videoDialog.close();
  });

  // Stoppa filmen och sluta ladda när popupen stängs (även med Escape)
  videoDialog.addEventListener("close", () => {
    dialogVideo.pause();
    dialogVideo.removeAttribute("src");
    dialogVideo.load();
  });
}
