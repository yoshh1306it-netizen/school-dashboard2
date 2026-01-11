function updateTestCountdown() {
  const target = getNextTest();
  const el = document.getElementById("testCountdown");

  if (!target) {
    el.textContent = "予定されているテストはありません";
    return;
  }

  const now = new Date();
  const diff = target.date - now;

  if (diff <= 0) {
    el.textContent = `${target.name} 開始`;
    return;
  }

  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff % 86400000 / 3600000);
  const m = Math.floor(diff % 3600000 / 60000);
  const s = Math.floor(diff % 60000 / 1000);

  el.textContent = `${target.name}まで ${d}日 ${h}時間 ${m}分 ${s}秒`;
}

updateTestCountdown();
setInterval(updateTestCountdown, 1000);
