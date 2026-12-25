export function configureKeyboardNavigation(next, previous) {
  window.addEventListener("keydown", (event) => {
    if (event.defaultPrevented) {
      return;
    }

    if (event.key === "ArrowRight" || event.key === "PageDown") {
      event.preventDefault();
      next();
    }

    if (event.key === "ArrowLeft" || event.key === "PageUp") {
      event.preventDefault();
      previous();
    }

    if (event.key === "Home") {
      event.preventDefault();
      previous(true);
    }
  });
}
