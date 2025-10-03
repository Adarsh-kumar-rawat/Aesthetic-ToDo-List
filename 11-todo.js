// Load todos from browser storage or use default
const todoList = JSON.parse(localStorage.getItem('todoList')) || [
    {name: 'Make dinner', dueDate: '2025-10-01'},
    {name: 'Study JavaScript', dueDate: '2025-10-02'}
];

// Dark mode functionality
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    document.getElementById('themeToggle').textContent = '☀️';
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    const themeToggle = document.getElementById('themeToggle');
    
    if (isDark) {
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
}

// Save todos to browser storage
function saveTodos() {
    localStorage.setItem('todoList', JSON.stringify(todoList));
}

renderTodoList();

function renderTodoList() {
    let todoListHTML = '';
    
    if (todoList.length === 0) {
        todoListHTML = '<div class="empty-state">No tasks yet. Add one to get started!</div>';
    } else {
        for (let i = 0; i < todoList.length; i++) {
            const todoObj = todoList[i];
            const name = todoObj.name;
            const dueDate = todoObj.dueDate;
            
            const html = `
                <div class="todo-item">
                    <div class="todo-name">${name}</div>
                    <div class="todo-date">${dueDate}</div>
                    <button class="delete-btn" onclick="
                        todoList.splice(${i}, 1);
                        saveTodos();
                        renderTodoList();
                    ">Delete</button>
                </div>
            `;
            todoListHTML += html;
        }
    }
    
    document.querySelector('.js-todo-list').innerHTML = todoListHTML;
}

function addtodo() {
    const input = document.querySelector('.js-name-input');
    const name = input.value.trim();
    const dateInput = document.querySelector('.js-due-date');
    const dueDate = dateInput.value;
    
    if (name === '') {
        alert('Please enter a task name!');
        return;
    }
    
    if (dueDate === '') {
        alert('Please select a due date!');
        return;
    }
    
    todoList.push({name, dueDate});
    saveTodos();
    input.value = '';
    dateInput.value = '';
    renderTodoList();
}

document.querySelector('.js-name-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addtodo();
    }
});

// Interactive Background Particles
const canvas = document.getElementById('particleCanvas');
const particles = [];
const particleCount = 50;
const colors = ['rgba(102, 126, 234, 0.5)', 'rgba(118, 75, 162, 0.5)', 'rgba(255, 255, 255, 0.3)'];

function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 8 + 4;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const duration = Math.random() * 2 + 2;
    const delay = Math.random() * 2;
    
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.background = color;
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.animationDuration = duration + 's';
    particle.style.animationDelay = delay + 's';
    
    canvas.appendChild(particle);
    particles.push(particle);
    
    setTimeout(() => {
        particle.remove();
        particles.splice(particles.indexOf(particle), 1);
    }, 3000);
}

// Create initial particles
for (let i = 0; i < particleCount; i++) {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    createParticle(x, y);
}

// Mouse move interaction
let mouseTimeout;
document.addEventListener('mousemove', (e) => {
    clearTimeout(mouseTimeout);
    mouseTimeout = setTimeout(() => {
        if (particles.length < 100) {
            createParticle(e.clientX, e.clientY);
        }
    }, 50);
});

// Click interaction
document.addEventListener('click', (e) => {
    for (let i = 0; i < 5; i++) {
        const offsetX = (Math.random() - 0.5) * 50;
        const offsetY = (Math.random() - 0.5) * 50;
        createParticle(e.clientX + offsetX, e.clientY + offsetY);
    }
});

// Continuous particle generation
setInterval(() => {
    if (particles.length < particleCount) {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        createParticle(x, y);
    }
}, 500);