function renderTodaySchedule() {
  const list = document.getElementById("todaySchedule");
  list.innerHTML = "";

  const timetable = getCurrentClassTimetable();

  if (timetable.length === 0) {
    list.innerHTML = "<li>本日は授業がありません</li>";
    return;
  }

  timetable.forEach((subject, i) => {
    const li = document.createElement("li");
    li.textContent = `${i + 1}限：${subject || "未設定"}`;
    list.appendChild(li);
  });
}

renderTodaySchedule();
