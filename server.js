// ─────────────────────────────────────────────────────────────────────────────
//  server.js — Express Server
//  This file is the backend of your app.
//  It receives requests from the browser and responds with data.
// ─────────────────────────────────────────────────────────────────────────────

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// This is the path to our data file (tasks.json)
// __dirname means "the folder where this file (server.js) lives"
const TASKS_FILE = path.join(__dirname, 'tasks.json');


// ── Middleware ────────────────────────────────────────────────────────────────
// Middleware is code that runs on every request before it reaches a route.

// This lets Express read JSON data from the request body
app.use(express.json());

// This serves all files inside /public to the browser automatically
// (your index.html, style.css, and app.js are all served this way)
app.use(express.static('public'));


// ── Helper Functions ──────────────────────────────────────────────────────────
// These two functions handle reading from and writing to tasks.json.
// Every route will use these instead of reading/writing the file directly.
// This way we only write the file-handling code once.

// Read all tasks from the JSON file — returns an array
function readTasks() {
  const data = fs.readFileSync(TASKS_FILE, 'utf-8');
  return JSON.parse(data);
}

// Write an array of tasks back to the JSON file
function writeTasks(tasks) {
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
}


// ── Routes ────────────────────────────────────────────────────────────────────
// Routes are how the server responds to different requests from the browser.
// You will add 4 routes here — one for each CRUD operation.

// TODO Route 1: READ — GET /tasks
// When the browser requests GET /tasks, send back all tasks as JSON
// app.get('/tasks', (req, res) => {
//
// })


// TODO Route 2: CREATE — POST /tasks
// When the browser sends a new task, save it and send it back
// app.post('/tasks', (req, res) => {
//
// })


// TODO Route 3: UPDATE — PUT /tasks/:id
// When the browser sends updated fields for a task, update it and send it back
// The :id in the URL means we can access it with req.params.id
// app.put('/tasks/:id', (req, res) => {
//
// })


// TODO Route 4: DELETE — DELETE /tasks/:id
// When the browser wants to remove a task, delete it and confirm
// app.delete('/tasks/:id', (req, res) => {
//
// })


// ── Start Server ──────────────────────────────────────────────────────────────
// This starts the server and makes it listen for requests on port 3000.

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});