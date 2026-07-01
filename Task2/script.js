/* ==========================================================================
   TaskFlow — Modern To-Do List Application
   Script: script.js
   Author: (Your Name)
   ========================================================================== */

/* ==========================================================================
   1. DOM ELEMENT REFERENCES
   ========================================================================== */
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

const totalCountEl = document.getElementById("totalCount");
const pendingCountEl = document.getElementById("pendingCount");
const completedCountEl = document.getElementById("completedCount");

const currentDateEl = document.getElementById("currentDate");
const currentTimeEl = document.getElementById("currentTime");

const clearAllBtn = document.getElementById("clearAllBtn");
const confirmModal = document.getElementById("confirmModal");
const cancelClearBtn = document.getElementById("cancelClearBtn");
const confirmClearBtn = document.getElementById("confirmClearBtn");

const filterTabs = document.getElementById("filterTabs");
const toastContainer = document.getElementById("toastContainer");

/* ==========================================================================
   2. APPLICATION STATE
   ========================================================================== */

// The single source of truth: an array of task objects.
// Each task: { id: Number, text: String, completed: Boolean }
let tasks = [];

// Current visible filter: "all" | "pending" | "completed"
let currentFilter = "all";

// LocalStorage key — kept as a constant to avoid typos / duplication.
const STORAGE_KEY = "taskflow_tasks";

/* ==========================================================================
   3. LOCAL STORAGE HELPERS
   ========================================================================== */

/**
 * Loads tasks from localStorage into the `tasks` array.
 * Falls back to an empty array if nothing is stored or data is corrupted.
 */
function loadTasksFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    tasks = stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Failed to parse stored tasks:", error);
    tasks = [];
  }
}

/**
 * Persists the current `tasks` array to localStorage as a JSON string.
 */
function saveTasksToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/* ==========================================================================
   4. DATE & TIME (LIVE CLOCK)
   ========================================================================== */

/**
 * Updates the date and time display in the header.
 * Called once on load and then every second via setInterval.
 */
function updateDateTime() {
  const now = new Date();

  const dateOptions = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  currentDateEl.textContent = now.toLocaleDateString(undefined, dateOptions);

  const timeOptions = { hour: "2-digit", minute: "2-digit", second: "2-digit" };
  currentTimeEl.textContent = now.toLocaleTimeString(undefined, timeOptions);
}

/* ==========================================================================
   5. TOAST NOTIFICATIONS
   ========================================================================== */

/**
 * Displays a temporary toast notification.
 * @param {string} message - The text to display.
 * @param {"success"|"error"|"info"} type - Determines the toast's accent color/icon.
 */
function showToast(message, type = "info") {
  const icons = {
    success: "✅",
    error: "⚠️",
    info: "ℹ️",
  };

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span class="toast-message">${message}</span>
  `;

  toastContainer.appendChild(toast);

  // Auto-remove the toast after 2.5 seconds with a fade-out animation.
  setTimeout(() => {
    toast.classList.add("toast-hide");
    toast.addEventListener("animationend", () => toast.remove());
  }, 2500);
}

/* ==========================================================================
   6. RENDERING
   ========================================================================== */

/**
 * Returns the list of tasks filtered according to `currentFilter`.
 */
function getFilteredTasks() {
  if (currentFilter === "pending") {
    return tasks.filter((task) => !task.completed);
  }
  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }
  return tasks; // "all"
}

/**
 * Creates a single <li> DOM element representing a task.
 * @param {Object} task - The task object { id, text, completed }.
 * @returns {HTMLElement}
 */
function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = `task-item ${task.completed ? "completed" : ""}`;
  li.dataset.id = task.id;

  li.innerHTML = `
    <button class="task-checkbox ${task.completed ? "checked" : ""}" aria-label="Toggle complete"></button>
    <span class="task-text"></span>
    <button class="task-delete-btn" aria-label="Delete task">✕</button>
  `;

  // Set text via textContent (not innerHTML) to prevent XSS from user input.
  li.querySelector(".task-text").textContent = task.text;

  return li;
}

/**
 * Re-renders the entire task list based on current state + filter.
 * Also updates the empty-state visibility and the task counters.
 */
function renderTasks() {
  // Clear existing list content.
  taskList.innerHTML = "";

  const visibleTasks = getFilteredTasks();

  if (visibleTasks.length === 0) {
    emptyState.classList.add("visible");
  } else {
    emptyState.classList.remove("visible");
    // Build a document fragment for efficient DOM insertion.
    const fragment = document.createDocumentFragment();
    visibleTasks.forEach((task) => fragment.appendChild(createTaskElement(task)));
    taskList.appendChild(fragment);
  }

  updateStats();
}

/**
 * Recalculates and displays total / pending / completed counts.
 */
function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  totalCountEl.textContent = total;
  pendingCountEl.textContent = pending;
  completedCountEl.textContent = completed;
}

/* ==========================================================================
   7. TASK OPERATIONS (ADD / TOGGLE / DELETE / CLEAR)
   ========================================================================== */

/**
 * Validates and adds a new task based on the current input value.
 */
function addTask() {
  const rawValue = taskInput.value;
  const trimmedValue = rawValue.trim();

  // Validation: prevent empty (or whitespace-only) tasks.
  if (trimmedValue === "") {
    taskInput.classList.add("input-error");
    setTimeout(() => taskInput.classList.remove("input-error"), 400);
    showToast("Please enter a task before adding.", "error");
    taskInput.focus();
    return;
  }

  const newTask = {
    id: Date.now(), // Simple unique ID based on timestamp.
    text: trimmedValue,
    completed: false,
  };

  tasks.unshift(newTask); // Add new tasks to the top of the list.
  saveTasksToStorage();
  renderTasks();

  taskInput.value = "";
  taskInput.focus();

  showToast("Task added successfully!", "success");
}

/**
 * Toggles the completed state of a task by its ID.
 * @param {number} id
 */
function toggleTaskComplete(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  task.completed = !task.completed;
  saveTasksToStorage();
  renderTasks();

  showToast(
    task.completed ? "Task marked as completed!" : "Task marked as pending.",
    task.completed ? "success" : "info"
  );
}

/**
 * Deletes a task by its ID, with a small exit animation.
 * @param {number} id
 */
function deleteTask(id) {
  const taskElement = taskList.querySelector(`[data-id="${id}"]`);

  const removeFromState = () => {
    tasks = tasks.filter((t) => t.id !== id);
    saveTasksToStorage();
    renderTasks();
    showToast("Task deleted.", "error");
  };

  if (taskElement) {
    taskElement.classList.add("removing");
    taskElement.addEventListener("animationend", removeFromState, { once: true });
  } else {
    removeFromState();
  }
}

/**
 * Clears every task from the list (after user confirmation).
 */
function clearAllTasks() {
  tasks = [];
  saveTasksToStorage();
  renderTasks();
  showToast("All tasks cleared.", "error");
}

/* ==========================================================================
   8. MODAL (CLEAR-ALL CONFIRMATION)
   ========================================================================== */

function openConfirmModal() {
  if (tasks.length === 0) {
    showToast("There are no tasks to clear.", "info");
    return;
  }
  confirmModal.classList.add("visible");
}

function closeConfirmModal() {
  confirmModal.classList.remove("visible");
}

/* ==========================================================================
   9. EVENT LISTENERS
   ========================================================================== */

// Add task on button click.
addBtn.addEventListener("click", addTask);

// Add task on Enter key press (Bonus Feature).
taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

// Event Delegation: a single listener on the parent <ul> handles clicks
// for ALL checkboxes and delete buttons, including future/dynamic tasks.
taskList.addEventListener("click", (event) => {
  const taskItem = event.target.closest(".task-item");
  if (!taskItem) return;

  const taskId = Number(taskItem.dataset.id);

  if (event.target.classList.contains("task-checkbox")) {
    toggleTaskComplete(taskId);
  }

  if (event.target.classList.contains("task-delete-btn")) {
    deleteTask(taskId);
  }
});

// Filter tab switching (also uses event delegation).
filterTabs.addEventListener("click", (event) => {
  const btn = event.target.closest(".filter-btn");
  if (!btn) return;

  // Update active state visually.
  filterTabs.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  currentFilter = btn.dataset.filter;
  renderTasks();
});

// Clear All button opens the confirmation modal.
clearAllBtn.addEventListener("click", openConfirmModal);

// Modal cancel / confirm actions.
cancelClearBtn.addEventListener("click", closeConfirmModal);
confirmClearBtn.addEventListener("click", () => {
  clearAllTasks();
  closeConfirmModal();
});

// Close modal if user clicks outside the modal box (on the overlay).
confirmModal.addEventListener("click", (event) => {
  if (event.target === confirmModal) {
    closeConfirmModal();
  }
});

// Close modal with Escape key.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && confirmModal.classList.contains("visible")) {
    closeConfirmModal();
  }
});

/* ==========================================================================
   10. APP INITIALIZATION
   ========================================================================== */

/**
 * Bootstraps the application: loads stored tasks, renders the UI,
 * and starts the live clock.
 */
function initApp() {
  loadTasksFromStorage();
  renderTasks();

  updateDateTime();
  setInterval(updateDateTime, 1000); // Live clock tick every second.

  taskInput.focus();
}

// Kick everything off once the DOM is ready.
document.addEventListener("DOMContentLoaded", initApp);
