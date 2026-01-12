import './style.css';

const API_URL = '/api/tasks';
let state = { todo: [], inProgress: [], completed: [] };

const elements = {
  todoList: document.getElementById('todo-list'),
  inProgressList: document.getElementById('inprogress-list'),
  completedList: document.getElementById('completed-list'),
  todoCount: document.getElementById('todo-count'),
  inProgressCount: document.getElementById('inprogress-count'),
  completedCount: document.getElementById('completed-count'),
  input: document.getElementById('new-task-input'),
  addBtn: document.getElementById('add-btn'),
  currentDate: document.getElementById('current-date')
};

// --- Initialization ---
async function init() {
  await loadState(); // Now async
  updateDate();
  renderBoard();
  setupEventListeners();
}

// --- Persistence (API) ---
async function loadState() {
  try {
    const res = await fetch(API_URL);
    const tasks = await res.json();

    // Reset state
    state = { todo: [], inProgress: [], completed: [] };

    if (tasks.data) {
      tasks.data.forEach(task => {
        if (state[task.column]) {
          state[task.column].push(task);
        }
      });
    }
  } catch (e) {
    console.error('API Load Error', e);
  }
}

async function createTask(content) {
  const newTask = {
    id: Date.now().toString(),
    content: content,
    column: 'todo',
    createdAt: new Date().toISOString(),
    position: 0 // Default top
  };

  // Optimistic Update
  state.todo.unshift(newTask);
  renderBoard();

  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTask)
    });
  } catch (e) {
    console.error('API Create Error', e);
    // Revert on failure (optional)
    loadState();
    renderBoard();
  }
}

async function updateTask(id, updates) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
  } catch (e) {
    console.error('API Update Error', e);
  }
}

async function removeTask(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
  } catch (e) {
    console.error('API Delete Error', e);
  }
}


// --- Helpers ---
function updateDate() {
  elements.currentDate.textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}

function formatTimeAgo(timestamp) {
  const seconds = Math.floor((new Date() - new Date(timestamp)) / 1000);
  if (seconds < 60) return "Just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return Math.floor(hours / 24) + "d ago";
}

// --- Core Logic ---
function addTask(text) {
  if (!text.trim()) return;
  createTask(text.trim());
  elements.input.value = '';
}

function deleteTask(id, column) {
  // Optimistic UI
  state[column] = state[column].filter(t => t.id !== id);
  renderBoard();

  removeTask(id);
}

function moveTask(id, fromCol, toCol, newIndex) {
  const taskIdx = state[fromCol].findIndex(t => t.id === id);
  if (taskIdx === -1) return;

  const [task] = state[fromCol].splice(taskIdx, 1);
  task.column = toCol; // Update column prop locally

  // FIX: Use splice to insert at specific index instead of unshifting to top
  state[toCol].splice(newIndex, 0, task);
  renderBoard();

  // FIX: Persist Order by updating positions for the entire column
  // (Simple brute-force update for local app reliability)
  state[toCol].forEach((t, index) => {
    t.position = index;
    updateTask(t.id, {
      column: toCol,
      position: index
    });
  });

  // If moved between columns, update the source column order too to close gaps
  if (fromCol !== toCol) {
    state[fromCol].forEach((t, index) => {
      t.position = index;
      updateTask(t.id, { position: index });
    });
  }
}

// --- Rendering ---
function renderBoard() {
  renderColumn('todo', elements.todoList, elements.todoCount);
  renderColumn('inProgress', elements.inProgressList, elements.inProgressCount);
  renderColumn('completed', elements.completedList, elements.completedCount);
}

function renderColumn(colName, listEl, countEl) {
  listEl.innerHTML = '';
  const tasks = state[colName];
  countEl.textContent = tasks.length;

  tasks.forEach(task => {
    const card = createCard(task, colName);
    listEl.appendChild(card);
  });
}

function createCard(task, colName) {
  const el = document.createElement('div');
  el.className = 'task-card slide-up';
  el.dataset.id = task.id;
  el.dataset.column = colName;

  const timeString = new Date(task.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  el.innerHTML = `
    <div class="task-content">${task.content}</div>
    <div class="task-meta">
      <span>${timeString} • ${formatTimeAgo(task.createdAt)}</span>
      <button class="delete-btn"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
    </div>
  `;

  el.querySelector('.delete-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    deleteTask(task.id, colName);
  });

  // Attach Pointer Events
  el.addEventListener('pointerdown', handlePointerDown);

  return el;
}

// --- Physics Drag & Drop System ---
let isDragging = false;
let dragEl = null;       // The original element hidden
let ghostEl = null;      // The floating clone
let placeholderEl = null;// Visual space reservation
let startX = 0;
let startY = 0;
let ghostWidth = 0;
let ghostHeight = 0;
let grabOffsetX = 0;
let grabOffsetY = 0;

// Physics vars
let lastX = 0;
let velocityX = 0;
let currentRotation = 0;

function handlePointerDown(e) {
  if (e.target.closest('button')) return; // Ignore button clicks
  e.preventDefault();

  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();

  isDragging = true;
  dragEl = card;
  startX = e.clientX;
  startY = e.clientY;
  lastX = e.clientX;

  grabOffsetX = e.clientX - rect.left;
  grabOffsetY = e.clientY - rect.top;

  ghostWidth = rect.width;
  ghostHeight = rect.height;

  // Create Ghost
  ghostEl = card.cloneNode(true);
  ghostEl.className = 'drag-ghost';
  ghostEl.style.width = `${ghostWidth}px`;
  ghostEl.style.height = `${ghostHeight}px`;
  ghostEl.style.setProperty('--ghost-width', `${ghostWidth}px`);
  ghostEl.style.setProperty('--ghost-height', `${ghostHeight}px`);

  updateGhostPosition(e.clientX, e.clientY);

  document.body.appendChild(ghostEl);
  document.body.classList.add('dragging-active');

  // Create Placeholder
  placeholderEl = document.createElement('div');
  placeholderEl.className = 'task-placeholder';
  placeholderEl.style.height = `${ghostHeight}px`;

  card.parentNode.insertBefore(placeholderEl, card);
  card.style.display = 'none';

  document.addEventListener('pointermove', handlePointerMove);
  document.addEventListener('pointerup', handlePointerUp);
}

function handlePointerMove(e) {
  if (!isDragging) return;
  e.preventDefault();

  // Physics Calculation
  const deltaX = e.clientX - lastX;
  velocityX = deltaX;
  lastX = e.clientX;

  const targetRotation = Math.max(-10, Math.min(10, velocityX * 0.8));
  currentRotation += (targetRotation - currentRotation) * 0.2;

  updateGhostPosition(e.clientX, e.clientY);

  // Hit Testing
  const hitElement = document.elementFromPoint(e.clientX, e.clientY);
  const col = hitElement?.closest('.column');

  document.querySelectorAll('.column').forEach(c => c.classList.remove('drag-over'));

  if (col) {
    col.classList.add('drag-over');
    const taskList = col.querySelector('.task-list');

    // Calculate Insertion Point
    const afterElement = getDragAfterElement(taskList, e.clientY);

    if (afterElement == null) {
      taskList.appendChild(placeholderEl);
    } else {
      taskList.insertBefore(placeholderEl, afterElement);
    }
  }
}

function getDragAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll('.task-card:not(.dragging)')];

  return draggableElements.reduce((closest, child) => {
    // Treat the hidden original element as non-existent for calculation
    if (child === dragEl) return closest;

    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;

    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function updateGhostPosition(x, y) {
  if (!ghostEl) return;
  const top = y - grabOffsetY;
  const left = x - grabOffsetX;
  ghostEl.style.transform = `translate(${left}px, ${top}px) rotate(${currentRotation}deg) scale(1.05)`;
}

function handlePointerUp(e) {
  if (!isDragging) return;

  // Determine final location based on placeholder
  const finalContainer = placeholderEl.parentElement;

  if (finalContainer && dragEl) {
    const fromColId = dragEl.dataset.column;
    const toColId = finalContainer.id.replace('-list', '').replace('inprogress', 'inProgress');
    const taskId = dragEl.dataset.id;

    // Find new index
    // We can't use placeholderEl index directly because dragEl is still in DOM (hidden)
    // So we iterate the children of finalContainer ignoring dragEl and finding placeholder position
    const children = Array.from(finalContainer.children);
    const newIndex = children.filter(c => c !== dragEl).indexOf(placeholderEl);

    moveTask(taskId, fromColId, toColId, newIndex);

  } else {
    renderBoard();
  }

  // Cleanup
  if (ghostEl) ghostEl.remove();
  if (placeholderEl) placeholderEl.remove();
  if (dragEl) dragEl.style.display = '';
  document.body.classList.remove('dragging-active');
  document.querySelectorAll('.column').forEach(c => c.classList.remove('drag-over'));

  document.removeEventListener('pointermove', handlePointerMove);
  document.removeEventListener('pointerup', handlePointerUp);

  isDragging = false;
  dragEl = null;
  ghostEl = null;
}

// --- Event Listeners ---
function setupEventListeners() {
  elements.addBtn.addEventListener('click', () => addTask(elements.input.value));
  elements.input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask(elements.input.value);
  });
  setInterval(renderBoard, 60000);
}

// Start
init();
