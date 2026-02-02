const yes = document.getElementById("yes");
const no = document.getElementById("no");
const status = document.getElementById("status");
const counter = document.getElementById("counter");
const question = document.getElementById("question");

let attempts = 0;

yes.onclick = () => {
  document.body.innerHTML = `
    <h1 style="color:white; font-size:50px;">
      💖 YOU ARE MY VALENTINE 💖<br>
      Resistance was pointless 😈
    </h1>`;
};

no.onmouseover = () => {
  attempts++;

  // Move NO
  no.style.position = "absolute";
  no.style.left = Math.random() * (window.innerWidth - 80) + "px";
  no.style.top = Math.random() * (window.innerHeight - 50) + "px";

  // Shrink NO
  no.style.transform = `scale(${Math.max(0.3, 1 - attempts * 0.1)})`;

  // Grow YES
  yes.style.transform = `scale(${1 + attempts * 0.15})`;

  // Screen shake
  document.body.style.transform = `translate(${Math.random()*5}px, ${Math.random()*5}px)`;

  const messages = [
    "NO detected ❌",
    "Why are you like this 😐",
    "You’re overthinking this 😌",
    "This is embarrassing for you 😬",
    "System warning ⚠️",
    "Please cooperate 😭",
    "Last chance 😈",
    "Okay hacking reality now 💀"
  ];

  status.textContent = messages[Math.min(attempts, messages.length - 1)];
  counter.textContent = `NO attempts: ${attempts}`;

  // FINAL FORM
  if (attempts > 7) {
    no.textContent = "YES ❤️";
    no.style.background = "#ff004c";
    no.onclick = yes.onclick;
    status.textContent = "NO has evolved into YES 🧬";
  }
};
