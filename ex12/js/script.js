const yearEl = document.getElementById("calendar-year");
const monthEl = document.getElementById("calendar-month");
const dayEl = document.getElementById("calendar-day");
const weekdayEl = document.getElementById("calendar-weekday");
const greetingEl = document.getElementById("greeting");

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

function formatVietnameseWeekday(date) {
  const raw = weekdayFormatter.format(date);
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function renderCalendar(day, month, year) {
  const targetDate = new Date(year, month - 1, day);
  yearEl.textContent = String(targetDate.getFullYear());
  monthEl.textContent = `Tháng ${targetDate.getMonth() + 1}`;
  dayEl.textContent = String(targetDate.getDate());
  weekdayEl.textContent = formatVietnameseWeekday(targetDate);
}

greetingEl.textContent = getTimeGreeting();
renderCalendar(24, 12, 2026);
