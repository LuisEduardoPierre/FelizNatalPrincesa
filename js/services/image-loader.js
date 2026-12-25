export function createImageElement(image) {
  const frame = document.createElement("div");
  frame.className = "photo-frame";

  if (!image?.src) {
    const placeholder = document.createElement("div");
    placeholder.className = "placeholder-photo";
    placeholder.setAttribute("role", "img");
    placeholder.setAttribute("aria-label", image?.alt || "Espaco reservado para fotografia");
    placeholder.textContent = "FOTO PLACEHOLDER";
    frame.append(placeholder);
    return frame;
  }

  const img = document.createElement("img");
  img.loading = "lazy";
  img.decoding = "async";
  img.alt = image.alt || "Fotografia da recordacao";
  img.src = image.src;
  img.style.objectPosition = image.position || "center";
  img.style.objectFit = image.fit || "cover";
  img.addEventListener("error", () => {
    frame.replaceChildren();
    const fallback = document.createElement("div");
    fallback.className = "placeholder-photo";
    fallback.setAttribute("role", "img");
    fallback.setAttribute("aria-label", image.alt || "Imagem indisponivel");
    fallback.textContent = "FOTOGRAFIA INDISPONIVEL";
    frame.append(fallback);
  });
  frame.append(img);
  return frame;
}
