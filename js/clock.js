function updateClock() {
  const now = new Date();

  const time = now.toLocaleTimeString("ja-JP");
  const date = now.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short"
  });

  document.getElementById("currentTime").textContent = time;
  document.getElementById("currentDate").textContent = date;
}

updateClock();
setInterval(updateClock, 1000);
