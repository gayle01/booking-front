const PREFILL_STORAGE_KEY = "architect_booking_prefill_v1";
const THEME_STORAGE_KEY = "architect_booking_theme_v1";
const ACCESS_CODE_INPUT = document.getElementById("accessCode");
const ACCESS_HELP = document.getElementById("accessHelp");
const EXISTING_START = document.getElementById("existingStart");
const NEW_START = document.getElementById("newStart");
const root = document.documentElement;
const themeButtons = document.querySelectorAll(".theme-btn[data-theme]");

const ACCESS_CODE_DIRECTORY = {
  "SKY-2026-ALPHA": {
    firstName: "Ama",
    lastName: "Mensah",
    email: "ama.mensah@example.com",
    phone: "+233501234567",
    projectType: "Pre-Engagement Consultancy"
  },
  "SKY-2026-BETA": {
    firstName: "Kwame",
    lastName: "Owusu",
    email: "kwame.owusu@example.com",
    phone: "+233241112223",
    projectType: "Site Visit"
  }
};

function normalizeAccessCode(value) {
  return String(value || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

function findAccessPayload(rawCode) {
  const normalizedInput = normalizeAccessCode(rawCode);
  if (!normalizedInput) {
    return null;
  }
  const direct = ACCESS_CODE_DIRECTORY[rawCode];
  if (direct) {
    return direct;
  }
  const matchingKey = Object.keys(ACCESS_CODE_DIRECTORY).find(
    (key) => normalizeAccessCode(key) === normalizedInput
  );
  return matchingKey ? ACCESS_CODE_DIRECTORY[matchingKey] : null;
}

function setHelpMessage(type, text) {
  ACCESS_HELP.className = `entry-help ${type}`;
  ACCESS_HELP.textContent = text;
}

function applyTheme(theme) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  root.setAttribute("data-theme", nextTheme);
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  themeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.theme === nextTheme);
  });
}

function hydrateThemeFromStorage() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  applyTheme(savedTheme || "light");
}

function handleExistingStart() {
  const rawCode = ACCESS_CODE_INPUT.value.trim();
  if (!rawCode) {
    setHelpMessage("bad", "Enter your access code to continue.");
    return;
  }
  const payload = findAccessPayload(rawCode);
  if (!payload) {
    setHelpMessage("bad", "Code not found. Please check your access code.");
    return;
  }
  setHelpMessage("ok", "Code accepted. Redirecting to your booking form.");
  localStorage.setItem(PREFILL_STORAGE_KEY, JSON.stringify(payload));
  setTimeout(() => {
    window.location.href = "./index.html";
  }, 200);
}

function handleNewStart() {
  localStorage.removeItem(PREFILL_STORAGE_KEY);
  localStorage.removeItem("architect_booking_state_v1");
  window.location.href = "./index.html";
}

EXISTING_START.addEventListener("click", handleExistingStart);
NEW_START.addEventListener("click", handleNewStart);
ACCESS_CODE_INPUT.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    handleExistingStart();
  }
});

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyTheme(btn.dataset.theme || "light");
  });
});

hydrateThemeFromStorage();
