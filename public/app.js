// ─────────────────────────────────────────────────────────────────────────────
//  app.js — Frontend JavaScript
//  This file handles everything the user sees and does in the browser.
//  You will write 6 functions here across Weeks 2 and 3.
// ─────────────────────────────────────────────────────────────────────────────


// ── State ─────────────────────────────────────────────────────────────────────
// This variable tracks whether we are in Add mode or Edit mode.
// null  = Add mode  (default)
// an ID = Edit mode (we are editing that specific task)

let editingId = null;


// ── On Page Load ──────────────────────────────────────────────────────────────
// When the page finishes loading, automatically fetch and display all tasks.
// (Week 3)

document.addEventListener('DOMContentLoaded', () => {
  // TODO: call loadTasks() here
});

// Listen for the form being submitted.
// (Week 2)

document.getElementById('task-form').addEventListener('submit', (e) => {
  e.preventDefault(); // TODO: explain to students why this line is needed

  // TODO: call addOrUpdateTask() here
});


// ─────────────────────────────────────────────────────────────────────────────
//  FUNCTION 1: loadTasks()
//  Purpose: Fetch all tasks from the server, then display them on the page.
//  When called: on page load, and after any Create / Delete action.
//  (Week 3)
// ─────────────────────────────────────────────────────────────────────────────

async function loadTasks() {
  // TODO Step 1: Send a GET request to '/tasks'
  //   const response = await fetch(...)
  //   const tasks = await response.json()

  // TODO Step 2: Update the task count badge in the header
  //   document.getElementById('task-count').textContent = ...

  // TODO Step 3: Get the task list container
  //   const taskList = document.getElementById('task-list')

  // TODO Step 4: If there are no tasks, show an empty state message and return

  // TODO Step 5: If there are tasks, render each one as a card
  //   taskList.innerHTML = tasks.map(task => renderTask(task)).join('')
}


// ─────────────────────────────────────────────────────────────────────────────
//  FUNCTION 2: renderTask(task)
//  Purpose: Build the HTML string for ONE task card and return it.
//  Called by: loadTasks()
//  (Week 3)
// ─────────────────────────────────────────────────────────────────────────────

function renderTask(task) {
  // TODO Step 1: Map task.priority to the right CSS badge class
  //   'High'   → 'badge-priority-high'
  //   'Medium' → 'badge-priority-medium'
  //   'Low'    → 'badge-priority-low'

  // TODO Step 2: Map task.status to the right CSS badge class
  //   'To Do'       → 'badge-status-todo'
  //   'In Progress' → 'badge-status-inprogress'
  //   'Done'        → 'badge-status-done'

  // TODO Step 3: Create Thai display text for status and priority

  // TODO Step 4: Format task.deadline from 'YYYY-MM-DD' to a readable date
  //   Hint: use new Date(task.deadline + 'T00:00:00').toLocaleDateString('th-TH', {...})

  // TODO Step 5: Only show the note line if task.note is not empty

  // TODO Step 6: Add class 'done' to the card if status is 'Done'

  // TODO Step 7: Return the full card HTML as a template literal string
  //   The card must include:
  //     - id="card-${task.id}" on the outer div (needed for deleteTask)
  //     - priority badge + status badge
  //     - task title, subject, deadline
  //     - note (if not empty)
  //     - Edit button: onclick='startEdit(${JSON.stringify(task)})'
  //     - Delete button: onclick="deleteTask('${task.id}')"
  return '';  // replace this with your template literal
}


// ─────────────────────────────────────────────────────────────────────────────
//  FUNCTION 3: addOrUpdateTask()
//  Purpose: Read the form fields and either POST (add) or PUT (update) a task.
//  Called by: the form's submit event listener above.
//  (Week 2 for POST, Week 3 for PUT)
// ─────────────────────────────────────────────────────────────────────────────

async function addOrUpdateTask() {
  // TODO Step 1: Collect values from all 6 form fields into an object
  //   const taskData = {
  //     title: document.getElementById('title').value,
  //     subject: ...,
  //     status: ...,
  //     deadline: ...,
  //     note: ...,
  //     priority: ...
  //   }

  // TODO Step 2: Check if editingId is set
  //   If YES (Edit mode):
  //     - Send a PUT request to `/tasks/${editingId}` with taskData
  //     - Reset editingId to null
  //     - Call resetFormToAddMode()
  //   If NO (Add mode):
  //     - Send a POST request to '/tasks' with taskData

  // TODO Step 3: Reset the form fields
  //   document.getElementById('task-form').reset()

  // TODO Step 4: Reload all tasks to show the updated list
  //   loadTasks()
}


// ─────────────────────────────────────────────────────────────────────────────
//  FUNCTION 4: deleteTask(id)
//  Purpose: Send a DELETE request, then remove the card from the page.
//  Called by: the Delete button on each task card.
//  (Week 3)
// ─────────────────────────────────────────────────────────────────────────────

async function deleteTask(id) {
  // TODO Step 1: Send a DELETE request to `/tasks/${id}`

  // TODO Step 2: Remove the card from the DOM without reloading the whole page
  //   Hint: document.getElementById(`card-${id}`)

  // TODO Step 3: Reload tasks to update the count badge
  //   loadTasks()
}


// ─────────────────────────────────────────────────────────────────────────────
//  FUNCTION 5: startEdit(task)
//  Purpose: Fill the form with a task's existing data and switch to Edit mode.
//  Called by: the Edit button on each task card.
//  (Week 3)
// ─────────────────────────────────────────────────────────────────────────────

function startEdit(task) {
  // TODO Step 1: Store the task's ID in editingId
  //   editingId = task.id

  // TODO Step 2: Fill all 6 form fields with the task's current values

  // TODO Step 3: Update the form UI to show Edit mode
  //   - Change form heading text to 'แก้ไขงาน'
  //   - Change submit button text to 'อัปเดต'
  //   - Show the cancel button (remove class 'hidden')

  // TODO Step 4: Scroll smoothly to the form
  //   document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' })
}


// ─────────────────────────────────────────────────────────────────────────────
//  FUNCTION 6: cancelEdit()
//  Purpose: Reset the form back to Add mode without saving anything.
//  Called by: the Cancel button in the form.
//  (Week 3)
// ─────────────────────────────────────────────────────────────────────────────

function cancelEdit() {
  // TODO Step 1: Reset editingId to null
  // TODO Step 2: Clear all form fields
  // TODO Step 3: Call resetFormToAddMode()
}


// ─────────────────────────────────────────────────────────────────────────────
//  HELPER: resetFormToAddMode()
//  Purpose: Reset the form labels and buttons back to their default Add state.
//  Called by: addOrUpdateTask() and cancelEdit()
// ─────────────────────────────────────────────────────────────────────────────

function resetFormToAddMode() {
  // TODO: Reset these three things:
  //   - form heading text back to 'เพิ่มงานใหม่'
  //   - submit button text back to 'เพิ่มงาน'
  //   - hide the cancel button again (add class 'hidden')
}