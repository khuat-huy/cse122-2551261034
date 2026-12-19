const image = document.querySelector(".lab-image");
const controls = document.querySelector(".thanh-nut");
let activeButton = controls.querySelector('[aria-pressed="true"]');

controls.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-effect]");

  if (!button || button === activeButton) {
    return;
  }

  activeButton.setAttribute("aria-pressed", "false");
  button.setAttribute("aria-pressed", "true");
  image.dataset.effect = button.dataset.effect;
  activeButton = button;
});
