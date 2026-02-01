const colorPicker = document.getElementById("colorPicker");
const selectorBox = document.getElementById("selectorBox");
const boxes = document.querySelectorAll(".container .box:not(#selectorBox)");

colorPicker.addEventListener("input", () => {
  const baseColor = colorPicker.value;

  // First box shows selected color
  selectorBox.style.backgroundColor = baseColor;

  // Other boxes get random shades
  boxes.forEach(box => {
    box.style.backgroundColor = randomShade(baseColor);
  });
});

function randomShade(hex) {
  let r = parseInt(hex.substring(1, 3), 16);
  let g = parseInt(hex.substring(3, 5), 16);
  let b = parseInt(hex.substring(5, 7), 16);

  const offset = () => Math.floor(Math.random() * 60) - 30;

  return `rgb(${clamp(r + offset())}, ${clamp(g + offset())}, ${clamp(b + offset())})`;
}

function clamp(val) {
  return Math.max(0, Math.min(255, val));
}
