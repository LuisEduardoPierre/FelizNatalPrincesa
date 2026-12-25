export class EventManager {
  constructor() {
    this.listeners = new Map();
  }

  on(name, listener) {
    if (!this.listeners.has(name)) {
      this.listeners.set(name, new Set());
    }
    this.listeners.get(name).add(listener);
  }

  emit(name, detail) {
    this.listeners.get(name)?.forEach((listener) => listener(detail));
  }
}
