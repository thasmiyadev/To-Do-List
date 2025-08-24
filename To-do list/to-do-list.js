
// function addTask() {
//   const taskInput = document.getElementById("task-input");
//   const daySelect = document.getElementById("day-select");
//   const dayId = daySelect.value;
//   const taskText = taskInput.value.trim();

//   if (taskText === "") {
//     alert("Please enter a task.");
//     return;
//   }

//   const column = document.getElementById(dayId);

//   const taskDiv = document.createElement("div");
//   taskDiv.className = "task";

//   const checkbox = document.createElement("input");
//   checkbox.type = "checkbox";
//   checkbox.addEventListener("change", function () {
//     if (this.checked) {
//       taskDiv.classList.add("completed");
//     } else {
//       taskDiv.classList.remove("completed");
//     }
//   });

//   const label = document.createElement("label");
//   label.textContent = taskText;

//   taskDiv.appendChild(checkbox);
//   taskDiv.appendChild(label);
//   column.appendChild(taskDiv);

//   taskInput.value = ""; // Clear input
// }



// function addTask() {
//   const taskInput = document.getElementById("task-input");
//   const daySelect = document.getElementById("day-select");
//   const dayId = daySelect.value;
//   const taskText = taskInput.value.trim();

//   if (taskText === "") {
//     alert("Please enter a task.");
//     return;
//   }

//   const column = document.getElementById(dayId);

//   const taskDiv = createTaskElement(taskText);
//   column.appendChild(taskDiv);

//   taskInput.value = ""; // Clear input
// }

// function createTaskElement(text) {
//   const taskDiv = document.createElement("div");
//   taskDiv.className = "task";

//   const checkbox = document.createElement("input");
//   checkbox.type = "checkbox";

//   const label = document.createElement("label");
//   label.textContent = text;

//   checkbox.addEventListener("change", function () {
//     if (this.checked) {
//       taskDiv.classList.add("completed");
//     } else {
//       taskDiv.classList.remove("completed");
//     }

//     // Reorder tasks
//     const parent = taskDiv.parentElement;
//     reorderTasks(parent);
//   });

//   taskDiv.appendChild(checkbox);
//   taskDiv.appendChild(label);

//   return taskDiv;
// }

// function reorderTasks(container) {
//   const tasks = Array.from(container.querySelectorAll(".task"));

//   // Separate pending and completed tasks
//   const pending = tasks.filter(task => !task.querySelector("input").checked);
//   const completed = tasks.filter(task => task.querySelector("input").checked);

//   // Clear container and reappend in order
//   container.innerHTML = "";
//   pending.forEach(task => container.appendChild(task));
//   completed.forEach(task => container.appendChild(task));
// }






// function reorderTasks(container) {
//   // Save the heading (first child element, assumed to be <h2>)
//   const heading = container.querySelector("h2");

//   // Select only task elements
//   const tasks = Array.from(container.querySelectorAll(".task"));

//   // Separate tasks
//   const pending = tasks.filter(task => !task.querySelector("input").checked);
//   const completed = tasks.filter(task => task.querySelector("input").checked);

//   // Remove all task elements (but keep heading)
//   tasks.forEach(task => container.removeChild(task));

//   // Append tasks in order: pending first, completed after
//   pending.forEach(task => container.appendChild(task));
//   completed.forEach(task => container.appendChild(task));
// }







function addTask() {
  const taskInput = document.getElementById("task-input");
  const daySelect = document.getElementById("day-select");
  const dayId = daySelect.value;
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const column = document.getElementById(dayId);

  const taskDiv = createTaskElement(taskText);
  column.appendChild(taskDiv);

  taskInput.value = ""; // Clear input
}

function createTaskElement(text) {
  const taskDiv = document.createElement("div");
  taskDiv.className = "task";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const label = document.createElement("label");
  label.textContent = text;

  checkbox.addEventListener("change", function () {
    if (this.checked) {
      taskDiv.classList.add("completed");
    } else {
      taskDiv.classList.remove("completed");
    }

    const parent = taskDiv.parentElement;
    reorderTasks(parent);
  });

  taskDiv.appendChild(checkbox);
  taskDiv.appendChild(label);

  return taskDiv;
}

function reorderTasks(container) {
  const heading = container.querySelector("h2");
  const tasks = Array.from(container.querySelectorAll(".task"));

  const pending = tasks.filter(task => !task.querySelector("input").checked);
  const completed = tasks.filter(task => task.querySelector("input").checked);

  // Remove all task divs (not heading)
  tasks.forEach(task => container.removeChild(task));

  // Re-append in order
  pending.forEach(task => container.appendChild(task));
  completed.forEach(task => container.appendChild(task));
}
