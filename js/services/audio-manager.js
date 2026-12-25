export class AudioManager {
  constructor(src = "") {
    this.audio = src ? new Audio(src) : null;
    this.isPlaying = false;
  }

  async play() {
    if (!this.audio) {
      throw new Error("Musica nao configurada.");
    }

    try {
      await this.audio.play();
      this.isPlaying = true;
    } catch (error) {
      this.isPlaying = false;
      throw error;
    }
  }

  pause() {
    if (this.audio) {
      this.audio.pause();
    }
    this.isPlaying = false;
  }

  toggle() {
    return this.isPlaying ? this.pause() : this.play();
  }

  isAvailable() {
    return Boolean(this.audio);
  }
}
