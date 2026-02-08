let musicStarted = false;

/* SCREEN NAVIGATION */
function nextScreen(num) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById("screen" + num).classList.add("active");

  // Start music on first interaction
  if (!musicStarted) {
    document.getElementById("bgMusic").play();
    musicStarted = true;
  }

  // Start typing effect on letter screen
  if (num === 4) {
    startTyping();
  }
}

/* TYPING EFFECT */
const letterLines = [
  "Hey my love,",
  "",
  "I don’t think you’ll ever truly understand how much you mean to me.",
  "You walked into my life so naturally, and somehow made everything feel lighter.",
  "",
  "With you, even ordinary moments feel special.",
  "Your presence comforts me, and your smile fixes my worst days.",
  "",
  "As your birthday comes closer, I want you to know how proud I am of you —",
  "of your heart, your strength, and the person you’re becoming.",
  "",
  "Thank you for loving me, choosing me, and being you.",
  "",
  "Always yours 💗"
];

let line = 0;
let char = 0;

function startTyping() {
  const letterBox = document.querySelector(".letter");
  letterBox.innerHTML = "";
  line = 0;
  char = 0;
  typeNext(letterBox);
}

function typeNext(box) {
  if (line >= letterLines.length) return;

  if (char === 0) {
    box.appendChild(document.createElement("p"));
  }

  box.lastChild.textContent += letterLines[line][char] || "";
  char++;

  if (char < letterLines[line].length) {
    setTimeout(() => typeNext(box), 40);
  } else {
    char = 0;
    line++;
    setTimeout(() => typeNext(box), 400);
  }
}

/* GLITTER CURSOR */
document.addEventListener("mousemove", e => {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";
  sparkle.style.left = e.clientX + "px";
  sparkle.style.top = e.clientY + "px";

  document.body.appendChild(sparkle);

  setTimeout(() => sparkle.remove(), 800);
});
