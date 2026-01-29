const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

//yes but
yesBtn.addEventListener("click", () => {
  message.textContent = "Yipeeee, ty kanjengkuh";
  launchConfetti();
});

//no but
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 300 - 150;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

//jatuh hati
setInterval(() => {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💜";
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.animationDuration = (Math.random() * 3 + 2) + "s";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}, 300);

//buat hepi
function launchConfetti() {
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "absolute";
    confetti.style.width = "8px";
    confetti.style.height = "8px";
    confetti.style.backgroundColor = 
      `hsl(${Math.random()*360},100%,50%)`;
    confetti.style.left = "50%";
    confetti.style.top = "50%";
    confetti.style.borderRadius = "50%";
    document.body.appendChild(confetti);

    const x = Math.random() * 400 - 200;
    const y = Math.random() * 400 - 200;

    confetti.animate([
      { transform: "translate(0,0)" },
      { transform: `translate(${x}px, ${y}px)` }
    ], {
      duration: 1000,
      easing: "ease-out"
    });

    setTimeout(() => confetti.remove(), 1000);
  }
}
