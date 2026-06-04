export const pages = document.querySelectorAll(".page");
export const stepNodes = document.querySelectorAll(".step");
export const timeWrap = document.getElementById("timeWrap");
export const progressLabel = document.getElementById("progressLabel");
export const progressPercent = document.getElementById("progressPercent");
export const progressFill = document.getElementById("progressFill");
export const progressTrack = document.querySelector(".progress-track");
export const payButton = document.getElementById("mockPay");
export const feeAmount = document.getElementById("feeAmount");
export const feeHint = document.getElementById("feeHint");
export const calendarGrid = document.getElementById("calendarGrid");
export const calendarTitle = document.getElementById("calendarTitle");
export const calendarPicked = document.getElementById("calendarPicked");
export const calendarPrev = document.getElementById("calendarPrev");
export const calendarNext = document.getElementById("calendarNext");
export const fullNameInput = document.getElementById("fullName");
export const emailInput = document.getElementById("email");
export const projectTypeSelect = document.getElementById("projectType");
export const meetingNotesInput = document.getElementById("meetingNotes");
export const messageBox = document.getElementById("message");
export const summaryBox = document.getElementById("summary");
export const toStep2Btn = document.getElementById("toStep2");
export const backTo1Btn = document.getElementById("backTo1");
export const toStep3Btn = document.getElementById("toStep3");
export const backTo2Btn = document.getElementById("backTo2");
export const toStep4Btn = document.getElementById("toStep4");
export const backTo3Btn = document.getElementById("backTo3");
export const toStep5Btn = document.getElementById("toStep5");
export const backTo4Btn = document.getElementById("backTo4");
export const finishBtn = document.getElementById("finishBtn");
export const queryBoxes = document.querySelectorAll('input[name="clientQuery"]');
export const currencyButtons = document.querySelectorAll(".currency-btn[data-currency]");
export const meetingCards = document.querySelectorAll(".card[data-meeting]");
export const root = document.documentElement;
export const themeButtons = document.querySelectorAll(".theme-btn[data-theme]");

export function getSelectedClientQueries() {
  return Array.from(queryBoxes).filter((box) => box.checked).map((box) => box.value);
}

export function getTimeButtons() {
  return timeWrap.querySelectorAll(".time-btn");
}
