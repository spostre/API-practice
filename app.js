// MockAPI
const API_URL = '';

// State
let tasks = [];

// DOM Elements
let taskInput;
let tasksContainer;

// Initialize App
function init() {
    createAppStructure();
    loadTasks();
}

// Create the entire DOM structure (Render)
function createAppStructure() {
    const app = document.getElementById('app');

    // Create title
    const title = document.createElement('h1');
    title.className = 'title';
    title.textContent = 'Just do it.';

    // Create input container
    const inputContainer = document.createElement('div');
    inputContainer.className = 'input-container';

    // Create input
    taskInput = document.createElement('input');
    taskInput.type = 'text';
    taskInput.className = 'task-input';
    taskInput.placeholder = 'Add a task';
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    // Create add button
    const addBtn = document.createElement('button');
    addBtn.className = 'add-btn';
    addBtn.textContent = 'I Got This!';
    addBtn.addEventListener('click', addTask);

    // Create tasks container
    tasksContainer = document.createElement('div');
    tasksContainer.className = 'tasks-container';

    // Append elements
    inputContainer.appendChild(taskInput);
    inputContainer.appendChild(addBtn);

    app.appendChild(title);
    app.appendChild(inputContainer);
    app.appendChild(tasksContainer);
}

// Add new task
async function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') return;

    const newTask = {
        text: taskText,
        completed: false
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newTask)
        });

        const savedTask = await response.json();
        tasks.push(savedTask);
        renderTasks();
        taskInput.value = '';
    } catch (error) {
        console.error('Error adding task:', error);
        // Fallback: add to local state with temporary ID
        newTask.id = Date.now().toString();
        tasks.push(newTask);
        renderTasks();
        taskInput.value = '';
    }
}


// Render all tasks
function renderTasks() {
    tasksContainer.innerHTML = '';

    tasks.forEach(task => {
        const taskItem = createTaskElement(task);
        tasksContainer.appendChild(taskItem);
    });
}

document.addEventListener('DOMContentLoaded', init);
