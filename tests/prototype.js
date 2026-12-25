import { chromium } from "playwright";

const browser = await chromium.launch({
  headless: true,
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
});

async function validateViewport(viewport, expectedOrientation) {
  const page = await browser.newPage({ viewport });
  const errors = [];

  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });

  await page.goto("http://127.0.0.1:4173/prototype.html", {
    waitUntil: "networkidle",
  });
  await page.waitForSelector(".stf__parent");

  const statusBefore = await page.locator("#page-status").textContent();
  await page.locator("#next-page").click();
  await page.waitForTimeout(950);
  const statusAfter = await page.locator("#page-status").textContent();

  const eventText = await page.locator("#event-log").textContent();
  const orientationEvent = eventText.includes(expectedOrientation);

  await page.setViewportSize(
    expectedOrientation === "landscape"
      ? { width: 390, height: 844 }
      : { width: 1280, height: 900 },
  );
  await page.waitForTimeout(200);

  const bookVisible = await page.locator("#prototype-book").isVisible();
  const pageCount = await page.locator(".prototype-page").count();

  await page.close();

  if (errors.length) {
    throw new Error(`Erros no navegador (${viewport.width}px): ${errors.join("; ")}`);
  }
  if (statusBefore === statusAfter) {
    throw new Error(`A navegacao nao mudou o progresso em ${viewport.width}px.`);
  }
  if (!orientationEvent) {
    throw new Error(`Evento de orientacao "${expectedOrientation}" nao registrado.`);
  }
  if (!bookVisible || pageCount !== 6) {
    throw new Error("O livro ou a quantidade de paginas fisicas esta incorreta.");
  }
}

try {
  await validateViewport({ width: 1280, height: 900 }, "landscape");
  await validateViewport({ width: 390, height: 844 }, "portrait");
  console.log("Prototipo validado em desktop, mobile e apos resize.");
} finally {
  await browser.close();
}
