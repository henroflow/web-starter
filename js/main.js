// Entry point. Loaded as a module, so it runs after the HTML is parsed.

// ---------- Theme toggle ----------
const themeToggle = document.querySelector("#theme-toggle");
const THEME_KEY = "theme";

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
}

const savedTheme =
  localStorage.getItem(THEME_KEY) ??
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem(THEME_KEY, next);
});

// ---------- Counter ----------
const countEl = document.querySelector("#count");
let count = 0;

function render() {
  countEl.textContent = count;
}

document.querySelector("#increment").addEventListener("click", () => {
  count++;
  render();
});

document.querySelector("#decrement").addEventListener("click", () => {
  count--;
  render();
});

document.querySelector("#reset").addEventListener("click", () => {
  count = 0;
  render();
});
