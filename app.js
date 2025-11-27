// MockAPI Configuration - Replace with your actual MockAPI endpoint
const API_URL = 'https://your-mockapi-endpoint.mockapi.io/tasks';

// State
let tasks = [];

// DOM Elements (will be created dynamically)
let taskInput;
let tasksContainer;

// Initialize App
function init() {
    createAppStructure();
    loadTasks();
}

// Create the entire DOM structure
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

// Load tasks from API
async function loadTasks() {
    try {
        const response = await fetch(API_URL);
        tasks = await response.json();
        renderTasks();
    } catch (error) {
        console.error('Error loading tasks:', error);
        // If API fails, work with local state
        tasks = [];
        renderTasks();
    }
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

// Toggle task completion
async function toggleTask(id) {
    const task = tasks.find(t => t.id == id);
    if (!task) return;

    task.completed = !task.completed;

    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(task)
        });
        renderTasks();
    } catch (error) {
        console.error('Error updating task:', error);
        renderTasks();
    }
}

// Delete task
async function deleteTask(id) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        tasks = tasks.filter(t => t.id != id);
        renderTasks();
    } catch (error) {
        console.error('Error deleting task:', error);
        tasks = tasks.filter(t => t.id != id);
        renderTasks();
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

// Create task element
function createTaskElement(task) {
    const taskItem = document.createElement('div');
    taskItem.className = 'task-item';
    if (task.completed) {
        taskItem.classList.add('completed');
    }

    // Task text
    const taskText = document.createElement('span');
    taskText.className = 'task-text';
    taskText.textContent = task.text;

    // Actions container
    const actionsContainer = document.createElement('div');
    actionsContainer.className = 'task-actions';

    // Complete button
    const completeBtn = document.createElement('button');
    completeBtn.className = 'action-btn complete-btn';
    completeBtn.innerHTML = '✓';
    completeBtn.addEventListener('click', () => toggleTask(task.id));

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'action-btn delete-btn';
    deleteBtn.innerHTML = '🗑';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    // Append elements
    actionsContainer.appendChild(completeBtn);
    actionsContainer.appendChild(deleteBtn);

    taskItem.appendChild(taskText);
    taskItem.appendChild(actionsContainer);

    return taskItem;
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
