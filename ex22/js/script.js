const switchButton = document.querySelector(".cong-gat");
const status = document.querySelector(".trang-thai");

switchButton.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("toi");
  switchButton.setAttribute("aria-checked", String(isDark));

  status.textContent = isDark
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang bật).";
});
