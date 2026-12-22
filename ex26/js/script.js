const form = document.getElementById("frmClb");
const result = document.getElementById("ketQua");

if (form instanceof HTMLFormElement && result) {
  const clearResult = () => {
    result.hidden = true;
    result.classList.add("d-none");
    result.textContent = "";
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const requiredTextFields = form.querySelectorAll("#hoTen, #maSv");
    for (const field of requiredTextFields) {
      const onlyWhitespace = field.value.length > 0 && field.value.trim() === "";
      field.setCustomValidity(onlyWhitespace ? "Vui lòng nhập nội dung hợp lệ." : "");
    }
    if (!form.checkValidity()) {
      clearResult();
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get("hoTen") ?? "").trim();
    const studentId = String(data.get("maSv") ?? "").trim();
    const className = String(data.get("lop") ?? "");
    const skill = String(data.get("kn") ?? "");
    result.textContent = `Đăng ký thành công: ${name} (${studentId} - ${className}) | Kỹ năng: ${skill}`;
    result.hidden = false;
    result.classList.remove("d-none");
  });

  form.addEventListener("reset", () => {
    for (const field of form.querySelectorAll("#hoTen, #maSv")) {
      field.setCustomValidity("");
    }
    clearResult();
  });

  form.addEventListener("input", (event) => {
    if (event.target.matches("#hoTen, #maSv")) {
      event.target.setCustomValidity("");
    }
    if (!result.hidden) {
      clearResult();
    }
  });
}
