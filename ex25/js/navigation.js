import { Drawer } from "https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js";

const menu = document.getElementById("menu");

menu?.addEventListener("click", (event) => {
  if (menu.open && event.target.closest(".nav-link")) {
    Drawer.getInstance(menu)?.hide();
  }
});
