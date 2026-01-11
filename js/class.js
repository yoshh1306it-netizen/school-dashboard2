function getNextClass() {
  const admin = getAdminData();
  const student = getStudentData();

  const timetable = admin.timetables[student.class];
  if (!timetable) {
    return "本日は授業がありません";
  }

  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  for (let i = 1; i <= 7; i++) {
    const time = admin.periodTimes[i];
    if (!time) continue;

    const [h, m] = time.split(":").map(Number);
    const startMinutes = h * 60 + m;

    if (startMinutes > nowMinutes) {
      return `${i}限：${timetable[i - 1] || "未設定"}`;
    }
  }

  return "本日の授業はすべて終了しました";
}

document.getElementById("nextClass").textContent = getNextClass();
