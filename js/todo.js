const todoInput = document.getElementById("todoInput");
const addTodoBtn = document.getElementById("addTodo");
const todoList = document.getElementById("todoList");
const progress = document.getElementById("todoProgress");

function renderTodos() {
  const student = getStudentData();
  todoList.innerHTML = "";

  let done = 0;

  student.todos.forEach((todo, index) => {
    const li = document.createElement("li");
    if (todo.done) {
      li.classList.add("done");
      done++;
    }

    li.textContent = todo.text;

    li.onclick = () => {
      student.todos[index].done = !todo.done;
      saveStudentData(student);
      renderTodos();
    };

    todoList.appendChild(li);
  });

  progress.value = student.todos.length
    ? (done / student.todos.length) * 100
    : 0;
}

addTodoBtn.onclick = () => {
  if (!todoInput.value.trim()) return;

  const student = getStudentData();
  student.todos.push({ text: todoInput.value, done: false });
  saveStudentData(student);

  todoInput.value = "";
  renderTodos();
};

renderTodos();
