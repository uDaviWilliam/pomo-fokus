const form = document.querySelector(".task-form");

const todosList = document.querySelector(".task-list");

const todos = [
  {
    id: 1,
    description: "Estudar JS pra web",
    completed: false,
  },
  {
    id: 2,
    description: "Estudar JS pra back",
    completed: false,
  },
  {
    id: 3,
    description: "Estudar JS pra API",
    completed: false,
  },
];

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  const todo = {
    id: Date.now(),
    description: formData.get("task"),
    completed: false,
  };

  const li = renderTodoListItem(todo);

  todosList.appendChild(li);

  todos.push(todo);

  form.reset();

  console.log(todos);
});

function renderTodoListItem(todo) {
  const listItem = document.createElement("li");

  listItem.classList.add("task-list__item");

  if (todo.completed) {
    listItem.classList.add("task-list__item--complete");
  }

  const statusButton = document.createElement("button");
  statusButton.type = "button";

  statusButton.classList.add("task-list__status");

  statusButton.setAttribute("aria-pressed", String(todo.completed));
  statusButton.setAttribute(
    "aria-label",
    todo.completed
      ? "Marcar tarefa como pendente"
      : "Marcar tarefa como concluída",
  );

  const statusIcon = document.createElement("img");
  statusIcon.src = todo.completed
    ? "/icons/check_circle.svg"
    : "/icons/check_circle_pending.svg";
  statusIcon.setAttribute("aria-hidden", "true");

  const paragraph = document.createElement("p");
  paragraph.classList.add("task-list__description");
  paragraph.textContent = todo.description;

  statusButton.appendChild(statusIcon);

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.classList.add("task-list__edit");
  editButton.setAttribute("aria-label", "Editar tarefa");

  const editIcon = document.createElement("span");
  editIcon.classList.add("icon", "icon--edit", "icon--lg");
  editIcon.setAttribute("aria-hidden", "true");

  editButton.appendChild(editIcon);

  listItem.append(statusButton, paragraph, editButton);

  return listItem;
}

todos.forEach((todo) => {
  const element = renderTodoListItem(todo);

  todosList.appendChild(element);
});
