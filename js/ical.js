const scheduleEl = document.getElementById("personalSchedule");
const student = getStudentData();

if (student.icalUrl) {
  scheduleEl.textContent = "Googleカレンダーと連携済み";
} else {
  scheduleEl.textContent = "iCal が設定されていません";
}
