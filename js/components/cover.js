export function createCover(config, onOpen) {
  const cover = document.createElement("section");
  cover.className = "opening-cover cover-page";

  const bow = document.createElement("button");
  bow.type = "button";
  bow.className = "opening-bow";
  bow.setAttribute("aria-label", "Abrir o album");

  const bowArt = document.createElement("span");
  bowArt.className = "gift-bow";
  bowArt.setAttribute("aria-hidden", "true");

  const leftTail = document.createElement("span");
  leftTail.className = "gift-bow-tail gift-bow-tail--left";

  const rightTail = document.createElement("span");
  rightTail.className = "gift-bow-tail gift-bow-tail--right";

  const knot = document.createElement("span");
  knot.className = "gift-bow-knot";

  bowArt.append(leftTail, rightTail, knot);
  bow.append(bowArt);

  const title = document.createElement("h1");
  title.textContent = config.title;

  const invitation = document.createElement("p");
  invitation.className = "opening-invitation";
  invitation.textContent = config.invitation;

  const openHint = document.createElement("span");
  openHint.className = "opening-hint";
  openHint.textContent = "Toque no laco para abrir";

  cover.append(title, bow, invitation, openHint);

  bow.addEventListener("click", () => {
    if (bow.dataset.opening === "true") {
      return;
    }

    bow.dataset.opening = "true";
    bow.disabled = true;
    bow.classList.add("bow-opening");
    cover.classList.add("cover-opening");
    window.setTimeout(onOpen, 700);
  });

  return cover;
}
