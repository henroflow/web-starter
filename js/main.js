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

// localStorage can throw when the browser blocks site data (some private modes),
// so these helpers fail quietly instead of stopping the whole script.
function readSavedTheme() {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage unavailable: the theme still applies, it just won't be remembered.
  }
}

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
applyTheme(readSavedTheme() ?? systemTheme);

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  saveTheme(next);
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
