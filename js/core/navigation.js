export class ExperienceNavigation {
  constructor(appElement, state) {
    this.appElement = appElement;
    this.state = state;
  }

  render(component) {
    this.appElement.replaceChildren(component);
  }

  goTo(screen, component) {
    if (this.state.book.isAnimating) {
      return false;
    }

    this.state.setAnimating(true);
    this.state.setScreen(screen);
    this.render(component);
    this.state.setAnimating(false);
    return true;
  }
}
