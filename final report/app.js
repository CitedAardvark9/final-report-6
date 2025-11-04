const API = "https://106api-bebnbggsbnebbzrcz.westus3-01.azurewebsites.net/api/tasks";

// INITIALIZATION
$(document).ready(function () {
  console.log("App initialized");
  fetchTasks();

  $("#btnSave").click(function () {
    const task = readTask();
    if (task) saveTask(task);
  });

  $("#btnDeleteAll").click(deleteAllTasks);
});

// READ INPUT
function readTask() {
  let title = $("#txtTitle").val();
  let desc = $("#txtDescription").val();
  let color = $("#selColor").val();
  let date = $("#selDate").val();
  let status = $("#selStatus").val();
  let budget = $("#numBudget").val();

  if (!title || !desc) {
    alert("Please fill out title and description!");
    return null;
  }

  return new Task(title, desc, color, date, status, budget);
}

// SAVE TASK
function saveTask(task) {
  $.ajax({
    type: "POST",
    url: API,
    data: JSON.stringify(task),
    contentType: "application/json",
    success: function (created) {
      console.log("Created:", created);
      displayTask(created);
      clearForm();
    },
    error: function (error) {
      console.error("Error saving:", error);
      alert("Task could not be saved.");
    },
  });
}

// FETCH ALL TASKS
function fetchTasks() {
  $.ajax({
    type: "GET",
    url: API,
    success: function (res) {
      $("#taskList").empty();
      for (let task of res) {
        if (task.user === "student") displayTask(task);
      }
    },
    error: function (error) {
      console.error("Error fetching tasks:", error);
    },
  });
}

// DISPLAY TASK
function displayTask(task) {
  let html = `
    <div class="task card mb-2 p-3" style="border-left: 5px solid ${task.color}">
      <h5>${task.title}</h5>
      <p>${task.description}</p>
      <div><strong>Date:</strong> ${task.date}</div>
      <div><strong>Status:</strong> ${task.status}</div>
      <div><strong>Budget:</strong> $${task.budget}</div>
    </div>
  `;
  $("#taskList").append(html);
}

// DELETE ALL TASKS
function deleteAllTasks() {
  if (!confirm("Are you sure you want to delete all your tasks?")) return;

  $.ajax({
    type: "DELETE",
    url: API + "/clear/student", // adjust endpoint if needed
    success: function () {
      $("#taskList").empty();
      alert("All tasks deleted!");
    },
    error: function (err) {
      console.error("Error deleting tasks:", err);
    },
  });
}

// CLEAR FORM
function clearForm() {
  $("#txtTitle, #txtDescription, #selDate, #numBudget").val("");
  $("#selStatus").val("In progress");
  $("#selColor").val("#000000");
}
