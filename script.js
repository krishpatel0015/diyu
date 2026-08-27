// CHANGE THIS DATE to your own special day.
// Example: "2027-02-14T00:00:00"
const specialDate = new Date("2027-02-14T00:00:00").getTime();

function updateCountdown() {
  const now = Date.now();
  let distance = specialDate - now;

  if (distance <= 0) {
    document.getElementById("days").textContent = "❤️";
    document.getElementById("hours").textContent = "❤️";
    document.getElementById("minutes").textContent = "❤️";
    document.getElementById("seconds").textContent = "❤️";
    document.getElementById("countdownMessage").textContent =
      "Today is our special day! Happy Valentine's Day, Diyuu! 💕";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  distance %= 1000 * 60 * 60 * 24;
  const hours = Math.floor(distance / (1000 * 60 * 60));
  distance %= 1000 * 60 * 60;
  const minutes = Math.floor(distance / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2,"0");
  document.getElementById("hours").textContent = String(hours).padStart(2,"0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2,"0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2,"0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = ["♥","💗","💕","💖","♡"][Math.floor(Math.random()*5)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (5 + Math.random() * 7) + "s";
  heart.style.fontSize = (15 + Math.random() * 25) + "px";
  document.getElementById("hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 13000);
}
setInterval(createHeart, 650);

function showLove() {
  const messages = [
    "Diyuu, you are my favorite notification, favorite smile, and favorite person. ❤️",
    "If I had to choose again, I would still choose you. Every single time. 💕",
    "You make my heart happier than you probably realize. 🥰",
    "Official announcement: Diyuu is the cutest girl in my universe. 👑💗"
  ];
  document.getElementById("secret").textContent =
    messages[Math.floor(Math.random() * messages.length)];
}
