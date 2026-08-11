console.log("JS Connected");

// ===================== Variables =====================
let input = document.querySelector("#input");
let btn = document.querySelector("#btn");
let ul = document.querySelector("#ul");
let error = document.querySelector("#error");

let counter = document.querySelector("#counter");
let count = 0;

let completeCount = document.querySelector("#completeCount");
let cmplt_cunt = 0;

let editingTask = null;
let editingTaskData = null;

// Array variable
let tasks = [];

// ===================== Get Saved Tasks =====================
let savedTasks = localStorage.getItem("tasks");

if (savedTasks) {
  tasks = JSON.parse(savedTasks);
}

console.log(savedTasks);


let saveTasks = () =>{
localStorage.setItem("tasks", JSON.stringify(tasks));
};

// ===================== Render UI Function =====================
let renderUi = (task) => {

  // ===================== Create li =====================
  let li = document.createElement("li");
  ul.appendChild(li);

  // ===================== Create Span =====================
  let span = document.createElement("span");
  span.innerText = task.text;
  li.appendChild(span);

  // ===================== Create Checkbox =====================
  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  li.appendChild(checkbox);

  // ===================== Checkbox Change Event =====================
  checkbox.addEventListener("change", () => {

    if (checkbox.checked) {

      cmplt_cunt += 1;
      completeCount.innerText = `Complete Task = ${cmplt_cunt}`;
      task.completed = true;

    } else {

      cmplt_cunt -= 1;
      completeCount.innerText = `Complete Task = ${cmplt_cunt}`;
      task.completed = false;

    }

    // Save updated checkbox state
    saveTasks();

  }); // End of Checkbox Change Event

  // ===================== Create Edit Button =====================
  let editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  li.appendChild(editBtn);

  // ===================== Edit Button Click Event =====================
  editBtn.addEventListener("click", () => {

    input.value = span.innerText;
    editingTask = span;
    editingTaskData = task;

  }); // End of Edit Button Click Event

  // ===================== Create Delete Button =====================
  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  li.appendChild(deleteBtn);

  // ===================== Delete Button Click Event =====================
  deleteBtn.addEventListener("click", () => {

    // Remove Task from UI
    ul.removeChild(li);

    // Remove Task from Array
    tasks = tasks.filter((item) => item !== task);

    // Save updated array
    saveTasks();

    // Edit mode reset
    if (editingTask == span) {

      editingTask = null;
      editingTaskData = null;
      input.value = "";

    }

    // Decrease Complete Counter
    if (checkbox.checked) {

      cmplt_cunt -= 1;
      completeCount.innerText = `Complete Task = ${cmplt_cunt}`;

    }

    // Decrease Total Counter
    count -= 1;
    counter.innerText = `Total Task: ${count}`;

  }); // End of Delete Button Click Event

}; // End of Render UI Function


// ===================== Load Saved Tasks =====================
tasks.forEach((task) => {

  renderUi(task);

  // Increase Total Counter
  count += 1;

  // Increase Complete Counter
  if (task.completed) {
    cmplt_cunt += 1;
  }

});

// Update Counters after Loading
counter.innerText = `Total Task: ${count}`;
completeCount.innerText = `Complete Task = ${cmplt_cunt}`;


// ===================== Add Task Function =====================
let addTask = () => {

  // ===================== Check Input =====================
  if (input.value.trim()) {

    // ===================== Add New Task =====================
    if (editingTask == null) {

      // Create Object for Array
      let task = {
        text: input.value,
        completed: false
      };

      // Save Task in Array
      tasks.push(task);

      // Save Tasks in Local Storage
      saveTasks();

      // Console Check
      console.log(tasks);

      // Render UI
      renderUi(task);

      // Increase Total Task Counter
      count += 1;
      counter.innerText = `Total Task: ${count}`;

      // Clear Input & Error
      input.value = "";
      error.innerText = "";

    } // End of Add New Task If


    // ===================== Edit Existing Task =====================
    else {

      // Update Task Object
      editingTaskData.text = input.value;

      // Save Updated Task in Local Storage
      saveTasks();

      // Update UI
      editingTask.innerText = input.value;

      // Clear Input & Error
      input.value = "";
      error.innerText = "";

      // Reset Edit Mode
      editingTask = null;
      editingTaskData = null;

    } // End of Edit Existing Task Else

  }


  // ===================== Empty Input =====================
  else {

    error.innerText = "Kindly Enter a Task";

  }

}; // End of Add Task Function


// ===================== Button Click Event =====================
btn.addEventListener("click", () => {

  addTask();

}); // End of Button Click Event


// ===================== Enter Key Event =====================
input.addEventListener("keydown", (e) => {

  if (e.key === "Enter") {

    addTask();

  }

}); // End of Enter Key Event