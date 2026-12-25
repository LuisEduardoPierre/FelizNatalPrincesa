export function createEnding(config, onReplay, onFinish) {
  const ending = document.createElement("section");
  ending.className = "opening-letter letter-page fade-in ending-page";

  const heading = document.createElement("h1");
  heading.textContent = config.greeting;

  const message = document.createElement("p");
  message.className = "letter-message";
  message.textContent = config.message;

  const replay = document.createElement("button");
  replay.type = "button";
  replay.className = "opening-cta";
  replay.textContent = "Rever o album";
  replay.addEventListener("click", onReplay);

  const finish = document.createElement("button");
  finish.type = "button";
  finish.className = "opening-cta opening-cta--secondary";
  finish.textContent = "Fechar o livro";
  finish.addEventListener("click", onFinish);

  ending.append(heading, message, replay, finish);
  return ending;
}
