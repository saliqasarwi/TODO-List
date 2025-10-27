let todos = JSON.parse(localStorage.getItem("todos")) || [];
const loading = document.getElementById("loading");
async function loadTodos() {
  loading.style.display = "block";
  if (todos.length === 0) {
    try {
      //http get request
      const response = await fetch("https://dummyjson.com/todos");
      const data = await response.json();
      todos = data.todos;
      localStorage.setItem("todos", JSON.stringify(todos));
    } catch (error) {
      console.error("An error has happened while fetching todos: ", error);
    }
  }
  renderTodos();
  loading.style.display = "none";
}
function renderTodos(filter = "") {
  const todoBody = document.getElementById("todoBody");
  todoBody.innerHTML = "";
  const filteredTodos = todos.filter((todo) =>
    todo.todo.toLowerCase().includes(filter.toLowerCase())
  );
  filteredTodos.forEach((todo) => {
    const row = document.createElement("tr");
    row.className = todo.completed ? "completed" : "";
    row.innerHTML = `
      <td>${todo.id}</td>
      <td contenteditable="true" onblur="editTodo(${todo.id},this.innerText)">${
      todo.todo
    }</td>
      <td>${todo.userId}</td>
      <td class="${todo.completed ? "status-completed" : "status-pending"}">${
      todo.completed ? "Completed" : "Pending"
    }</td>
      <td>
      <button class="action-btn delete-btn" onclick="deleteTodo(${
        todo.id
      })">Delete</button>
      <button class="action-btn done-btn" onclick="toggleDone(${
        todo.id
      })">Done</button>
      </td>
      `;
    todoBody.appendChild(row);
  });
  document.getElementById(
    "todoCount"
  ).textContent = `Total tasks: ${filteredTodos.length}`;
}
async function addTodo() {
  const todoInput = document.getElementById("todoInput");
  const todoText = todoInput.value.trim();
  if (!todoText) return;
  const maxId = todos.reduce((max, todo) => Math.max(max, todo.id), 0);
  const newTodo = {
    id: maxId + 1,
    todo: todoText,
    completed: false,
    userId: Math.floor(Math.random() * 200) + 1,
  };
  try {
    //     const response=await fetch('https://dummyjson.com/todos/add',
    //    {
    //       method:'POST',
    //     headers:{'Content-Type':'application/json'},
    //       body:JSON.stringify(newTodo)

    //   }
    //  );
    // const added=await response.json();
    //todos.push(added);
    todos.push(newTodo);
    localStorage.setItem("todos", JSON.stringify(todos));
    todoInput.value = "";
    renderTodos();
  } catch (error) {
    console.error("An error happened while trying to add a todo: ", error);
  }
  loading.style.display = "none";
}
async function deleteTodo(id) {
  if (!confirm("Are you sure you wanna delete this task?")) return;
  loading.style.display = "block";
  try {
    // const response=await fetch(`https://dummyjson.com/todos/${id}`,
    //   {
    //     method:'DELETE',
    //  }
    // );
    //if(response.ok){
    todos = todos.filter((todo) => todo.id !== id);
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
    // }
  } catch (error) {
    console.error("Error while trying to delete the task: ", error);
  }
  loading.style.display = "none";
}
async function toggleDone(id) {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;
  const newCompleted = !todo.completed;
  loading.style.display = "block";
  try {
    // const response=await fetch(`https://dummyjson.com/todos/${id}`,
    //   {
    //    method:'PATCH',
    //    headers:{'Content-Type':'application/json'},
    //   body:JSON.stringify({completed:newCompleted})
    //  }
    // );
    // const updated=await response.json();
    // todo.completed=updated.completed;
    todo.completed = newCompleted;
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
  } catch (error) {
    console.error("Error while updating status: ", error);
  }
  loading.style.display = "none";
}
async function editTodo(id, newText) {
  newText = newText.trim();
  const todo = todos.find((t) => t.id === id);
  if (!todo || todo.todo === newText) return;
  loading.style.display = "block";
  try {
    //  const response=await fetch(`https://dummyjson.com/todos/${id}`,{
    //     method:'PATCH',
    //     headers:{'Content-Type':'application/json'},
    //    body:JSON.stringify({todo:newText})
    // });
    //  const updated=await response.json();
    // todo.todo=updated.todo;
    todo.todo = newText;
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
  } catch (error) {
    console.error("Error while editing todo: ", error);
  }
  loading.style.display = "none";
}
document.getElementById("searchInput").addEventListener("input", (e) => {
  renderTodos(e.target.value);
});
loadTodos();
