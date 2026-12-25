import { albumConfig } from "./config/album.js";
import { ExperienceState } from "./core/state.js";
import { ExperienceNavigation } from "./core/navigation.js";
import { createCover } from "./components/cover.js";
import { createIntroduction } from "./components/introduction.js";
import { createAlbum } from "./components/album.js";
import { createEnding } from "./components/ending.js";
import { createMusicPlayer } from "./components/music-player.js";
import { validateAlbumConfig } from "./utils/validation.js";
import { createCountdown } from "./components/countdown.js";
import { startSnow } from "./components/snow.js";

const app = document.querySelector("#app");

if (!app) {
  throw new Error("Elemento principal da aplicacao nao encontrado.");
}

const state = new ExperienceState("cover");
const navigation = new ExperienceNavigation(app, state);

function showIntroduction() {
  state.setOpen(true);
  state.setAnimating(false);
  const introduction = createIntroduction(albumConfig.introduction, showAlbumPlaceholder);
  navigation.goTo("introduction", introduction);

  if (!document.querySelector(".music-player")) {
    document.body.append(createMusicPlayer(albumConfig.music.src, albumConfig.music.title));
  }
}

function showAlbumPlaceholder() {
  const validationErrors = validateAlbumConfig(albumConfig);
  if (validationErrors.length) {
    const warning = document.createElement("section");
    warning.className = "opening-letter letter-page fade-in";
    const heading = document.createElement("h1");
    heading.textContent = "Conteudo incompleto";
    const description = document.createElement("p");
    description.className = "letter-message";
    description.textContent = validationErrors.join(" ");
    const back = document.createElement("button");
    back.type = "button";
    back.className = "opening-cta";
    back.textContent = "Rever a carta";
    back.addEventListener("click", showIntroduction);
    warning.append(heading, description, back);
    navigation.goTo("album", warning);
    return;
  }

  const album = createAlbum(albumConfig, state, showEnding, initializeOpening);
  navigation.goTo("album", album);
  window.dispatchEvent(new CustomEvent("album:ready"));
}

function showEnding() {
  const ending = createEnding(albumConfig.ending, showAlbumPlaceholder, initializeOpening);
  navigation.goTo("ending", ending);
}

function initializeOpening() {
  const cover = createCover(albumConfig.cover, showIntroduction);
  navigation.render(cover);
}

window.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && state.currentScreen === "cover") {
    const bow = app.querySelector(".opening-bow");
    bow?.click();
  }
});

function initializeExperience() {
  startSnow();

  const unlock = albumConfig.unlock;
  const unlockTime = unlock?.date ? new Date(unlock.date).getTime() : Number.NaN;
  const shouldLock =
    unlock?.enabled &&
    (!Number.isFinite(unlockTime) || Date.now() < unlockTime);

  if (shouldLock) {
    const countdown = createCountdown(unlock.date, initializeOpening);
    navigation.render(countdown);
    state.currentScreen = "locked";
    return;
  }

  initializeOpening();
}

initializeExperience();
