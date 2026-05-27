function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const meridian = hours >= 12 ? "PM" : "AM";
  const displayHours = (hours % 12 || 12).toString().padStart(2, 0);
  const minutes = now.getMinutes().toString().padStart(2, 0);
  const seconds = now.getSeconds().toString().padStart(2, 0);
  const timeString = `${displayHours}:${minutes}:${seconds} ${meridian}`;
  document.getElementById("clock").textContent = timeString;
}
setInterval(updateClock, 1000);