import { PageFlipService } from "./services/page-flip.js";

const bookElement = document.querySelector("#prototype-book");
const previousButton = document.querySelector("#previous-page");
const nextButton = document.querySelector("#next-page");
const restartButton = document.querySelector("#restart-prototype");
const statusOutput = document.querySelector("#page-status");
const eventLog = document.querySelector("#event-log");

const pageFlip = new PageFlipService();

function logEvent(name, detail = "") {
  const item = document.createElement("li");
  item.textContent = detail ? `${name}: ${detail}` : name;
  eventLog.prepend(item);
}

function updateStatus() {
  const current = pageFlip.getCurrentPageIndex() + 1;
  const total = pageFlip.getPageCount();
  statusOutput.value = `Pagina ${current} de ${total}`;
}

function bindEvents() {
  const book = pageFlip.instance;
  if (!book) {
    return;
  }

  book.on("init", (event) => {
    logEvent("init", `${event.data.mode}, pagina ${event.data.page + 1}`);
  });
  book.on("flip", (event) => {
    updateStatus();
    logEvent("flip", `pagina ${event.data + 1}`);
  });
  book.on("changeOrientation", (event) => {
    updateStatus();
    logEvent("changeOrientation", event.data);
  });
  book.on("changeState", (event) => {
    logEvent("changeState", event.data);
  });
}

function initializePrototype() {
  try {
    pageFlip.create(bookElement);
    bindEvents();
    updateStatus();
  } catch (error) {
    statusOutput.value = "Falha ao inicializar";
    logEvent("initialization-error", error.message);
  }
}

previousButton.addEventListener("click", () => pageFlip.flipPrev("top"));
nextButton.addEventListener("click", () => pageFlip.flipNext("top"));
restartButton.addEventListener("click", () => window.location.reload());

initializePrototype();
