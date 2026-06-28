document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    const totalStat = document.getElementById('total-stat');
    const clearAllBtn = document.getElementById('clear-all-btn');

    // Internal Memory Management State Array
    let tasks = [
        { id: 1, title: "Configure system production interface modules" },
        { id: 2, title: "Optimize core cascading spreadsheet layout architecture" }
    ];

    // Core Initialization Call
    renderTasks();

    // Render elements onto UI DOM template
    function renderTasks() {
        taskList.innerHTML = '';
        
        if(tasks.length === 0) {
            taskList.innerHTML = `<li style="color: var(--text-secondary); text-align: center; padding: 20px;">No operational logging flows detected.</li>`;
        }

        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = 'task-item';
            li.innerHTML = `
                <span>${task.title}</span>
                <button class="delete-task-btn" data-id="${task.id}">✕</button>
            `;
            taskList.appendChild(li);
        });

        // Track stats metrics summary counts dynamically
        totalStat.innerText = tasks.length;
    }

    // Add task execute cycle
    addTaskBtn.addEventListener('click', () => {
        const text = taskInput.value.trim();
        if (text !== '') {
            tasks.push({
                id: Date.now(),
                title: text
            });
            taskInput.value = '';
            renderTasks();
        }
    });

    // Capture task keyboard Enter executions
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTaskBtn.click();
        }
    });

    // Delete single system log item delegation
    taskList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-task-btn')) {
            const idToDrop = parseInt(e.target.dataset.id);
            tasks = tasks.filter(task => task.id !== idToDrop);
            renderTasks();
        }
    });

    // Total table log flushing array sequence execution
    clearAllBtn.addEventListener('click', () => {
        tasks = [];
        renderTasks();
    });
});
