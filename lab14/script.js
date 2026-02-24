const API = 'api.php';
let isAuthenticated = false;

// Элементы DOM
const authBlock = document.getElementById('authBlock');
const tasksBlock = document.getElementById('tasksBlock');
const authMessage = document.getElementById('authMessage');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskInput = document.getElementById('taskInput');
const tasksContainer = document.getElementById('tasks');

// Простейшая авторизация (имитация из предыдущей работы)
loginBtn.addEventListener('click', () => {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'user' && password === '123') {
        isAuthenticated = true;
        authBlock.style.display = 'none';
        tasksBlock.style.display = 'block';
        loadTasks(); // загружаем задачи сразу после входа
    } else {
        authMessage.textContent = 'Неверное имя или пароль';
    }
});

logoutBtn.addEventListener('click', () => {
    isAuthenticated = false;
    authBlock.style.display = 'block';
    tasksBlock.style.display = 'none';
    tasksContainer.innerHTML = '';
});

// Функция загрузки задач с сервера
function loadTasks() {
    fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'list' })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') {
            renderTasks(data.tasks);
        }
    });
}

// Добавление задачи
addTaskBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (!text) return;

    fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'add', text: text })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'success') {
            renderTasks(data.tasks);
            taskInput.value = ''; // очистить поле
        }
    });
});

// Удаление задачи (делегирование событий)
tasksContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const id = e.target.dataset.id;

        fetch(API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'delete', id: id })
        })
        .then(res => res.json())
        .then(data => {
            if (data.status === 'success') {
                renderTasks(data.tasks);
            }
        });
    }
});

// Функция рендеринга списка задач в DOM
function renderTasks(tasks) {
    tasksContainer.innerHTML = '';
    if (tasks.length === 0) {
        tasksContainer.innerHTML = '<p>Задач пока нет</p>';
        return;
    }

    tasks.forEach(task => {
        const taskEl = document.createElement('p');
        taskEl.innerHTML = `
            <span>${task.text}</span>
            <button class="delete-btn" data-id="${task.id}">✖</button>
        `;
        tasksContainer.appendChild(taskEl);
    });
}