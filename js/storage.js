/* ===============================
   Storage Utility
   =============================== */

/* --- キー定義 --- */
const STORAGE_KEYS = {
  ADMIN: "admin_data",
  STUDENT: "student_data"
};

/* ===============================
   管理者データ（全生徒共通）
   =============================== */
function getAdminData() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMIN)) || {
    periodTimes: {},        // {1:"08:50", 2:"09:40", ...}
    timetables: {},         // { "21HR": ["国語","数学",...], ... }
    tests: []               // [{name, datetime}]
  };
}

function saveAdminData(data) {
  localStorage.setItem(STORAGE_KEYS.ADMIN, JSON.stringify(data));
}

/* ===============================
   生徒データ（端末ごと）
   =============================== */
function getStudentData() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENT)) || {
    class: "21HR",
    icalUrl: "",
    todos: [],              // [{text, done}]
    personalEvents: []      // iCalから取得した予定
  };
}

function saveStudentData(data) {
  localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(data));
}

/* ===============================
   共通ユーティリティ
   =============================== */
function clearAllData() {
  localStorage.removeItem(STORAGE_KEYS.ADMIN);
  localStorage.removeItem(STORAGE_KEYS.STUDENT);
}

/* ===============================
   読み取り専用ヘルパー
   =============================== */
function getCurrentClassTimetable() {
  const admin = getAdminData();
  const student = getStudentData();
  return admin.timetables[student.class] || [];
}

function getNextTest() {
  const admin = getAdminData();
  const now = new Date();

  return admin.tests
    .map(t => ({ ...t, date: new Date(t.datetime) }))
    .filter(t => t.date > now)
    .sort((a, b) => a.date - b.date)[0] || null;
}
