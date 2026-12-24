const menu = document.getElementById("menu");
const dismissButton = menu?.querySelector('[data-bs-dismiss="drawer"]');

menu?.addEventListener("click", (event) => {
  if (menu.open && event.target.closest(".nav-link")) {
    dismissButton?.click();
  }
});
