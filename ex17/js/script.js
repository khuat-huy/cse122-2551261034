const form = document.getElementById("register-form");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");
const formStatus = document.getElementById("form-status");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldState(inputEl, isValid, message) {
  const feedbackEl = document.getElementById(`${inputEl.id}-feedback`);
  inputEl.classList.remove("is-valid", "is-invalid");
  feedbackEl.classList.remove("is-valid", "is-invalid");

  if (isValid) {
    inputEl.classList.add("is-valid");
    inputEl.setAttribute("aria-invalid", "false");
    feedbackEl.classList.add("is-valid");
    feedbackEl.textContent = "✓ Hợp lệ";
  } else {
    inputEl.classList.add("is-invalid");
    inputEl.setAttribute("aria-invalid", "true");
    feedbackEl.classList.add("is-invalid");
    feedbackEl.textContent = `✗ ${message}`;
  }

  return isValid;
}

function validateFullName() {
  const value = fullNameInput.value.trim();
  if (!value) {
    return setFieldState(fullNameInput, false, "Họ và tên không được để trống");
  }
  if (value.length < 2) {
    return setFieldState(fullNameInput, false, "Họ và tên phải có ít nhất 2 ký tự");
  }
  return setFieldState(fullNameInput, true);
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!value) {
    return setFieldState(emailInput, false, "Email không được để trống");
  }
  if (!value.includes("@")) {
    return setFieldState(emailInput, false, "Email không hợp lệ (thiếu @)");
  }
  const domainPart = value.split("@")[1] || "";
  if (!domainPart || !domainPart.includes(".")) {
    return setFieldState(emailInput, false, "Email không hợp lệ (thiếu tên miền)");
  }
  if (!EMAIL_PATTERN.test(value)) {
    return setFieldState(emailInput, false, "Email không đúng định dạng chuẩn");
  }
  return setFieldState(emailInput, true);
}

function validatePassword() {
  const value = passwordInput.value;
  if (!value) {
    return setFieldState(passwordInput, false, "Mật khẩu không được để trống");
  }
  if (value.length < 6) {
    return setFieldState(passwordInput, false, "Mật khẩu phải có ít nhất 6 ký tự");
  }
  return setFieldState(passwordInput, true);
}

function validateConfirmPassword() {
  const value = confirmPasswordInput.value;
  if (!value) {
    return setFieldState(
      confirmPasswordInput,
      false,
      "Vui lòng xác nhận lại mật khẩu"
    );
  }
  if (value !== passwordInput.value) {
    return setFieldState(confirmPasswordInput, false, "Mật khẩu xác nhận không khớp");
  }
  return setFieldState(confirmPasswordInput, true);
}

function hideStatus() {
  formStatus.hidden = true;
  formStatus.textContent = "";
}

fullNameInput.addEventListener("input", () => {
  hideStatus();
  validateFullName();
});

emailInput.addEventListener("input", () => {
  hideStatus();
  validateEmail();
});

passwordInput.addEventListener("input", () => {
  hideStatus();
  validatePassword();
  if (confirmPasswordInput.value.length > 0) {
    validateConfirmPassword();
  }
});

confirmPasswordInput.addEventListener("input", () => {
  hideStatus();
  validateConfirmPassword();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const isNameOk = validateFullName();
  const isEmailOk = validateEmail();
  const isPasswordOk = validatePassword();
  const isConfirmOk = validateConfirmPassword();

  if (isNameOk && isEmailOk && isPasswordOk && isConfirmOk) {
    formStatus.textContent = "✓ Đăng ký tài khoản thành công!";
    formStatus.hidden = false;
  } else {
    hideStatus();
  }
});
