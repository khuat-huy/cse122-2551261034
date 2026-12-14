const hourTensEl = document.getElementById("hour-tens");
const hourOnesEl = document.getElementById("hour-ones");
const minuteTensEl = document.getElementById("minute-tens");
const minuteOnesEl = document.getElementById("minute-ones");
const secondTensEl = document.getElementById("second-tens");
const secondOnesEl = document.getElementById("second-ones");
const greetingEl = document.getElementById("greeting");

function setDigitImage(imgEl, digit) {
  const src = `images/0${digit}.gif`;
  if (!imgEl.getAttribute("src").endsWith(src)) {
    imgEl.src = src;
    imgEl.alt = String(digit);
  }
}

function setDigitPair(tensEl, onesEl, value) {
  const tens = Math.floor(value / 10);
  const ones = value % 10;
  setDigitImage(tensEl, tens);
  setDigitImage(onesEl, ones);
}

function renderClock(now = new Date()) {
  setDigitPair(hourTensEl, hourOnesEl, now.getHours());
  setDigitPair(minuteTensEl, minuteOnesEl, now.getMinutes());
  setDigitPair(secondTensEl, secondOnesEl, now.getSeconds());
}

function getTimeGreeting(hour) {
  if (hour < 12) {
    return "Chào buổi sáng";
  }
  if (hour <= 17) {
    return "Chào buổi chiều";
  }
  return "Chào buổi tối";
}

function updateClock() {
  const now = new Date();
  renderClock(now);
  const nextGreeting = getTimeGreeting(now.getHours());
  if (greetingEl.textContent !== nextGreeting) {
    greetingEl.textContent = nextGreeting;
  }
}

updateClock();
setInterval(updateClock, 1000);
