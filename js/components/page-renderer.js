import { createImageElement } from "../services/image-loader.js";

export function renderMemoryPage(memory) {
  const page = document.createElement("article");
  page.className = `prototype-page memory-page memory-page--${memory.type}`;
  page.dataset.density = "soft";
  page.dataset.memoryId = memory.id;

  if (memory.decoration === "tape") {
    const tape = document.createElement("span");
    tape.className = "paper-tape paper-tape--top-left";
    tape.setAttribute("aria-hidden", "true");
    page.append(tape);
  }

  if (memory.sticker) {
    page.classList.add("memory-page--has-sticker");
    const sticker = document.createElement("img");
    sticker.className = `holiday-sticker holiday-sticker--${memory.sticker.position}`;
    sticker.src = `assets/images/decorations/${memory.sticker.image}`;
    sticker.alt = "";
    sticker.setAttribute("aria-hidden", "true");
    sticker.draggable = false;
    page.append(sticker);
  }

  const content = document.createElement("div");
  content.className = "memory-content";
  const images = Array.isArray(memory.images) ? memory.images : [];

  if (memory.type === "double-photo" && images.length > 1) {
    const pair = document.createElement("div");
    pair.className = "memory-double-grid";
    images.forEach((image) => pair.append(createImageElement(image)));
    content.append(pair);
  } else {
    if (memory.type === "double-photo") {
      page.classList.add("memory-page--single-photo");
    }
    images.forEach((image) => content.append(createImageElement(image)));
  }

  const text = document.createElement("div");
  text.className = "memory-text";

  if (memory.title) {
    const heading = document.createElement("h2");
    heading.textContent = memory.title;
    text.append(heading);
  }

  if (memory.date) {
    const date = document.createElement("time");
    date.textContent = memory.date;
    text.append(date);
  }

  if (memory.caption) {
    page.classList.add("memory-page--has-caption");
    const caption = document.createElement("p");
    caption.className = "memory-quote";
    caption.textContent = memory.caption;
    text.append(caption);
  }

  content.append(text);
  page.append(content);
  return page;
}

export function mountPhysicalPages(memories, coverTitle) {
  const pages = [];

  const frontCover = document.createElement("article");
  frontCover.className = "prototype-page page-cover";
  frontCover.dataset.density = "hard";
  const coverContent = document.createElement("div");
  coverContent.className = "page-content";
  const coverHeading = document.createElement("h2");
  coverHeading.textContent = coverTitle;
  coverContent.append(coverHeading);
  frontCover.append(coverContent);
  pages.push(frontCover);

  memories.forEach((memory) => pages.push(renderMemoryPage(memory)));

  const ending = document.createElement("article");
  ending.className = "prototype-page letter-page";
  ending.dataset.density = "soft";
  ending.dataset.pageKind = "ending";
  pages.push(ending);

  const backCover = document.createElement("article");
  backCover.className = "prototype-page page-back";
  backCover.dataset.density = "hard";
  backCover.innerHTML = "<div class='page-content'><h2>Contracapa</h2></div>";
  pages.push(backCover);

  return pages;
}
