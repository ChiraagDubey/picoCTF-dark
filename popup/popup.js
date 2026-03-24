const toggle       = document.getElementById("dark-toggle");
const toggleRow    = document.querySelector(".toggle-row");
const toggleStatus = document.getElementById("toggle-status");
const themesSection = document.getElementById("themes-section");
const statusDot    = document.getElementById("status-dot");
const statusText   = document.getElementById("status-text");
const buttons      = document.querySelectorAll(".theme-btn");

// ── Apply enabled/disabled UI state ──
function setEnabledUI(enabled) {
  toggle.checked = enabled;

  if (enabled) {
    toggleRow.classList.add("is-on");
    toggleRow.classList.remove("is-off");
    toggleStatus.textContent = "Enabled";
    toggleStatus.classList.remove("off");
    themesSection.classList.remove("disabled");
    statusDot.classList.remove("off");
    statusText.textContent = "Active on picoCTF";
  } else {
    toggleRow.classList.remove("is-on");
    toggleRow.classList.add("is-off");
    toggleStatus.textContent = "Disabled";
    toggleStatus.classList.add("off");
    themesSection.classList.add("disabled");
    statusDot.classList.add("off");
    statusText.textContent = "Inactive";
  }
}

// ── Load saved state ──
chrome.storage.sync.get(["theme", "enabled"], (data) => {
  const currentTheme = data.theme || "dark";
  const enabled = data.enabled !== false; // default ON

  // Mark active theme button
  buttons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.theme === currentTheme);
  });

  setEnabledUI(enabled);
});

// ── Toggle switch ──
toggle.addEventListener("change", () => {
  const enabled = toggle.checked;
  chrome.storage.sync.set({ enabled });
  setEnabledUI(enabled);

  // Reload tab so content.js can react
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) chrome.tabs.reload(tabs[0].id);
  });
});

// ── Theme buttons ──
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const theme = btn.dataset.theme;
    chrome.storage.sync.set({ theme });

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) chrome.tabs.reload(tabs[0].id);
    });
  });
});
