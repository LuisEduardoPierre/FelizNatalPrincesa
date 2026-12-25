import { mountPhysicalPages } from "./page-renderer.js";
import { PageFlipService } from "../services/page-flip.js";
import { configureKeyboardNavigation } from "../utils/accessibility.js";

export function createAlbum(config, state, onEnding, onRestart) {
  const album = document.createElement("section");
  album.className = "album-experience";

  const stage = document.createElement("div");
  stage.className = "album-stage";

  const book = document.createElement("div");
  book.id = "memory-book";
  book.className = "prototype-book";

  mountPhysicalPages(config.memories, config.cover.title).forEach((page) => book.append(page));
  stage.append(book);

  const controls = document.createElement("nav");
  controls.className = "prototype-controls";
  controls.setAttribute("aria-label", "Controles do album");

  const previous = document.createElement("button");
  previous.type = "button";
  previous.textContent = "Anterior";

  const progress = document.createElement("output");
  progress.className = "album-progress";
  progress.setAttribute("aria-live", "polite");

  const next = document.createElement("button");
  next.type = "button";
  next.textContent = "Seguinte";

  controls.append(previous, progress, next);
  album.append(stage, controls);

  const pageFlip = new PageFlipService();
  let locked = false;

  function updateProgress() {
    const current = pageFlip.getCurrentPageIndex() + 1;
    const total = pageFlip.getPageCount();
    progress.value = `Pagina ${current} de ${total}`;
  }

  function previousPage() {
    if (!locked) {
      pageFlip.flipPrev("top");
    }
  }

  function nextPage() {
    if (!locked) {
      pageFlip.flipNext("top");
    }
  }

  function initialize() {
    try {
      const compactViewport = window.innerHeight <= 560;
      pageFlip.create(
        book,
        compactViewport
          ? {
              minWidth: 180,
              minHeight: 240,
            }
          : {},
      );
      pageFlip.instance.on("flip", (event) => {
        updateProgress();
        state.setPage(event.data, pageFlip.getPageCount());

        const endingIndex = Array.from(book.querySelectorAll(".prototype-page")).findIndex(
          (page) => page.dataset.pageKind === "ending",
        );
        if (event.data >= endingIndex) {
          onEnding();
        }
      });
      pageFlip.instance.on("changeState", (event) => {
        locked = event.data === "flipping" || event.data === "user_fold";
      });
      updateProgress();
    } catch (error) {
      progress.value = "Navegacao alternativa ativa";
      previous.addEventListener("click", () => window.history.back());
      next.addEventListener("click", () => onEnding());
      album.dataset.fallback = "true";
    }
  }

  previous.addEventListener("click", previousPage);
  next.addEventListener("click", nextPage);
  configureKeyboardNavigation(nextPage, previousPage);

  queueMicrotask(initialize);
  album.destroy = () => pageFlip.destroy();
  album.restart = onRestart;
  return album;
}
