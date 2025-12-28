// Typing Animation
const texts = [
  "I am Ebad",
  "I am a Web Developer",
  "I am a Freelancer"
];

let i = 0, j = 0;
const textEl = document.querySelector(".typing-text");

function type() {
  if (j < texts[i].length) {
    textEl.textContent += texts[i][j];
    j++;
    setTimeout(type, 100);
  } else {
    setTimeout(erase, 2000);
  }
}

function erase() {
  if (j > 0) {
    textEl.textContent = texts[i].substring(0, j - 1);
    j--;
    setTimeout(erase, 50);
  } else {
    i = (i + 1) % texts.length;
    setTimeout(type, 500);
  }
}
type();

// Dark / Light Mode
function toggleTheme() {
  document.body.classList.toggle("light-theme");
}