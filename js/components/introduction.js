export function createIntroduction(config, onStart) {
  const letter = document.createElement("section");
  letter.className = "opening-letter letter-page fade-in";

  const heading = document.createElement("h1");
  heading.textContent = "Para voce";

  const message = document.createElement("p");
  message.className = "letter-message";
  message.textContent = config.message;

  const signature = document.createElement("p");
  signature.className = "letter-signature";
  signature.textContent = config.signature;

  const start = document.createElement("button");
  start.type = "button";
  start.className = "opening-cta";
  start.textContent = "Comecar nossa historia";
  start.addEventListener("click", onStart);

  letter.append(heading, message, signature, start);
  return letter;
}
