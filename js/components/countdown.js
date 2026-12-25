export function createCountdown(unlockDate, onUnlocked) {
  const target = new Date(unlockDate);

  const lock = document.createElement("section");
  lock.className = "christmas-lock fade-in";
  lock.setAttribute("aria-label", "Conteudo bloqueado ate o Natal");

  const title = document.createElement("h1");
  title.textContent = "Nosso presente espera pelo Natal";

  const message = document.createElement("p");
  message.className = "christmas-lock-message";
  message.textContent = "O album sera liberado no dia 25 de dezembro.";

  const grid = document.createElement("div");
  grid.className = "countdown-grid";
  grid.setAttribute("role", "timer");
  grid.setAttribute("aria-live", "polite");

  const values = {};
  const units = [
    ["days", "dias"],
    ["hours", "horas"],
    ["minutes", "minutos"],
    ["seconds", "segundos"],
  ];

  units.forEach(([key, label]) => {
    const item = document.createElement("div");
    item.className = "countdown-item";

    const value = document.createElement("strong");
    value.className = "countdown-value";
    value.textContent = "00";

    const unit = document.createElement("span");
    unit.textContent = label;

    item.append(value, unit);
    grid.append(item);
    values[key] = value;
  });

  lock.append(title, message, grid);

  function update() {
    const remaining = target.getTime() - Date.now();

    if (!Number.isFinite(target.getTime())) {
      values.days.textContent = "00";
      values.hours.textContent = "00";
      values.minutes.textContent = "00";
      values.seconds.textContent = "00";
      message.textContent = "A data de liberacao configurada e invalida.";
      return;
    }

    if (remaining <= 0) {
      window.clearInterval(timer);
      onUnlocked();
      return;
    }

    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    values.days.textContent = String(days).padStart(2, "0");
    values.hours.textContent = String(hours).padStart(2, "0");
    values.minutes.textContent = String(minutes).padStart(2, "0");
    values.seconds.textContent = String(seconds).padStart(2, "0");
  }

  const timer = window.setInterval(update, 1000);
  update();
  lock.destroy = () => window.clearInterval(timer);

  return lock;
}
