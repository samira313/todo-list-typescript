// Define the shape of a Task object
interface Task {
    id: number;       // Unique identifier for each task
    title: string;    // Task description
    completed: boolean; // Whether the task is done or not
}

class ToDoApp {
    // Private properties to store tasks and DOM elements
    private tasks: Task[] = [];
    private taskInput = document.getElementById("taskInput") as HTMLInputElement;
    private taskList = document.getElementById("taskList") as HTMLUListElement;
    private addTaskBtn = document.getElementById("addTaskBtn") as HTMLButtonElement;

    constructor() {
        // Bind the addTask method to the "Add" button
        this.addTaskBtn.addEventListener("click", () => this.addTask());

        // Load tasks from localStorage when the app starts
        this.loadTasks();

        // Render the loaded tasks
        this.renderTasks();
    }

    // Add a new task to the list
    private addTask() {
        const title = this.taskInput.value.trim();
        if (!title) return; // Prevent adding empty tasks

        const newTask: Task = {
            id: Date.now(), // Use current timestamp as unique ID
            title,
            completed: false
        };

        this.tasks.push(newTask);  // Add the task to the array
        this.saveTasks();          // Save tasks to localStorage
        this.renderTasks();        // Update the UI
        this.taskInput.value = ""; // Clear input field
    }

    // Toggle the completed status of a task
    private toggleTask(id: number) {
        this.tasks = this.tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        this.saveTasks();
        this.renderTasks();
    }

    // Delete a task by its ID
    private deleteTask(id: number) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.renderTasks();
    }

    // Render tasks in the UI
    private renderTasks() {
        this.taskList.innerHTML = "";  // Clear existing list

        this.tasks.forEach(task => {
            const li = document.createElement("li");
            li.innerHTML = `
                <span style="text-decoration:${task.completed ? 'line-through' : 'none'}">
                    ${task.title}
                </span>
                <div>
                    <button onclick="app.toggleTask(${task.id})">✔</button>
                    <button onclick="app.deleteTask(${task.id})">❌</button>
                </div>
            `;
            this.taskList.appendChild(li);
        });
    }

    // Save tasks to localStorage
    private saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
    }

    // Load tasks from localStorage
    private loadTasks() {
        const saved = localStorage.getItem("tasks");
        if (saved) {
            this.tasks = JSON.parse(saved);
        }
    }
}

// Create an instance of the app
const app = new ToDoApp();

// Make the app instance accessible globally (needed for inline event handlers)
(window as any).app = app;
