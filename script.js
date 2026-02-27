document.addEventListener("DOMContentLoaded", () => {
    
    // THEME TOGGLE
    if (localStorage.getItem('rog-theme') === 'light') {
        document.body.classList.add('light-mode');
    }

    window.toggleTheme = () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            localStorage.setItem('rog-theme', 'light');
        } else {
            localStorage.setItem('rog-theme', 'dark');
        }
    }

    const tBtn1 = document.getElementById('theme-toggle');
    const tBtn2 = document.getElementById('theme-toggle-app');
    if(tBtn1) tBtn1.addEventListener('click', window.toggleTheme);
    if(tBtn2) tBtn2.addEventListener('click', window.toggleTheme);

    // TASK MATRIX
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    if (taskForm && taskList) {
        let tasks = JSON.parse(localStorage.getItem('rog-tasks')) || [];

        function renderTasks() {
            taskList.innerHTML = '';
            tasks.forEach((task, index) => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>
                    <div class="task-actions">
                        <button class="action-btn check-btn" onclick="toggleTask(${index})"><i class="fas fa-check"></i></button>
                        <button class="action-btn del-btn" onclick="deleteTask(${index})"><i class="fas fa-trash"></i></button>
                    </div>
                `;
                taskList.appendChild(li);
            });
        }

        taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = taskInput.value.trim();
            if (text) {
                tasks.push({ text: text, completed: false });
                localStorage.setItem('rog-tasks', JSON.stringify(tasks));
                taskInput.value = '';
                renderTasks();
            }
        });

        window.toggleTask = (index) => {
            tasks[index].completed = !tasks[index].completed;
            localStorage.setItem('rog-tasks', JSON.stringify(tasks));
            renderTasks();
        };

        window.deleteTask = (index) => {
            tasks.splice(index, 1);
            localStorage.setItem('rog-tasks', JSON.stringify(tasks));
            renderTasks();
        };

        renderTasks(); 
    }

    // FOCUS ENGINE
    const minEl = document.getElementById('minutes');
    const secEl = document.getElementById('seconds');
    const startBtn = document.getElementById('start-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const resetBtn = document.getElementById('reset-btn');

    if (minEl && secEl) {
        let timeLeft = 25 * 60; 
        let timerInterval;
        let isRunning = false;

        function updateDisplay() {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            minEl.textContent = minutes.toString().padStart(2, '0');
            secEl.textContent = seconds.toString().padStart(2, '0');
        }

        startBtn.addEventListener('click', () => {
            if (!isRunning) {
                isRunning = true;
                timerInterval = setInterval(() => {
                    if (timeLeft > 0) {
                        timeLeft--;
                        updateDisplay();
                    } else {
                        clearInterval(timerInterval);
                        isRunning = false;
                        alert("FOCUS SEQUENCE COMPLETE!");
                    }
                }, 1000);
            }
        });

        pauseBtn.addEventListener('click', () => {
            clearInterval(timerInterval);
            isRunning = false;
        });

        resetBtn.addEventListener('click', () => {
            clearInterval(timerInterval);
            isRunning = false;
            timeLeft = 25 * 60;
            updateDisplay();
        });
    }
});