const sheetEl = document.getElementById("calendar-result");
const yearEl = document.getElementById("calendar-year");
const monthEl = document.getElementById("calendar-month");
const dayEl = document.getElementById("calendar-day");
const weekdayEl = document.getElementById("calendar-weekday");
const greetingEl = document.getElementById("greeting");
const formEl = document.getElementById("calendar-form");
const dayInput = document.getElementById("day-input");
const monthInput = document.getElementById("month-input");
const yearInput = document.getElementById("year-input");
const errorEl = document.getElementById("form-error");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
  weekday: "long",
});

function getTimeGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour <= 17) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function updateGreeting() {
  const nextGreeting = getTimeGreeting();
  if (greetingEl.textContent !== nextGreeting) {
    greetingEl.textContent = nextGreeting;
  }
}

function formatVietnameseWeekday(date) {
  const raw = weekdayFormatter.format(date);
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function applySheetContent(targetDate) {
  yearEl.textContent = String(targetDate.getFullYear());
  monthEl.textContent = `Tháng ${targetDate.getMonth() + 1}`;
  dayEl.textContent = String(targetDate.getDate());
  weekdayEl.textContent = formatVietnameseWeekday(targetDate);
}

function renderCalendar(day, month, year, animate = false) {
  const targetDate = new Date(year, month - 1, day);

  if (!animate) {
    applySheetContent(targetDate);
    return;
  }

  sheetEl.classList.add("is-updating");
  window.setTimeout(() => {
    applySheetContent(targetDate);
    sheetEl.classList.remove("is-updating");
  }, 140);
}

function isValidCalendarDate(day, month, year) {
  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
    return false;
  }
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  const candidate = new Date(year, month - 1, day);
  return (
    candidate.getFullYear() === year &&
    candidate.getMonth() === month - 1 &&
    candidate.getDate() === day
  );
}

function showFormError(message) {
  errorEl.textContent = message;
  errorEl.hidden = false;
}

function clearFormError() {
  errorEl.textContent = "";
  errorEl.hidden = true;
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();

  const day = Number.parseInt(dayInput.value, 10);
  const month = Number.parseInt(monthInput.value, 10);
  const year = Number.parseInt(yearInput.value, 10);

  if (!isValidCalendarDate(day, month, year)) {
    showFormError("Ngày tháng năm không hợp lệ. Vui lòng kiểm tra lại.");
    return;
  }

  clearFormError();
  renderCalendar(day, month, year, true);
});

updateGreeting();
window.setInterval(updateGreeting, 60000);
renderCalendar(24, 12, 2026);
