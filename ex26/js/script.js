const form = document.getElementById("frmClb");
const result = document.getElementById("ketQua");

if (form instanceof HTMLFormElement && result) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
  });
}
