export class ExperienceState {
  constructor(initialScreen = "cover") {
    this.currentScreen = initialScreen;
    this.book = {
      isOpen: false,
      currentPage: 0,
      totalPages: 0,
      isAnimating: false,
    };
  }

  setScreen(screen) {
    this.currentScreen = screen;
  }

  setOpen(isOpen) {
    this.book.isOpen = isOpen;
  }

  setAnimating(isAnimating) {
    this.book.isAnimating = isAnimating;
  }

  setPage(currentPage, totalPages) {
    this.book.currentPage = currentPage;
    this.book.totalPages = totalPages;
  }
}
