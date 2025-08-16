let count = 0;
let goal = 0;
let interval = null;

const mantraBox = document.getElementById("mantra");
const countBox = document.getElementById("count");
const deitySelect = document.getElementById("deity");
const deityImage = document.getElementById("deity-image");
// Mantras for each God
const mantras = {
  shiva: "🕉 Om Namah Shivaya 🕉",
  ganesha: "🙏 Om Gan Ganapataye Namah 🙏",
  vishnu: "🌸 Om Namo Bhagavate Vasudevaya 🌸"
};
const images={
   shiva:"/static/images/shiva.jpg",
   ganesha:"/static/images/Ganesh.jpg",
   vishnu:"/static/images/vishnu.jpg"
};
// Change mantra when God is selected
deitySelect.addEventListener("change", () => {
  const selected = deitySelect.value;
  mantraBox.textContent = mantras[selected];
  deityImage.src = images[selected];
  resetJapam(); // reset counter on change
});

// Start japam
function startJapam() {
  if (!interval) {
    goal = parseInt(document.getElementById("goal").value) || 0;
    interval = setInterval(() => {
      count++;
      countBox.textContent = count;

      if (goal > 0 && count >= goal) {
        clearInterval(interval);
        interval = null;
        alert("🎉 Japam completed! 🎉");
      }
    }, 1000); // every 1 second
  }
}

// Pause japam
function pauseJapam() {
  clearInterval(interval);
  interval = null;
}

// Reset japam
function resetJapam() {
  clearInterval(interval);
  interval = null;
  count = 0;
  countBox.textContent = count;
}
