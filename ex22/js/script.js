const switchButton = document.querySelector(".cong-gat");

switchButton.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("toi");
  switchButton.setAttribute("aria-checked", String(isDark));
});
