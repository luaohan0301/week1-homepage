// 待办清单：加任务 / 打勾 / 删除 / 刷新不丢
const input = document.getElementById("input");
const addBtn = document.getElementById("add");
const list = document.getElementById("list");

let todos = JSON.parse(localStorage.getItem("todos") || "[]");

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function render() {
  list.innerHTML = "";
  todos.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = t.done ? "done" : "";
    li.textContent = t.text;

    li.addEventListener("click", () => {
      todos[i].done = !todos[i].done;
      save(); render();
    });

    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "删除";
    del.addEventListener("click", (e) => {
      e.stopPropagation();
      todos.splice(i, 1);
      save(); render();
    });

    li.appendChild(del);
    list.appendChild(li);
  });
}

function addTodo() {
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  input.value = "";
  save(); render();
}

addBtn.addEventListener("click", addTodo);
input.addEventListener("keydown", (e) => { if (e.key === "Enter") addTodo(); });

render();
