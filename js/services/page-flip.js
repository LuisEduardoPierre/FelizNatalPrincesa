export class PageFlipService {
  constructor() {
    this.instance = null;
  }

  create(element, options = {}) {
    if (!element) {
      throw new Error("Elemento do livro nao foi informado.");
    }

    if (!window.St?.PageFlip) {
      throw new Error("StPageFlip nao foi carregado.");
    }

    this.destroy();

    const settings = {
      width: 420,
      height: 560,
      size: "stretch",
      minWidth: 280,
      maxWidth: 1200,
      minHeight: 373,
      maxHeight: 1600,
      maxShadowOpacity: 0.35,
      showCover: true,
      usePortrait: true,
      drawShadow: true,
      flippingTime: 850,
      mobileScrollSupport: true,
      showPageCorners: true,
      disableFlipByClick: false,
      ...options,
    };

    this.instance = new window.St.PageFlip(element, settings);
    this.instance.loadFromHTML(element.querySelectorAll(".prototype-page"));

    return this.instance;
  }

  destroy() {
    if (this.instance) {
      this.instance.destroy();
      this.instance = null;
    }
  }

  flipNext(corner = "top") {
    this.instance?.flipNext(corner);
  }

  flipPrev(corner = "top") {
    this.instance?.flipPrev(corner);
  }

  turnToPage(pageIndex) {
    this.instance?.turnToPage(pageIndex);
  }

  getCurrentPageIndex() {
    return this.instance?.getCurrentPageIndex() ?? 0;
  }

  getPageCount() {
    return this.instance?.getPageCount() ?? 0;
  }

  getOrientation() {
    return this.instance?.getOrientation() ?? "portrait";
  }

  getState() {
    return this.instance?.getState() ?? "read";
  }
}
