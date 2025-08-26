// ⏳ Taymer funksiyasi
const countdownDate = new Date("2027-07-27T19:00:00").getTime();
const updateCountdown = setInterval(() => {
  const now = new Date().getTime();
  const distance = countdownDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = `${days} <span>kun</span>`;
  document.getElementById("hours").innerHTML = `${hours} <span>soat</span>`;
  document.getElementById("minutes").innerHTML = `${minutes} <span>daqiqa</span>`;
  document.getElementById("seconds").innerHTML = `${seconds} <span>soniya</span>`;

  if (distance < 0) {
    clearInterval(updateCountdown);
    document.querySelector(".countdown").style.display = "none";
    const congrats = document.getElementById("congrats-message");
    congrats.style.display = "block";
    congrats.style.animation = "fadeIn 2s ease forwards";
    return;
  }
}, 1000);