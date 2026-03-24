console.log("🚀 picoCTF Dark Mode Pro loaded");

const THEME_MAP = {
  dark:    "styles/dark.css",
  crimson: "styles/crimson.css",
  ash:     "styles/ash.css",
};

let currentTheme = null;

function applyTheme(theme) {
  if (currentTheme === theme && document.getElementById("pico-dark-link")) return;

  const existing = document.getElementById("pico-dark-link");
  if (existing) existing.remove();

  const file = THEME_MAP[theme] || THEME_MAP.dark;
  const link = document.createElement("link");
  link.id   = "pico-dark-link";
  link.rel  = "stylesheet";
  link.type = "text/css";
  link.href = chrome.runtime.getURL(file);

  document.documentElement.appendChild(link);
  currentTheme = theme;
  console.log(`🎨 Theme applied: ${theme}`);
}

function removeTheme() {
  const existing = document.getElementById("pico-dark-link");
  if (existing) existing.remove();
  currentTheme = null;
  console.log("💡 Dark mode disabled");
}

function init() {
  chrome.storage.sync.get(["theme", "enabled"], (data) => {
    const enabled = data.enabled !== false; // default ON
    if (enabled) {
      applyTheme(data.theme || "dark");
    } else {
      removeTheme();
    }
  });
}

// Initial apply
init();

// SPA route change detection
let lastURL = location.href;
const observer = new MutationObserver(() => {
  if (location.href !== lastURL) {
    lastURL = location.href;
    console.log("🔄 SPA navigation, re-applying");
    init();
  }
});
observer.observe(document.documentElement, { childList: true, subtree: false });

// Live updates when popup changes storage
chrome.storage.onChanged.addListener((changes) => {
  if (changes.enabled || changes.theme) {
    init();
  }
});
