/* ===============================
   管理者画面ロジック
   =============================== */

const PIN_CODE = "1234";

const lockArea = document.getElementById("lockArea");
const adminArea = document.getElementById("adminArea");
const pinInput = document.getElementById("adminPin");
const unlockBtn = document.getElementById("unlock");
const lockError = document.getElementById("lockError");

const saveBtn = document.getElementById("saveAdmin");
const timeInputs = document.querySelectorAll("#timeSettings input");
const classSelect = document.getElementById("classSelect");
const subjectsArea = document.getElementById("subjects");
const addTestBtn = document.getElementById("addTest");
const testList = document.getElementById("testList");

/* ===============================
   ロック解除
   =============================== */
unlockBtn.addEventListener("click", () => {
  if (pinInput.value === PIN_CODE) {
    lockArea.hidden = true;
    adminArea.hidden = false;
    loadAdminData();
  } else {
    lockError.textContent = "暗証番号が違います";
  }
});

/* ===============================
   管理者データ読込
   =============================== */
function loadAdminData() {
  const admin = getAdminData();

  // 授業開始時刻
  timeInputs.forEach(input => {
    const p = input.dataset.period;
    if (admin.periodTimes[p]) {
      input.value = admin.periodTimes[p];
    }
  });

  // 時間割
  renderSubjects(admin.timetables[classSelect.value] || []);

  // テスト
  renderTests(admin.tests);
}

/* ===============================
   時間割入力欄生成
   =============================== */
function renderSubjects(subjects = []) {
  subjectsArea.innerHTML = "";
  for (let i = 0; i < 7; i++) {
    const input = document.createElement("input");
    input.placeholder = `${i + 1}限`;
    input.value = subjects[i] || "";
    subjectsArea.appendChild(input);
  }
}

/* ===============================
   クラス切替
   =============================== */
classSelect.addEventListener("change", () => {
  const admin = getAdminData();
  renderSubjects(admin.timetables[classSelect.value] || []);
});

/* ===============================
   テスト追加
   =============================== */
addTestBtn.addEventListener("click", () => {
  const nameInput = document.querySelector("#tests input[type='text']");
  const dateInput = document.querySelector("#tests input[type='datetime-local']");

  if (!nameInput.value || !dateInput.value) return;

  const admin = getAdminData();
  admin.tests.push({
    name: nameInput.value,
    datetime: dateInput.value
  });

  saveAdminData(admin);
  renderTests(admin.tests);

  nameInput.value = "";
  dateInput.value = "";
});

/* ===============================
   テスト一覧表示
   =============================== */
function renderTests(tests) {
  testList.innerHTML = "";
  tests.forEach((t, index) => {
    const li = document.createElement("li");
    li.textContent = `${t.name}（${t.datetime.replace("T", " ")}）`;

    const del = document.createElement("button");
    del.textContent = "削除";
    del.onclick = () => {
      const admin = getAdminData();
      admin.tests.splice(index, 1);
      saveAdminData(admin);
      renderTests(admin.tests);
    };

    li.appendChild(del);
    testList.appendChild(li);
  });
}

/* ===============================
   保存
   =============================== */
saveBtn.addEventListener("click", () => {
  const admin = getAdminData();

  // 授業開始時刻
  timeInputs.forEach(input => {
    admin.periodTimes[input.dataset.period] = input.value;
  });

  // 時間割
  admin.timetables[classSelect.value] =
    [...subjectsArea.querySelectorAll("input")].map(i => i.value);

  saveAdminData(admin);
  alert("保存しました");
});
