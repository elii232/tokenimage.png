// Countdown Timer for Presale
function updatePresaleCountdown() {
  const countdown = document.getElementById('presale-countdown');
  const presaleStart = new Date('2025-11-11T12:00:00Z');
  const now = new Date();
  const diff = presaleStart - now;
  const buySection = document.getElementById('buy-section');
  // End presale if 40,000,000 tokens are bought (placeholder, needs blockchain integration)
  if (diff <= 0) {
    countdown.textContent = "Presale is Live!";
    buySection.style.display = "block";
    return;
  }
  buySection.style.display = "none";
  const days = Math.floor(diff / (1000*60*60*24));
  const hours = Math.floor((diff/(1000*60*60))%24);
  const minutes = Math.floor((diff/(1000*60))%60);
  const seconds = Math.floor((diff/1000)%60);
  countdown.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}
setInterval(updatePresaleCountdown, 1000);
updatePresaleCountdown();