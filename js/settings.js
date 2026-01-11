/* ===============================
   生徒設定ロジック
   =============================== */

const classSelect = document.getElementById("studentClass");
const icalInput = document.getElementById("icalUrl");
const saveBtn = document.getElementById("saveStudent");

/* ===============================
   初期読込
   =============================== */
document.addEventListener("DOMContentLoaded", () => {
  const student = getStudentData();

  classSelect.value = student.class || "21HR";
  icalInput.value = student.icalUrl || "";
});

/* ===============================
   保存
   =============================== */
saveBtn.addEventListener("click", () => {
  const student = getStudentData();

  student.class = classSelect.value;
  student.icalUrl = icalInput.value.trim();

  saveStudentData(student);
  alert("保存しました");
});
