const state = {
    currentDate: new Date(),
    selectedDate: null, // Tracks which day detail is open
    tasks: JSON.parse(localStorage.getItem('studyPlannerTasks')) || []
};

const elements = {
    calendarGrid: document.getElementById('calendar-grid'),
    currentMonthYear: document.getElementById('current-month-year'),
    prevMonthBtn: document.getElementById('prev-month'),
    nextMonthBtn: document.getElementById('next-month'),

    // Detail Modal Elements
    detailModal: document.getElementById('detail-modal'),
    modalDateTitle: document.getElementById('modal-date-title'),
    closeModalBtn: document.getElementById('close-modal'),
    taskList: document.getElementById('task-list'),
    emptyState: document.getElementById('empty-state'),

    // Quick Add Elements
    quickAddForm: document.getElementById('quick-add-form'),
    quickTitle: document.getElementById('quick-title'),
    quickTime: document.getElementById('quick-time'),
    quickType: document.getElementById('quick-type')
};

// --- Calendar Logic ---

function generateCalendar(date) {
    const year = date.getFullYear();
    const month = date.getMonth();

    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"];
    elements.currentMonthYear.textContent = `${monthNames[month]} ${year}`;

    elements.calendarGrid.innerHTML = '';

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDayIndex = firstDay.getDay();
    const totalDays = lastDay.getDate();
    const prevMonthLastDay = new Date(year, month, 0).getDate();

    // Previous Month Filler
    for (let i = startDayIndex; i > 0; i--) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('day-cell', 'other-month');
        dayDiv.innerHTML = `<span class="day-number">${prevMonthLastDay - i + 1}</span>`;
        elements.calendarGrid.appendChild(dayDiv);
    }

    // Current Month
    const today = new Date();
    for (let i = 1; i <= totalDays; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('day-cell');

        if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            dayDiv.classList.add('today');
        }

        const currentDayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        dayDiv.innerHTML = `<span class="day-number">${i}</span>`;

        // Render Previews
        const daysTasks = state.tasks
            .filter(task => task.date === currentDayStr)
            .sort((a, b) => (a.time || '23:59') > (b.time || '23:59') ? 1 : -1);

        // Show max 3 previews to avoid overflow
        daysTasks.slice(0, 3).forEach(task => {
            const preview = document.createElement('div');
            preview.classList.add('task-preview', task.type);
            preview.textContent = task.title;
            dayDiv.appendChild(preview);
        });

        if (daysTasks.length > 3) {
            const more = document.createElement('div');
            more.style.fontSize = '0.7rem';
            more.style.color = 'var(--text-secondary)';
            more.style.textAlign = 'center';
            more.textContent = `+${daysTasks.length - 3} more`;
            dayDiv.appendChild(more);
        }

        // Click to Open Detail View
        dayDiv.addEventListener('click', () => openDetailView(currentDayStr));

        elements.calendarGrid.appendChild(dayDiv);
    }

    // Next Month Filler
    const lastDayIndex = new Date(year, month, totalDays).getDay();
    const nextMonthPadding = 6 - lastDayIndex;
    for (let i = 1; i <= nextMonthPadding; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('day-cell', 'other-month');
        dayDiv.innerHTML = `<span class="day-number">${i}</span>`;
        elements.calendarGrid.appendChild(dayDiv);
    }
}

// --- Detail View Logic ---

function openDetailView(dateStr) {
    state.selectedDate = dateStr;
    const dateObj = new Date(dateStr + 'T00:00:00'); // Fix timezone offset issues

    // Format Header Date
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    elements.modalDateTitle.textContent = dateObj.toLocaleDateString('en-US', options);

    renderDetailTasks(dateStr);

    // Show Modal
    elements.detailModal.classList.add('active');
    elements.quickTitle.focus();
}

function renderDetailTasks(dateStr) {
    elements.taskList.innerHTML = '';
    const dateTasks = state.tasks
        .filter(t => t.date === dateStr)
        .sort((a, b) => (a.time || '23:59') > (b.time || '23:59') ? 1 : -1);

    if (dateTasks.length === 0) {
        elements.emptyState.style.display = 'block';
    } else {
        elements.emptyState.style.display = 'none';
        dateTasks.forEach(task => {
            const item = document.createElement('div');
            item.classList.add('task-list-item');

            // Format time (e.g., 14:00 -> 2:00 PM)
            let timeDisplay = '--:--';
            if (task.time) {
                const [hours, minutes] = task.time.split(':');
                const h = parseInt(hours, 10);
                const ampm = h >= 12 ? 'PM' : 'AM';
                const h12 = h % 12 || 12;
                timeDisplay = `${h12}:${minutes} ${ampm}`;
            }

            item.innerHTML = `
                <span class="task-time">${timeDisplay}</span>
                <div class="task-info">
                    <span class="task-title">${task.title}</span>
                    <span class="task-tag tag-${task.type}">${task.type === 'assignment' ? 'Assignment' : 'Exam'}</span>
                </div>
                <!-- Delete Button (Optional, can add later) -->
                <button onclick="deleteTask(${task.id})" style="background:none; border:none; color: #ef4444; cursor:pointer;" title="Delete">&times;</button>
            `;
            elements.taskList.appendChild(item);
        });
    }
}

function deleteTask(id) {
    state.tasks = state.tasks.filter(t => t.id !== id);
    saveTasks();
    renderDetailTasks(state.selectedDate); // Re-render detail
}
// Make accessible globally for onclick
window.deleteTask = deleteTask;

// --- Task Management ---

function saveTasks() {
    localStorage.setItem('studyPlannerTasks', JSON.stringify(state.tasks));
    generateCalendar(state.currentDate); // Re-render calendar grid
}

// --- Event Listeners ---

elements.prevMonthBtn.addEventListener('click', () => {
    state.currentDate.setMonth(state.currentDate.getMonth() - 1);
    generateCalendar(state.currentDate);
});

elements.nextMonthBtn.addEventListener('click', () => {
    state.currentDate.setMonth(state.currentDate.getMonth() + 1);
    generateCalendar(state.currentDate);
});

elements.closeModalBtn.addEventListener('click', () => {
    elements.detailModal.classList.remove('active');
    state.selectedDate = null;
});

// Close modal on outside click
elements.detailModal.addEventListener('click', (e) => {
    if (e.target === elements.detailModal) {
        elements.detailModal.classList.remove('active');
        state.selectedDate = null;
    }
});

// Quick Add Handler
elements.quickAddForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!state.selectedDate) return;

    const title = elements.quickTitle.value.trim();
    if (!title) return;

    const newTask = {
        id: Date.now(),
        title: title,
        time: elements.quickTime.value,
        type: elements.quickType.value,
        date: state.selectedDate,
        notes: ''
    };

    state.tasks.push(newTask);
    saveTasks();

    // Clear Input but keep modal open
    elements.quickTitle.value = '';
    elements.quickTime.value = '';

    // Re-render detail list
    renderDetailTasks(state.selectedDate);
});

// Initialize
generateCalendar(state.currentDate);
