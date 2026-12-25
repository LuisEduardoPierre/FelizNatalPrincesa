import { AudioManager } from "../services/audio-manager.js";

export function createMusicPlayer(src, title) {
  const manager = new AudioManager(src);
  const player = document.createElement("aside");
  player.className = "music-player";
  player.setAttribute("aria-label", "Controle de musica");

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Tocar";
  button.setAttribute("aria-pressed", "false");

  const label = document.createElement("span");
  label.textContent = title || "Musica opcional";

  button.addEventListener("click", async () => {
    try {
      await manager.toggle();
      const playing = manager.isPlaying;
      button.textContent = playing ? "Pausar" : "Tocar";
      button.setAttribute("aria-pressed", String(playing));
    } catch (error) {
      label.textContent = manager.isAvailable()
        ? "Musica indisponivel neste navegador"
        : "Musica nao configurada";
      button.disabled = true;
    }
  });

  player.append(button, label);
  player.manager = manager;
  return player;
}
