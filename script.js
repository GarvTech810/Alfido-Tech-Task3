function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

const btn = document.getElementById("colorBtn");
const colorDisplay = document.getElementById("colorCode");

btn.addEventListener("click", () => {
  const newColor = getRandomColor();
  document.body.style.backgroundColor = newColor;
  colorDisplay.textContent = `Current Color: ${newColor}`;
  colorDisplay.classList.add("show");

  // Optional: add brief animation on color change
  colorDisplay.style.transition = "none";
  colorDisplay.style.transform = "scale(0.95)";
  setTimeout(() => {
    colorDisplay.style.transition = "transform 0.3s ease";
    colorDisplay.style.transform = "scale(1)";
  }, 50);
});
