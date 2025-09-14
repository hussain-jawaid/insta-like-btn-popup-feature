const imageBox = document.querySelector(".center-box");
const heart = document.getElementById("heart");

function showHeart() {
  heart.classList.add("show");
  setTimeout(() => {
    heart.classList.remove("show");
  }, 1000);
}

imageBox.addEventListener("dblclick", showHeart);

// Keyboard accessibility: Enter or Space triggers heart
imageBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    showHeart();
  }
});
