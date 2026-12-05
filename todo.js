// 待办清单：加任务 / 打勾 / 删除 / 刷新不丢
const input = document.getElementById("input");
const addBtn = document.getElementById("add");
const list = document.getElementById("list");

let todos = JSON.parse(localStorage.getItem("todos") || "[]");

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function render() {
  const remain = todos.filter(t => !t.done).length;
document.getElementById("count").textContent =
  todos.length === 0 ? "还没有待办，加一个吧" : `还有 ${remain} 项未完成`;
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
    const edit = document.createElement("button");
    edit.className = "edit";
    edit.textContent = "编辑";
    li.appendChild(edit);
        edit.addEventListener("click", (e) => {
      e.stopPropagation();
      const newText = prompt("改成什么？", todos[i].text);
      if (newText && newText.trim()) {
        todos[i].text = newText.trim();
        save(); render();
      }
    });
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
