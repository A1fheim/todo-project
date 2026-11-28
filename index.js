const initialTasks = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const tasksStorageKey = "tasks";

let items = [];

function loadTasks() {
  const savedTasks = localStorage.getItem(tasksStorageKey);

  if (savedTasks === null) {
    return initialTasks;
  }

  try {
    const parsedTasks = JSON.parse(savedTasks);

    if (
      Array.isArray(parsedTasks) &&
      parsedTasks.every((task) => typeof task === "string")
    ) {
      return parsedTasks;
    }
  } catch {
    localStorage.removeItem(tasksStorageKey);
  }

  return initialTasks;
}

function createItem(item) {
  const template = document.querySelector("#to-do__item-template");
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    items = getTasksFromDOM();
    saveTasks(items);
  });

  duplicateButton.addEventListener("click", () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);

    listElement.prepend(newItem);
    items = getTasksFromDOM();
    saveTasks(items);
  });

  editButton.addEventListener("click", () => {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.setAttribute("contenteditable", "false");
    items = getTasksFromDOM();
    saveTasks(items);
  });

  return clone;
}

function getTasksFromDOM() {
  const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
  const tasks = [];

  itemsNamesElements.forEach((itemNamesElement) => {
    tasks.push(itemNamesElement.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem(tasksStorageKey, JSON.stringify(tasks));
}

function handleFormSubmit(evt) {
  evt.preventDefault();

  const item = inputElement.value.trim();

  if (item === "") {
    return;
  }

  const newItem = createItem(item);

  listElement.prepend(newItem);
  items = getTasksFromDOM();
  saveTasks(items);
  inputElement.value = "";
}

items = loadTasks();
items.forEach((item) => {
  const newItem = createItem(item);

  listElement.append(newItem);
});

formElement.addEventListener("submit", handleFormSubmit);
