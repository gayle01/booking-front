export const state = {
  fullName: "",
  email: "",
  projectType: "",
  bookingDate: "",
  bookingTime: "",
  meetingNotes: "",
  clientQueries: [],
  currency: "GHS",
  paid: false,
  meetingType: ""
};

export const VIRTUAL_MEETING_LINK = "https://us04web.zoom.us/j/79643152047?pwd=APGjdVWSmKIFCUfFht9TdJJ1ue2Uyd.1";
export const IN_PERSON_LOCATION_LINK = "https://maps.google.com/?q=13+Kwabena+Duffuor+Road,+Accra,+Ghana";
export const TIMES = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];
export const PRICING = {
  GHS: { discountedAmount: 1500, originalAmount: 5000, locale: "en-GH", currency: "GHS" },
  USD: { discountedAmount: 150, originalAmount: 500, locale: "en-US", currency: "USD" }
};

const PROMO_END_DATE = "2026-03-01T23:59:59";
const STORAGE_KEY = "architect_booking_state_v1";
const THEME_STORAGE_KEY = "architect_booking_theme_v1";

function getDefaultState() {
  return {
    fullName: "",
    email: "",
    projectType: "",
    bookingDate: "",
    bookingTime: "",
    meetingNotes: "",
    clientQueries: [],
    currency: "GHS",
    paid: false,
    meetingType: ""
  };
}

export function persistState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function hydrateStateFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return;
  }

  try {
    const saved = JSON.parse(raw);
    Object.assign(state, saved);
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function clearBookingState() {
  Object.assign(state, getDefaultState());
  localStorage.removeItem(STORAGE_KEY);
}

export function applyTheme(theme, root, themeButtons) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  root.setAttribute("data-theme", nextTheme);
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);

  themeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.theme === nextTheme);
  });
}

export function hydrateThemeFromStorage(root, themeButtons) {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  applyTheme(savedTheme || "light", root, themeButtons);
}

export function getSelectedPrice() {
  const selected = PRICING[state.currency] || PRICING.GHS;
  const promoActive = new Date() <= new Date(PROMO_END_DATE);
  const amount = promoActive ? selected.discountedAmount : selected.originalAmount;

  return { ...selected, amount, promoActive };
}

export function formatCurrencyAmount(currencyCode, amount, locale) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: 2
  }).format(amount);
}

export function formatDateDisplay(value) {
  if (!value) {
    return "-";
  }

  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

export function formatDateISO(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
