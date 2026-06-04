const state = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  projectType: "",
  bookingDate: "",
  bookingTime: "",
  meetingNotes: "",
  clientQueries: [],
  reviewRating: 0,
  reviewRecommendRating: 0,
  reviewText: "",
  reviewSubmitted: false,
  currency: "GHS",
  paid: false,
  paymentAmount: 0,
  paymentCurrency: "GHS",
  paymentReference: "",
  paymentProvider: "",
  reservationId: "",
  meetingType: ""
};

const INITIAL_STATE = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  projectType: "",
  bookingDate: "",
  bookingTime: "",
  meetingNotes: "",
  clientQueries: [],
  reviewRating: 0,
  reviewRecommendRating: 0,
  reviewText: "",
  reviewSubmitted: false,
  currency: "GHS",
  paid: false,
  paymentAmount: 0,
  paymentCurrency: "GHS",
  paymentReference: "",
  paymentProvider: "",
  reservationId: "",
  meetingType: ""
};

const pages = document.querySelectorAll(".page");
const stepNodes = document.querySelectorAll(".step");
const notesContinueButton = document.getElementById("toStep5");
const defaultTimes = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];
const siteVisitTimes = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00"];
const consultancyTimes = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00"
];
const siteVisitAllowedDays = new Set([3, 5, 6]); // Wed, Fri, Sat
const timeWrap = document.getElementById("timeWrap");
const projectTypeSelect = document.getElementById("projectType");
const progressLabel = document.getElementById("progressLabel");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");
const progressTrack = document.querySelector(".progress-track");
const finishButton = document.getElementById("finishBtn");
const reviewBox = document.getElementById("contact-modal");
const reviewInput = document.getElementById("review-comment");
const reviewForm = document.getElementById("contact-form");
const submitReviewButton = document.getElementById("submitReviewBtn");
const closeReviewButton = document.getElementById("close-modal");
const reviewMessage = document.getElementById("modal-desc");
const checklistRequirementNotice = document.getElementById("checklistRequirementNotice");
const feeAmount = document.getElementById("feeAmount");
const feeHint = document.getElementById("feeHint");
const calendarGrid = document.getElementById("calendarGrid");
const calendarTitle = document.getElementById("calendarTitle");
const calendarPicked = document.getElementById("calendarPicked");
const calendarRuleNotice = document.getElementById("calendarRuleNotice");
const calendarPrev = document.getElementById("calendarPrev");
const calendarNext = document.getElementById("calendarNext");
const COMPANY_EMAIL = "info@myskydevelopers.com";
const SUBMISSION_EMAIL = "info@myskydevelopers.com";
const LOCAL_API_BASE = "http://localhost:4001";
const RENDER_API_BASE = "https://booking-back-yifn.onrender.com";
const API_BASE =
  window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? LOCAL_API_BASE
    : RENDER_API_BASE;
const REVIEW_SUBMISSION_ENDPOINT = `${API_BASE}/api/send-review-email`;
const BOOKING_SUBMISSION_ENDPOINT = `${API_BASE}/api/send-booking-email`;
const BOOKING_CONFIRM_ENDPOINT = `${API_BASE}/api/bookings/confirm`;
const AVAILABILITY_ENDPOINT = `${API_BASE}/api/availability`;
const SLOT_RESERVE_ENDPOINT = `${API_BASE}/api/slots/reserve`;
const PAYMENT_INITIATE_ENDPOINT = `${API_BASE}/api/payments/initiate`;
const PAYMENT_VERIFY_ENDPOINT = `${API_BASE}/api/payments/verify`;
const PAYSTACK_TEST_PAGE_URL = "https://paystack.com/buy/sky-consultancy-test-nhiwyy";
const REVIEW_FALLBACK_ENDPOINT = "https://formsubmit.co/ajax/" + SUBMISSION_EMAIL;
const BOOKING_FALLBACK_ENDPOINT = "https://formsubmit.co/ajax/" + SUBMISSION_EMAIL;
const VIRTUAL_MEETING_LINK = "https://us04web.zoom.us/j/79643152047?pwd=APGjdVWSmKIFCUfFht9TdJJ1ue2Uyd.1";
const IN_PERSON_LOCATION_LINK = "https://maps.google.com/?q=11+Kwabena+Duffour+Road,+Accra,+Ghana";
const PROMO_END_DATE = "2026-03-01T23:59:59";
const STORAGE_KEY = "architect_booking_state_v2";
const PENDING_RESERVATION_KEY = "architect_booking_pending_reservation_v2";
const THEME_STORAGE_KEY = "architect_booking_theme_v1";
const STORAGE_CLEAR_ONCE_KEY = "architect_booking_cleared_once_v2";
const PREFILL_STORAGE_KEY = "architect_booking_prefill_v1";
const PAYSTACK_TEST_MODE_KEY = "architect_booking_paystack_test_mode_v1";
const PAYSTACK_CHECKOUT_DRAFT_KEY = "architect_booking_paystack_checkout_draft_v1";
const PRICING = {
  GHS: { discountedAmount: 2000, originalAmount: 5000, locale: "en-GH", currency: "GHS" },
  USD: { discountedAmount: 200, originalAmount: 500, locale: "en-US", currency: "USD" }
};
let calendarView = new Date();
let unavailableTimesForDate = "";
let unavailableTimesSet = new Set();
const root = document.documentElement;
const themeButtons = document.querySelectorAll(".theme-btn[data-theme]");
let currentStep = 1;

function shouldUsePaystackPageCheckout() {
  const url = new URL(window.location.href);
  return url.searchParams.get("paystackPage") === "1" || localStorage.getItem(PAYSTACK_TEST_MODE_KEY) === "true";
}

function isPaystackTestReturn() {
  const url = new URL(window.location.href);
  return url.searchParams.get("paystackReturn") === "1";
}

function resetPaymentState() {
  state.paid = false;
  state.paymentAmount = 0;
  state.paymentCurrency = "GHS";
  state.paymentReference = "";
  state.paymentProvider = "";
  persistState();
}

function savePaystackCheckoutDraft() {
  const draft = {
    firstName: state.firstName || "",
    lastName: state.lastName || "",
    email: state.email || "",
    phone: state.phone || "",
    projectType: state.projectType || "",
    bookingDate: state.bookingDate || "",
    bookingTime: state.bookingTime || "",
    meetingType: state.meetingType || "",
    currency: state.currency || "GHS"
  };
  localStorage.setItem(PAYSTACK_CHECKOUT_DRAFT_KEY, JSON.stringify(draft));
}

function restorePaystackCheckoutDraft() {
  const raw = localStorage.getItem(PAYSTACK_CHECKOUT_DRAFT_KEY);
  if (!raw) {
    return false;
  }

  try {
    const draft = JSON.parse(raw);
    let applied = false;

    if (draft && typeof draft === "object") {
      if (!state.firstName && draft.firstName) {
        state.firstName = draft.firstName;
        applied = true;
      }
      if (!state.lastName && draft.lastName) {
        state.lastName = draft.lastName;
        applied = true;
      }
      if (!state.email && draft.email) {
        state.email = draft.email;
        applied = true;
      }
      if (!state.phone && draft.phone) {
        state.phone = draft.phone;
        applied = true;
      }
      if (!state.projectType && draft.projectType) {
        state.projectType = draft.projectType;
        applied = true;
      }
      if (!state.bookingDate && draft.bookingDate) {
        state.bookingDate = draft.bookingDate;
        applied = true;
      }
      if (!state.bookingTime && draft.bookingTime) {
        state.bookingTime = draft.bookingTime;
        applied = true;
      }
      if (!state.meetingType && draft.meetingType) {
        state.meetingType = draft.meetingType;
        applied = true;
      }
      if (!state.currency && draft.currency) {
        state.currency = draft.currency;
        applied = true;
      }
    }

    if (applied) {
      persistState();
    }

    return applied;
  } catch {
    return false;
  }
}

function clearPaystackCheckoutDraft() {
  localStorage.removeItem(PAYSTACK_CHECKOUT_DRAFT_KEY);
}

function hasPaystackCheckoutDraft() {
  return Boolean(localStorage.getItem(PAYSTACK_CHECKOUT_DRAFT_KEY));
}

function shouldPreservePaystackCheckoutSelection() {
  return shouldUsePaystackPageCheckout() && (hasPaystackCheckoutDraft() || isPaystackTestReturn());
}

function isSiteVisitSelected() {
  return state.projectType === "Site Visit";
}

function isConsultancySelected() {
  return state.projectType === "Constultancy" || state.projectType === "Consultancy";
}

function isVirtualMeetingAllowed() {
  return !isSiteVisitSelected();
}

function getAvailableTimes() {
  if (isSiteVisitSelected()) {
    return siteVisitTimes;
  }
  if (isConsultancySelected()) {
    return consultancyTimes;
  }
  return defaultTimes;
}

function isPreEngagementConsultancySelected() {
  return state.projectType === "Pre-Engagement Consultancy";
}

function getLeadTimeHoursForService() {
  if (isSiteVisitSelected()) {
    return 48;
  }
  if (state.projectType === "Express Services") {
    return 4;
  }
  if (isConsultancySelected() || isPreEngagementConsultancySelected()) {
    return 24;
  }
  return 0;
}

function getLeadTimeNoticeText() {
  if (isSiteVisitSelected()) {
    return "Notice: Site Visit bookings must be at least 48 hours ahead.";
  }
  if (state.projectType === "Express Services") {
    return "Notice: Express Services bookings must be at least 4 hours ahead.";
  }
  if (isConsultancySelected() || isPreEngagementConsultancySelected()) {
    return "Notice: Consultancy bookings must be at least 24 hours ahead.";
  }
  if (!state.projectType) {
    return "Notice: Select a service type to view booking lead time rules.";
  }
  return "Notice: This service can be booked based on current availability.";
}

function updateLeadTimeNotice() {
  if (!calendarRuleNotice) {
    return;
  }
  calendarRuleNotice.textContent = getLeadTimeNoticeText();
}

function parseTimeToMinutes(timeValue) {
  const [hourPart, minutePart] = timeValue.split(":").map(Number);
  if (!Number.isFinite(hourPart) || !Number.isFinite(minutePart)) {
    return NaN;
  }
  return hourPart * 60 + minutePart;
}

function buildSlotDateTime(dateObj, timeValue) {
  const slotMinutes = parseTimeToMinutes(timeValue);
  if (!Number.isFinite(slotMinutes)) {
    return null;
  }
  const hour = Math.floor(slotMinutes / 60);
  const minute = slotMinutes % 60;
  return new Date(
    dateObj.getFullYear(),
    dateObj.getMonth(),
    dateObj.getDate(),
    hour,
    minute,
    0,
    0
  );
}

function isTimeSlotAvailableForDate(timeValue, dateObj) {
  if (!dateObj || Number.isNaN(dateObj.getTime())) {
    return false;
  }

  const slotDateTime = buildSlotDateTime(dateObj, timeValue);
  if (!slotDateTime) {
    return false;
  }

  const minAllowedDateTime = new Date(Date.now() + getLeadTimeHoursForService() * 60 * 60 * 1000);
  return slotDateTime >= minAllowedDateTime;
}

function isTimeSlotAvailable(timeValue) {
  if (!state.bookingDate) {
    return true;
  }
  const selectedDate = new Date(`${state.bookingDate}T00:00:00`);
  if (Number.isNaN(selectedDate.getTime())) {
    return true;
  }
  return isTimeSlotAvailableForDate(timeValue, selectedDate);
}

function hasAvailableTimeOnDate(dateObj) {
  const availableTimes = getAvailableTimes();
  return availableTimes.some((timeValue) => isTimeSlotAvailableForDate(timeValue, dateObj));
}

function isDateAllowedForService(dateObj) {
  let dayAllowed = dateObj.getDay() !== 0; // No Sundays by default
  if (isSiteVisitSelected()) {
    dayAllowed = siteVisitAllowedDays.has(dateObj.getDay());
  }

  if (!dayAllowed) {
    return false;
  }

  return hasAvailableTimeOnDate(dateObj);
}

function normalizeBookingSelectionForService() {
  const availableTimes = getAvailableTimes();
  if (state.bookingTime && !availableTimes.includes(state.bookingTime) && !shouldPreservePaystackCheckoutSelection()) {
    state.bookingTime = "";
  }

  if (!state.bookingDate) {
    return;
  }

  const selectedDate = new Date(`${state.bookingDate}T00:00:00`);
  if (Number.isNaN(selectedDate.getTime()) || !isDateAllowedForService(selectedDate)) {
    state.bookingDate = "";
    state.bookingTime = "";
    return;
  }

  if (state.bookingTime && !isTimeSlotAvailable(state.bookingTime) && !shouldPreservePaystackCheckoutSelection()) {
    state.bookingTime = "";
  }
}

function enforceMeetingTypeForService() {
  if (isSiteVisitSelected()) {
    state.meetingType = "in_person";
  }
}

function renderMeetingTypeOptions() {
  const virtualAllowed = isVirtualMeetingAllowed();

  document.querySelectorAll(".card[data-meeting]").forEach((card) => {
    const isVirtualCard = card.dataset.meeting === "virtual";
    const isDisabled = isVirtualCard && !virtualAllowed;
    card.classList.toggle("disabled", isDisabled);
    card.setAttribute("aria-disabled", isDisabled ? "true" : "false");
    if (isDisabled) {
      card.title = "Site Visit is available for in-person meetings only.";
    } else {
      card.removeAttribute("title");
    }
    card.classList.toggle("selected", card.dataset.meeting === state.meetingType);
  });
}

function updateNotesContinueState() {
  const selectedCount = document.querySelectorAll('input[name="clientQuery"]:checked').length;
  const totalCount = document.querySelectorAll('input[name="clientQuery"]').length;

  if (isConsultancySelected()) {
    notesContinueButton.disabled = selectedCount !== totalCount;
    return;
  }

  notesContinueButton.disabled = false;
}

function updateChecklistRequirementNotice() {
  if (!checklistRequirementNotice) {
    return;
  }

  if (isConsultancySelected()) {
    checklistRequirementNotice.textContent = "For consultancy, select all checklist items before you can continue.";
    return;
  }

  checklistRequirementNotice.textContent = "";
}

function isValidEmail(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

function isStep1Complete() {
  return Boolean(state.firstName && state.lastName && state.email && state.phone && state.projectType);
}

function isStep2Complete() {
  return Boolean(state.bookingDate && state.bookingTime);
}

function isStep3Complete() {
  return Boolean(state.meetingType);
}

function isStep4Complete() {
  const totalClientQueryCount = document.querySelectorAll('input[name="clientQuery"]').length;
  const selectedCount = Array.isArray(state.clientQueries) ? state.clientQueries.length : 0;
  if (!selectedCount) {
    return false;
  }
  if (isConsultancySelected()) {
    return selectedCount === totalClientQueryCount;
  }
  return true;
}

function getMaxAllowedStep() {
  let maxStep = 1;
  if (isStep1Complete()) {
    maxStep = 2;
  } else {
    return maxStep;
  }

  if (isStep2Complete()) {
    maxStep = 3;
  } else {
    return maxStep;
  }

  if (isStep3Complete()) {
    maxStep = 4;
  } else {
    return maxStep;
  }

  if (isStep4Complete()) {
    maxStep = 5;
  }

  return maxStep;
}

function getBlockedStepMessage() {
  if (!isStep1Complete()) {
    return "Fill in your first name, last name, email, phone number, and service type.";
  }
  if (!isStep2Complete()) {
    return "Choose a date and time.";
  }
  if (!isStep3Complete()) {
    return "Select virtual or face-to-face.";
  }
  if (!isStep4Complete()) {
    const totalClientQueryCount = document.querySelectorAll('input[name="clientQuery"]').length;
    if (isConsultancySelected() && state.clientQueries.length !== totalClientQueryCount) {
      return `For consultancy, tick all ${totalClientQueryCount} client query items to continue.`;
    }
    return "Please tick at least one client query to continue.";
  }
  return "";
}

function renderTimeSlots() {
  const availableTimes = getAvailableTimes();
  timeWrap.innerHTML = "";

  availableTimes.forEach((timeValue) => {
    const button = document.createElement("button");
    button.className = "time-btn";
    button.textContent = timeValue;
    button.type = "button";
    const disabledByClock = !isTimeSlotAvailable(timeValue);
    const disabledByReservation =
      state.bookingDate &&
      unavailableTimesForDate === state.bookingDate &&
      unavailableTimesSet.has(timeValue);
    if (disabledByClock) {
      button.disabled = true;
      button.classList.add("past");
    }
    if (disabledByReservation) {
      button.disabled = true;
      button.classList.add("past");
      button.title = "Unavailable (already booked)";
    }
    button.addEventListener("click", () => {
      state.bookingTime = timeValue;
      document.querySelectorAll(".time-btn").forEach((x) => x.classList.remove("selected"));
      button.classList.add("selected");
      persistState();
      refreshSummary();
    });

    if (state.bookingTime === timeValue) {
      button.classList.add("selected");
    }
    timeWrap.appendChild(button);
  });
}

function go(step) {
  let activePage = null;
  currentStep = step;

  pages.forEach((p) => {
    const isActive = Number(p.dataset.page) === step;
    p.classList.toggle("active", isActive);
    p.classList.remove("is-entering");
    if (isActive) {
      activePage = p;
    }
  });

  if (activePage) {
    requestAnimationFrame(() => activePage.classList.add("is-entering"));
  }

  stepNodes.forEach((s) => {
    const nodeStep = Number(s.dataset.step);
    s.classList.toggle("active", nodeStep === step);
    s.classList.toggle("completed", nodeStep < step);
  });

  updateProgress(step);
}

function updateProgress(step) {
  const totalSteps = 5;
  const pct = Math.round((step / totalSteps) * 100);
  progressLabel.textContent = `Step ${step} of ${totalSteps}`;
  progressPercent.textContent = `${pct}%`;
  progressFill.style.width = `${pct}%`;
  progressTrack.setAttribute("aria-valuenow", String(step));
}

function saveDraftFromInputs() {
  state.firstName = document.getElementById("firstName").value.trim();
  state.lastName = document.getElementById("lastName").value.trim();
  state.email = document.getElementById("email").value.trim();
  state.phone = document.getElementById("phone").value.trim();
  state.projectType = document.getElementById("projectType").value;
  state.meetingNotes = document.getElementById("meetingNotes").value.trim();
  state.clientQueries = Array.from(document.querySelectorAll('input[name="clientQuery"]:checked')).map(
    (box) => box.value
  );
  persistState();
  refreshSummary();
}

function persistState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function hydrateStateFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return;
  }

  try {
    const saved = JSON.parse(raw);
    Object.assign(state, saved);
    if (saved.fullName && (!saved.firstName || !saved.lastName)) {
      const parts = String(saved.fullName).trim().split(/\s+/);
      state.firstName = state.firstName || parts.shift() || "";
      state.lastName = state.lastName || parts.join(" ") || "";
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function resetSessionState() {
  Object.assign(state, INITIAL_STATE);
  localStorage.removeItem(STORAGE_KEY);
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

function clearSavedStateOnce() {
  if (localStorage.getItem(STORAGE_CLEAR_ONCE_KEY)) {
    return;
  }
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(THEME_STORAGE_KEY);
  localStorage.setItem(STORAGE_CLEAR_ONCE_KEY, "true");
}

function applyPrefillFromStorage() {
  const raw = localStorage.getItem(PREFILL_STORAGE_KEY);
  if (!raw) {
    return false;
  }
  let applied = false;
  try {
    const payload = JSON.parse(raw);
    if (payload && typeof payload === "object") {
      if (payload.fullName && (!payload.firstName || !payload.lastName)) {
        const parts = String(payload.fullName).trim().split(/\s+/);
        state.firstName = parts.shift() || state.firstName;
        state.lastName = parts.join(" ") || state.lastName;
        applied = true;
      }
      state.firstName = payload.firstName || state.firstName;
      state.lastName = payload.lastName || state.lastName;
      state.email = payload.email || state.email;
      state.phone = payload.phone || state.phone;
      state.projectType = payload.projectType || state.projectType;
      applied = true;
    }
  } catch {
    // ignore malformed prefill data
  } finally {
    localStorage.removeItem(PREFILL_STORAGE_KEY);
  }
  return applied;
}

function syncUIFromState() {
  document.getElementById("firstName").value = state.firstName || "";
  document.getElementById("lastName").value = state.lastName || "";
  document.getElementById("email").value = state.email || "";
  document.getElementById("phone").value = state.phone || "";
  document.getElementById("projectType").value = state.projectType || "";
  document.getElementById("meetingNotes").value = state.meetingNotes || "";
  const selectedQueries = Array.isArray(state.clientQueries) ? state.clientQueries : [];
  document.querySelectorAll('input[name="clientQuery"]').forEach((box) => {
    box.checked = selectedQueries.includes(box.value);
  });
  document.querySelectorAll(".currency-btn[data-currency]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.currency === state.currency);
  });
  normalizeBookingSelectionForService();
  enforceMeetingTypeForService();
  updateLeadTimeNotice();
  updateChecklistRequirementNotice();
  renderTimeSlots();
  updateNotesContinueState();
  setReviewVisibility(false);
  reviewInput.value = state.reviewText || "";
  renderReviewRating();
  updateReviewSubmitState();

  renderMeetingTypeOptions();

  if (state.bookingDate) {
    const [year, month] = state.bookingDate.split("-").map(Number);
    if (year && month) {
      calendarView = new Date(year, month - 1, 1);
    }
  }
  renderCalendar();
}

function showMessage(type, text) {
  const box = document.getElementById("message");
  box.className = "msg " + type;
  box.textContent = text;
}

function clearMessage() {
  const box = document.getElementById("message");
  box.className = "msg";
  box.textContent = "";
}

function setReviewVisibility(isVisible) {
  if (!reviewBox) {
    return;
  }
  reviewBox.classList.toggle("hidden", !isVisible);
  if (isVisible) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      if (closeReviewButton) {
        closeReviewButton.focus();
      }
    }, 250);
  }
}

function showReviewMessage(type, text) {
  if (!reviewMessage) {
    return;
  }
  reviewMessage.className = type === "bad" ? "modal-desc bad" : "modal-desc ok";
  reviewMessage.textContent = text;
}

function clearReviewMessage() {
  if (!reviewMessage) {
    return;
  }
  reviewMessage.className = "modal-desc";
  reviewMessage.textContent = "Help us improve.";
}

function renderReviewRating() {
  const currentExperienceRating = String(Number(state.reviewRating) || "");
  const currentRecommendRating = String(Number(state.reviewRecommendRating) || "");
  const experienceRadio = document.querySelector(`input[name="review-rating"][value="${currentExperienceRating}"]`);
  const recommendRadio = document.querySelector(`input[name="review-recommend"][value="${currentRecommendRating}"]`);
  if (experienceRadio) {
    experienceRadio.checked = true;
  }
  if (recommendRadio) {
    recommendRadio.checked = true;
  }
}

function updateReviewSubmitState() {
  if (!submitReviewButton) {
    return;
  }
  submitReviewButton.disabled = Boolean(state.reviewSubmitted);
  submitReviewButton.textContent = state.reviewSubmitted ? "Review Submitted" : "Submit Review";
}

function formatDateDisplay(value) {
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

function formatTimeDisplay(value) {
  if (!value) {
    return "-";
  }
  const [hourPart, minutePart] = value.split(":").map(Number);
  if (!Number.isFinite(hourPart) || !Number.isFinite(minutePart)) {
    return value;
  }
  const dateObj = new Date(2000, 0, 1, hourPart, minutePart, 0, 0);
  return dateObj.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
}

function formatDateTimeDisplay(dateValue, timeValue) {
  if (!dateValue) {
    return "-";
  }
  const dateLabel = formatDateDisplay(dateValue);
  if (!timeValue) {
    return dateLabel;
  }
  return `${dateLabel} at ${formatTimeDisplay(timeValue)}`;
}

function formatDateISO(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function renderCalendar() {
  const year = calendarView.getFullYear();
  const month = calendarView.getMonth();
  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayIso = formatDateISO(new Date());

  calendarTitle.textContent = calendarView.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });

  calendarGrid.innerHTML = "";

  for (let i = 0; i < firstDayIndex; i += 1) {
    const empty = document.createElement("button");
    empty.type = "button";
    empty.className = "calendar-day empty";
    empty.disabled = true;
    calendarGrid.appendChild(empty);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateObj = new Date(year, month, day);
    const dateIso = formatDateISO(dateObj);
    const isToday = dateIso === todayIso;
    const isSelected = dateIso === state.bookingDate;
    const isPast = dateObj < new Date(new Date().setHours(0, 0, 0, 0));
    const isUnavailableForService = !isDateAllowedForService(dateObj);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "calendar-day";
    btn.textContent = String(day);
    btn.dataset.date = dateIso;

    if (isToday && !state.bookingDate) {
      btn.classList.add("today");
    }
    if (isSelected) {
      btn.classList.add("selected");
    }
    if (isPast || isUnavailableForService) {
      btn.classList.add("past");
      btn.disabled = true;
    }

    btn.addEventListener("click", () => {
      state.bookingDate = dateIso;
      normalizeBookingSelectionForService();
      persistState();
      renderCalendar();
      loadAvailabilityForDate(dateIso);
      refreshSummary();
    });

    calendarGrid.appendChild(btn);
  }

  calendarPicked.textContent = state.bookingDate
    ? `Selected: ${formatDateDisplay(state.bookingDate)}`
    : "No date selected";
}

async function loadAvailabilityForDate(dateIso) {
  unavailableTimesForDate = dateIso || "";
  unavailableTimesSet = new Set();
  if (!dateIso) {
    renderTimeSlots();
    return;
  }

  try {
    const response = await fetch(`${AVAILABILITY_ENDPOINT}?date=${encodeURIComponent(dateIso)}`, {
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error("Could not load availability.");
    const data = await response.json();
    const booked = Array.isArray(data.bookedTimes) ? data.bookedTimes : [];
    const reserved = Array.isArray(data.reservedTimes) ? data.reservedTimes : [];
    unavailableTimesSet = new Set([...booked, ...reserved]);
  } catch {
    // If availability can't be fetched (e.g. backend offline), keep local-only checks.
  } finally {
    if (state.bookingTime && unavailableTimesSet.has(state.bookingTime) && !shouldPreservePaystackCheckoutSelection()) {
      state.bookingTime = "";
      persistState();
    }
    renderTimeSlots();
    refreshSummary();
  }
}

function refreshTimeAvailabilityByClock() {
  const previousTime = state.bookingTime;
  const previousDate = state.bookingDate;
  normalizeBookingSelectionForService();
  renderCalendar();
  renderTimeSlots();
  if (previousTime !== state.bookingTime || previousDate !== state.bookingDate) {
    persistState();
    refreshSummary();
  }
}

function getSelectedPrice() {
  const selected = PRICING[state.currency] || PRICING.GHS;
  const promoActive = new Date() <= new Date(PROMO_END_DATE);
  const amount = promoActive ? selected.discountedAmount : selected.originalAmount;

  return { ...selected, amount, promoActive };
}

function getCheckoutPrice() {
  if (Number(state.paymentAmount) > 0 && state.paymentCurrency) {
    const selected = PRICING[state.paymentCurrency] || PRICING.GHS;
    return {
      ...selected,
      amount: state.paymentAmount,
      promoActive: false
    };
  }

  return getSelectedPrice();
}

function formatCurrencyAmount(currencyCode, amount, locale) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: 2
  }).format(amount);
}

function renderPricing() {
  const selected = getSelectedPrice();
  const formattedAmount = formatCurrencyAmount(selected.currency, selected.amount, selected.locale);

  if (selected.promoActive) {
    const formattedOriginal = formatCurrencyAmount(selected.currency, selected.originalAmount, selected.locale);
    feeAmount.innerHTML = `<span class="amount-original">${formattedOriginal}</span><span class="amount-discounted">${formattedAmount}</span>`;
    feeHint.textContent = "Promo runs till March 1, 2026.";
  } else {
    feeAmount.innerHTML = `<span class="amount-discounted">${formattedAmount}</span>`;
    feeHint.textContent = "Promo ended on March 1, 2026.";
  }

  persistState();
}

function refreshSummary() {
  const summary = document.getElementById("summary");
  const fullName = [state.firstName, state.lastName].filter(Boolean).join(" ").trim();
  const meetingLabel = state.meetingType === "virtual"
    ? "Virtual (Zoom)"
    : state.meetingType === "in_person"
      ? "Face to Face"
      : "Not selected";

  const paymentPill = state.paid
    ? `<span class="summary-pill paid">Paid</span>`
    : `<span class="summary-pill pending">No</span>`;
  const paymentRef = state.paymentReference
    ? `<span class="summary-subvalue">Ref: ${state.paymentReference}</span>`
    : "";
  const selected = getCheckoutPrice();
  const formattedAmount = formatCurrencyAmount(selected.currency, selected.amount, selected.locale);

  let deliveryBlock = `
    <div class="delivery-panel">
      <p class="delivery-title">Notification</p>
      <p class="delivery-note">An invoice and a summary will be sent to you once your booking is confirmed.</p>
    </div>
  `;

  if (state.meetingType === "virtual") {
    deliveryBlock = `
      <div class="delivery-panel">
        <p class="delivery-title">Notification</p>
        <p class="delivery-note">An invoice and a summary will be sent to you once your booking is confirmed.</p>
      </div>
    `;
  } else if (state.meetingType === "in_person") {
    deliveryBlock = `
      <div class="delivery-panel">
        <p class="delivery-title">Notification</p>
        <p class="delivery-note">An invoice and a summary will be sent to you once your booking is confirmed.</p>
      </div>
    `;
  }

  summary.innerHTML = `
    <h3 class="summary-heading">Booking Overview</h3>
    <div class="summary-grid">
      <div class="summary-item">
        <span class="summary-label">Client</span>
        <span class="summary-value">${fullName || "-"}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Email</span>
        <span class="summary-value">${state.email || "-"}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Phone</span>
        <span class="summary-value">${state.phone || "-"}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Service Type</span>
        <span class="summary-value">${state.projectType || "-"}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Meeting Type</span>
        <span class="summary-value">${meetingLabel}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Date & Time</span>
        <span class="summary-value">${formatDateTimeDisplay(state.bookingDate, state.bookingTime)}</span>
      </div>
      <div class="summary-item payment-row">
        <span class="summary-label">Payment</span>
        <span class="summary-value summary-payment">
          <span class="summary-payment-status">${paymentPill}</span>
          ${paymentRef}
        </span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Consultation Fee</span>
        <span class="summary-value">${formattedAmount}</span>
      </div>
      <div class="summary-item">
        <span class="summary-label">Currency</span>
        <span class="summary-value">${selected.currency}</span>
      </div>
    </div>
    ${deliveryBlock}
  `;
}

function getSelectedQuerySummary() {
  const selectedValues = Array.isArray(state.clientQueries) && state.clientQueries.length
    ? state.clientQueries
    : Array.from(document.querySelectorAll('input[name="clientQuery"]:checked')).map((box) => box.value);

  if (!selectedValues.length) {
    return "None";
  }

  const labelByValue = {};
  document.querySelectorAll('input[name="clientQuery"]').forEach((box) => {
    const label = box.closest("label");
    const labelText = label?.textContent?.replace(/\s+/g, " ").trim();
    if (box.value && labelText) {
      labelByValue[box.value] = labelText;
    }
  });

  return selectedValues.map((value) => labelByValue[value] || value).join(" | ");
}

function getBookingSummaryPayload() {
  const selected = getCheckoutPrice();
  const formattedAmount = formatCurrencyAmount(selected.currency, selected.amount, selected.locale);
  const meetingLabel = state.meetingType === "virtual" ? "Virtual (Zoom)" : "Face to Face";
  const notesValue = (state.meetingNotes || document.getElementById("meetingNotes")?.value || "").trim() || "-";
  const queryList = getSelectedQuerySummary();
  const fullName = [state.firstName, state.lastName].filter(Boolean).join(" ").trim() || "-";

  return {
    clientName: fullName,
    clientEmail: state.email || "-",
    clientPhone: state.phone || "-",
    serviceType: state.projectType || "-",
    bookingDate: formatDateDisplay(state.bookingDate),
    bookingTime: formatTimeDisplay(state.bookingTime),
    meetingType: meetingLabel,
    clientQueries: queryList,
    selectedChecklist: queryList,
    notes: notesValue,
    meetingNotes: notesValue,
    fee: formattedAmount,
    currency: selected.currency,
    consultationFeeAmount: selected.amount,
    consultationFeeCurrency: selected.currency,
    consultationFeeFormatted: formattedAmount,
    paymentStatus: state.paid ? "paid" : "pending"
  };
}

function setFinishButtonLoading(isLoading) {
  finishButton.disabled = isLoading;
  if (isLoading) {
    finishButton.textContent = state.paid ? "Finishing..." : "Redirecting...";
    return;
  }
  finishButton.textContent = state.paid ? "Finish Booking" : "Pay & Continue";
}

async function startPaymentFlow() {
  if (!state.email) {
    throw new Error("Email is required before payment.");
  }
  if (!state.bookingDate || !state.bookingTime) {
    throw new Error("Choose a date and time first.");
  }

  const selected = getSelectedPrice();
  state.paymentAmount = selected.amount;
  state.paymentCurrency = selected.currency;
  savePaystackCheckoutDraft();
  const callbackUrl = window.location.href.split("#")[0].split("?")[0];

  const reserveResponse = await fetch(SLOT_RESERVE_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      date: state.bookingDate,
      time: state.bookingTime,
      email: state.email
    })
  });

  const reserveData = await reserveResponse.json().catch(() => ({}));
  if (!reserveResponse.ok) {
    await loadAvailabilityForDate(state.bookingDate);
    throw new Error(reserveData?.message || "Selected time is no longer available.");
  }

  state.reservationId = reserveData.reservationId;
  localStorage.setItem(PENDING_RESERVATION_KEY, reserveData.reservationId);
  persistState();
  refreshSummary();

  if (shouldUsePaystackPageCheckout()) {
    state.paymentProvider = "paystack_page";
    state.paymentReference = "";
    persistState();
    window.location.href = PAYSTACK_TEST_PAGE_URL;
    return;
  }

  const initiateResponse = await fetch(PAYMENT_INITIATE_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      email: state.email,
      amount: state.paymentAmount,
      currency: state.paymentCurrency,
      reservationId: reserveData.reservationId,
      callbackUrl,
      metadata: {
        reservationId: reserveData.reservationId,
        bookingDate: state.bookingDate,
        bookingTime: state.bookingTime,
        serviceType: state.projectType || "-",
        paymentAmount: state.paymentAmount,
        paymentCurrency: state.paymentCurrency
      }
    })
  });

  const initiateData = await initiateResponse.json().catch(() => ({}));
  if (!initiateResponse.ok || !initiateData.authorizationUrl) {
    throw new Error(initiateData?.message || "Could not start payment.");
  }

  state.paymentProvider = initiateData.provider || "";
  state.paymentReference = initiateData.reference || state.paymentReference || "";
  persistState();

  window.location.href = initiateData.authorizationUrl;
}

async function confirmBookingWithBackend() {
  const reservationId = state.reservationId || localStorage.getItem(PENDING_RESERVATION_KEY) || "";
  if (!reservationId) {
    throw new Error("Missing reservation. Please restart payment.");
  }
  if (!state.paymentReference) {
    throw new Error("Missing payment reference.");
  }

  const response = await fetch(BOOKING_CONFIRM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      reservationId,
      paymentReference: state.paymentReference,
      paymentProvider: state.paymentProvider,
      paymentAmount: getCheckoutPrice().amount,
      paymentCurrency: getCheckoutPrice().currency,
      bookingPayload: getBookingSummaryPayload()
    })
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.message || "Could not confirm booking.");
  }

  localStorage.removeItem(PENDING_RESERVATION_KEY);
  clearPaystackCheckoutDraft();

  state.reviewRating = 0;
  state.reviewRecommendRating = 0;
  state.reviewText = "";
  state.reviewSubmitted = false;
  persistState();
  refreshSummary();
  if (reviewInput) {
    reviewInput.value = "";
  }
  renderReviewRating();
  updateReviewSubmitState();
  clearReviewMessage();
  setReviewVisibility(true);
}

async function handlePaymentReturn() {
  const url = new URL(window.location.href);
  const reference = url.searchParams.get("reference") || url.searchParams.get("trxref") || "";
  const isPaystackTestReturn = url.searchParams.get("paystackReturn") === "1";

  if (!reference && !isPaystackTestReturn) {
    setFinishButtonLoading(false);
    return;
  }

  try {
    setFinishButtonLoading(true);
    if (reference) {
      const expectedPrice = getCheckoutPrice();
      const verifyResponse = await fetch(
        `${PAYMENT_VERIFY_ENDPOINT}/${encodeURIComponent(reference)}?amount=${encodeURIComponent(expectedPrice.amount)}&currency=${encodeURIComponent(expectedPrice.currency)}`,
        {
          headers: { Accept: "application/json" }
        }
      );
      const verifyData = await verifyResponse.json().catch(() => ({}));
      if (!verifyResponse.ok) {
        throw new Error(verifyData?.message || "Payment could not be verified.");
      }
      state.paymentProvider = verifyData.provider || state.paymentProvider || "";
    } else {
      state.paymentProvider = "paystack_page";
    }

    state.paid = true;
    state.paymentReference = reference || state.paymentReference || "paystack_page_test";
    state.reservationId = state.reservationId || localStorage.getItem(PENDING_RESERVATION_KEY) || "";
    persistState();
    refreshSummary();

    url.searchParams.delete("reference");
    url.searchParams.delete("trxref");
    window.history.replaceState({}, document.title, url.toString());

    go(5);
    showMessage("ok", "Payment verified. You can now finish the booking.");
  } catch (error) {
    showMessage("bad", error?.message || "Payment return could not be processed.");
  } finally {
    setFinishButtonLoading(false);
  }
}

async function submitBookingPayload(payload) {
  const requestBody = {
    _subject: "New Booking Submission",
    ...payload
  };

  try {
    const primaryResponse = await fetch(BOOKING_SUBMISSION_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    if (primaryResponse.ok) {
      return primaryResponse;
    }
  } catch {
    // Fall through to FormSubmit fallback.
  }

  const fallbackSummary = [
    "New booking summary",
    "",
    `Client: ${payload.clientName || "-"}`,
    `Email: ${payload.clientEmail || "-"}`,
    `Phone: ${payload.clientPhone || "-"}`,
    `Service Type: ${payload.serviceType || "-"}`,
    `Date: ${payload.bookingDate || "-"}`,
    `Time: ${payload.bookingTime || "-"}`,
    `Meeting Type: ${payload.meetingType || "-"}`,
    `Client Queries: ${payload.clientQueries || payload.selectedChecklist || "-"}`,
    `Notes: ${payload.notes || payload.meetingNotes || "-"}`,
    `Fee: ${payload.fee || "-"}`,
    `Currency: ${payload.currency || "-"}`
  ].join("\n");

  const fallbackBody = {
    _subject: "New Booking Submission",
    summary: fallbackSummary,
    ...payload
  };

  return fetch(BOOKING_FALLBACK_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(fallbackBody)
  });
}

async function sendBookingSummaryToCompany(payload) {
  const response = await submitBookingPayload(payload);
  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const data = await response.json();
      if (data?.error) {
        message = data.error;
      } else if (data?.message) {
        message = data.message;
      }
    } catch {
      // keep fallback message
    }
    throw new Error(message);
  }
}

function getReviewPayload() {
  const fullName = [state.firstName, state.lastName].filter(Boolean).join(" ").trim() || "-";
  return {
    clientName: fullName,
    clientEmail: state.email || "-",
    clientPhone: state.phone || "-",
    serviceType: state.projectType || "-",
    bookingDate: formatDateDisplay(state.bookingDate),
    bookingTime: formatTimeDisplay(state.bookingTime),
    experienceRating: state.reviewRating || 0,
    recommendRating: state.reviewRecommendRating || 0,
    comment: state.reviewText || "-"
  };
}

async function submitReviewPayload(payload) {
  const requestBody = {
    _subject: "New Review Submission",
    ...payload
  };

  try {
    const primaryResponse = await fetch(REVIEW_SUBMISSION_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    if (primaryResponse.ok) {
      return primaryResponse;
    }
  } catch {
    // Fall through to FormSubmit fallback.
  }

  const fallbackSummary = [
    "New client review",
    "",
    `Client: ${payload.clientName || "-"}`,
    `Email: ${payload.clientEmail || "-"}`,
    `Phone: ${payload.clientPhone || "-"}`,
    `Service Type: ${payload.serviceType || "-"}`,
    `Booking Date: ${payload.bookingDate || "-"}`,
    `Booking Time: ${payload.bookingTime || "-"}`,
    `Website Experience: ${payload.experienceRating || "-"}/5`,
    `Recommend Us: ${payload.recommendRating || "-"}/5`,
    `Comment: ${payload.comment || "-"}`
  ].join("\n");

  const fallbackBody = {
    _subject: "New Review Submission",
    summary: fallbackSummary,
    ...payload
  };

  return fetch(REVIEW_FALLBACK_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(fallbackBody)
  });
}

async function sendReviewToCompany(payload) {
  const response = await submitReviewPayload(payload);
  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const data = await response.json();
      if (data?.error) {
        message = data.error;
      } else if (data?.message) {
        message = data.message;
      }
    } catch {
      // keep fallback message
    }
    throw new Error(message);
  }
}

document.getElementById("toStep2").addEventListener("click", () => {
  state.firstName = document.getElementById("firstName").value.trim();
  state.lastName = document.getElementById("lastName").value.trim();
  const emailValue = document.getElementById("email").value.trim();
  state.email = emailValue;
  state.phone = document.getElementById("phone").value.trim();
  state.projectType = projectTypeSelect.value;

  if (!state.firstName || !state.lastName || !emailValue || !state.phone || !state.projectType) {
    alert("Fill in your first name, last name, email, phone number, and service type.");
    return;
  }
  if (!isValidEmail(emailValue)) {
    alert("Enter a valid email address (e.g., name@example.com).");
    return;
  }
  normalizeBookingSelectionForService();
  enforceMeetingTypeForService();
  persistState();
  clearMessage();
  go(2);
});

document.getElementById("backTo1").addEventListener("click", () => go(1));

stepNodes.forEach((node) => {
  node.setAttribute("role", "button");
  node.tabIndex = 0;

  const moveToStep = () => {
    const targetStep = Number(node.dataset.step);
    if (!Number.isFinite(targetStep)) {
      return;
    }
    saveDraftFromInputs();
    if (targetStep > currentStep) {
      const maxAllowed = getMaxAllowedStep();
      if (targetStep > maxAllowed) {
        alert(getBlockedStepMessage());
        return;
      }
    }
    clearMessage();
    go(targetStep);
  };

  node.addEventListener("click", moveToStep);
  node.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      moveToStep();
    }
  });
});

document.getElementById("toStep3").addEventListener("click", () => {
  if (!state.bookingDate || !state.bookingTime) {
    alert("Choose a date and time.");
    return;
  }
  persistState();
  clearMessage();
  go(3);
});

document.getElementById("backTo2").addEventListener("click", () => go(2));

projectTypeSelect.addEventListener("change", () => {
  state.projectType = projectTypeSelect.value;
  normalizeBookingSelectionForService();
  enforceMeetingTypeForService();
  updateLeadTimeNotice();
  renderTimeSlots();
  renderCalendar();
  renderMeetingTypeOptions();
  updateChecklistRequirementNotice();
  updateNotesContinueState();
  persistState();
  refreshSummary();
});

document.querySelectorAll('input[name="clientQuery"]').forEach((box) => {
  box.addEventListener("change", () => {
    updateNotesContinueState();
  });
});

calendarPrev.addEventListener("click", () => {
  calendarView = new Date(calendarView.getFullYear(), calendarView.getMonth() - 1, 1);
  renderCalendar();
});

calendarNext.addEventListener("click", () => {
  calendarView = new Date(calendarView.getFullYear(), calendarView.getMonth() + 1, 1);
  renderCalendar();
});

document.getElementById("toStep4").addEventListener("click", () => {
  enforceMeetingTypeForService();
  if (!state.meetingType) {
    showMessage("bad", "Select virtual or face-to-face.");
    return;
  }
  persistState();
  clearMessage();
  go(4);
});

document.getElementById("backTo3").addEventListener("click", () => go(3));
document.getElementById("toStep5").addEventListener("click", () => {
  state.meetingNotes = document.getElementById("meetingNotes").value.trim();
  state.clientQueries = Array.from(document.querySelectorAll('input[name="clientQuery"]:checked')).map(
    (box) => box.value
  );
  const totalClientQueryCount = document.querySelectorAll('input[name="clientQuery"]').length;
  if (isConsultancySelected() && state.clientQueries.length !== totalClientQueryCount) {
    alert(`For consultancy, tick all ${totalClientQueryCount} client query items to continue.`);
    return;
  }
  if (!state.clientQueries.length) {
    alert("Please tick at least one client query to continue.");
    return;
  }
  persistState();
  clearMessage();
  go(5);
});
document.querySelectorAll(".currency-btn[data-currency]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.currency = btn.dataset.currency || "GHS";
    document.querySelectorAll(".currency-btn[data-currency]").forEach((x) => {
      x.classList.toggle("active", x === btn);
    });
    renderPricing();
    refreshSummary();
  });
});

document.getElementById("backTo4").addEventListener("click", () => go(4));

document.querySelectorAll(".card[data-meeting]").forEach((card) => {
  card.addEventListener("click", () => {
    if (card.dataset.meeting === "virtual" && !isVirtualMeetingAllowed()) {
      showMessage("bad", "Site Visit can only be booked as in-person.");
      return;
    }
    document.querySelectorAll(".card[data-meeting]").forEach((x) => x.classList.remove("selected"));
    card.classList.add("selected");
    state.meetingType = card.dataset.meeting;
    persistState();
    refreshSummary();
  });
});

document.getElementById("finishBtn").addEventListener("click", async () => {
  const blockedMessage = getBlockedStepMessage();
  if (blockedMessage) {
    showMessage("bad", blockedMessage);
    return;
  }
  if (!state.meetingType) {
    showMessage("bad", "Select virtual or face-to-face.");
    return;
  }

  try {
    setFinishButtonLoading(true);

    if (!state.paid) {
      await startPaymentFlow();
      return;
    }

    await confirmBookingWithBackend();
    showMessage("ok", "Booking confirmed. We’ve reserved your slot and sent a summary.");
  } catch (error) {
    showMessage("bad", error?.message || "Booking could not be completed.");
  } finally {
    setFinishButtonLoading(false);
  }
});

document.querySelectorAll('input[name="review-rating"]').forEach((input) => {
  input.addEventListener("change", () => {
    state.reviewRating = Number(input.value) || 0;
    persistState();
    clearReviewMessage();
  });
});

document.querySelectorAll('input[name="review-recommend"]').forEach((input) => {
  input.addEventListener("change", () => {
    state.reviewRecommendRating = Number(input.value) || 0;
    persistState();
    clearReviewMessage();
  });
});

if (reviewInput) {
  reviewInput.addEventListener("input", () => {
    state.reviewText = reviewInput.value.trim();
    persistState();
    clearReviewMessage();
  });
}

reviewForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  submitReviewButton.disabled = true;
  submitReviewButton.textContent = "Sending...";

  try {
    await sendReviewToCompany(getReviewPayload());
    state.reviewSubmitted = true;
    persistState();
    updateReviewSubmitState();
    showReviewMessage("ok", "Thanks for your review.");
    setTimeout(() => {
      setReviewVisibility(false);
    }, 400);
  } catch (error) {
    submitReviewButton.disabled = false;
    submitReviewButton.textContent = "Submit";
    showReviewMessage("bad", error?.message || "Could not send review automatically.");
  }
});

if (closeReviewButton) {
  closeReviewButton.addEventListener("click", () => {
    setReviewVisibility(false);
  });
}

if (reviewBox) {
  reviewBox.addEventListener("click", (event) => {
    if (event.target === reviewBox) {
      setReviewVisibility(false);
    }
  });
}

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyTheme(btn.dataset.theme || "light");
  });
});

function boot() {
  clearSavedStateOnce();
  hydrateThemeFromStorage();
  hydrateStateFromStorage();
  const prefillApplied = applyPrefillFromStorage();
  if (prefillApplied) {
    persistState();
  }
  if (shouldUsePaystackPageCheckout()) {
    restorePaystackCheckoutDraft();
  }
  if (shouldUsePaystackPageCheckout() && !isPaystackTestReturn()) {
    resetPaymentState();
  }
  syncUIFromState();
  clearMessage();
  go(1);
  renderPricing();
  setFinishButtonLoading(false);
  updateReviewSubmitState();
  clearReviewMessage();

  refreshSummary();
  renderCalendar();
  renderTimeSlots();
  if (state.bookingDate) {
    loadAvailabilityForDate(state.bookingDate);
  }
  if (shouldUsePaystackPageCheckout() && !isPaystackTestReturn()) {
    showMessage("ok", "Paystack test page mode is active.");
  }
  handlePaymentReturn();
  setInterval(refreshTimeAvailabilityByClock, 30000);
}

boot();




