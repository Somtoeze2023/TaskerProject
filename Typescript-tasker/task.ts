interface Task {
    id: number;
    name: string;
    description?: string;
    date: Date;
    completed: boolean;
}

let tasks: Task[] = [
    {
        id: 1,
        name: "Review Project Proposal",
        description: "Read through the initial draft and provide feedback on the budget section.",
        date: new Date("2026-08-10T09:00:00Z"),
        completed: true
    },
    {
        id: 2,
        name: "Team Sync Meeting",
        description: undefined,
        date: new Date("2026-08-11T10:00:00Z"),
        completed: false
    },
    {
        id: 3,
        name: "Database Optimization",
        description: "Run index tuning scripts on the production cluster to improve query response times.",
        date: new Date("2026-08-12T14:30:00Z"),
        completed: false
    },
    {
        id: 4,
        name: "Gym Session",
        description: "Cardio and upper body workout.",
        date: new Date("2026-08-12T18:00:00Z"),
        completed: true
    },
    {
        id: 5,
        name: "Doctor Appointment",
        description: undefined,
        date: new Date("2026-08-14T08:15:00Z"),
        completed: false
    },
    {
        id: 6,
        name: "Grocery Shopping",
        description: "Pick up milk, eggs, chicken breast, and fresh vegetables.",
        date: new Date("2026-08-15T11:00:00Z"),
        completed: false
    },
    {
        id: 7,
        name: "Submit Expense Reports",
        description: "Compile and upload all travel receipts from the Q2 conference.",
        date: new Date("2026-08-17T17:00:00Z"),
        completed: true
    },
    {
        id: 8,
        name: "Update Documentation",
        description: "Document the new API endpoints added during the last sprint.",
        date: new Date("2026-08-18T13:00:00Z"),
        completed: false
    },
    {
        id: 9,
        name: "Car Maintenance",
        description: "Scheduled oil change and tire rotation at the local dealership.",
        date: new Date("2026-08-19T07:30:00Z"),
        completed: false
    },
    {
        id: 10,
        name: "Plan Weekend Getaway",
        description: undefined,
        date: new Date("2026-08-20T20:00:00Z"),
        completed: false
    },
    {
        id: 11,
        name: "Code Review: Pull Request #42",
        description: "Check the authentication middleware logic for potential edge cases.",
        date: new Date("2026-08-21T15:45:00Z"),
        completed: true
    },
    {
        id: 12,
        name: "Call Parents",
        description: "Catch up and finalize plans for Sunday dinner.",
        date: new Date("2026-08-23T16:00:00Z"),
        completed: false
    }
];

const ongoingList = document.getElementById('ongoing-task-list') as HTMLDivElement;
const overdueList = document.getElementById('overdue-task-list') as HTMLDivElement;
const completedList = document.getElementById('completed-task-list') as HTMLDivElement;

const ongoingSection = document.getElementById('ongoing-section') as HTMLDivElement;
const overdueSection = document.getElementById('overdue-section') as HTMLDivElement;
const completedSection = document.getElementById('completed-section') as HTMLDivElement;

const countAll = document.getElementById('count-all') as HTMLSpanElement;
const countOngoing = document.getElementById('count-ongoing') as HTMLSpanElement;
const countOverdue = document.getElementById('count-overdue') as HTMLSpanElement;
const countCompleted = document.getElementById('count-completed') as HTMLSpanElement;
const filterButtons = document.querySelectorAll('.filter-btn') as NodeListOf<HTMLButtonElement>;

const modal = document.getElementById('task-modal') as HTMLDivElement;
const openModalBtn = document.getElementById('open-modal-btn') as HTMLButtonElement;
const closeModalBtn = document.getElementById('cancel-modal-btn') as HTMLButtonElement;
const taskForm = document.getElementById('task-form') as HTMLFormElement;
const taskNameInput = document.getElementById('task-name-input') as HTMLInputElement;
const taskDescInput = document.getElementById('task-desc-input') as HTMLTextAreaElement;
const taskDateInput = document.getElementById('task-date-input') as HTMLInputElement;

const searchInput = document.getElementById('search-input') as HTMLInputElement;

let currentFilter: string = 'all';
let editingTaskId: number | null = null; 

const editIconSvg: string = `
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
    </svg>`;

const deleteIconSvg: string = `
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
    </svg>`;

function renderTasks(): void {
    ongoingList.innerHTML = '';
    overdueList.innerHTML = '';
    completedList.innerHTML = '';

    const now: Date = new Date();
    const query: string = searchInput ? searchInput.value.toLowerCase().trim() : '';

    const searchableTasks: Task[] = tasks.filter((task: Task) => {
        const matchesName: boolean = task.name.toLowerCase().includes(query);
        const matchesDesc: boolean = task.description ? task.description.toLowerCase().includes(query) : false;
        return matchesName || matchesDesc;
    });

    const overdueTasks: Task[] = searchableTasks.filter((task: Task) => !task.completed && new Date(task.date) < now);
    const ongoingTasks: Task[] = searchableTasks.filter((task: Task) => !task.completed && new Date(task.date) >= now);
    const completedTasks: Task[] = searchableTasks.filter((task: Task) => task.completed);

    if (currentFilter === 'ongoing') {
        ongoingSection.style.display = 'block';
        overdueSection.style.display = 'none';
        completedSection.style.display = 'none';
    } else if (currentFilter === 'overdue') {
        ongoingSection.style.display = 'none';
        overdueSection.style.display = 'block';
        completedSection.style.display = 'none';
    } else if (currentFilter === 'completed') {
        ongoingSection.style.display = 'none';
        overdueSection.style.display = 'none';
        completedSection.style.display = 'block';
    } else {
        ongoingSection.style.display = 'block';
        overdueSection.style.display = 'block';
        completedSection.style.display = 'block';
    }

    if (ongoingTasks.length === 0) {
        ongoingList.innerHTML = `<div class="px-6 py-6 text-center text-sm text-gray-400">No ongoing tasks found.</div>`;
    } else {
        ongoingTasks.forEach((task: Task) => {
            const taskDate: Date = new Date(task.date);
            const formattedDate: string = !isNaN(taskDate.getTime()) ? taskDate.toISOString().split('T')[0] : '';
            const descriptionText: string = task.description ? task.description : '';

            const row: HTMLDivElement = document.createElement('div');
            row.className = "flex items-center justify-between px-6 py-4 hover:bg-gray-50/80 transition-colors gap-4";
            row.innerHTML = `
                <div class="flex items-start gap-3 min-w-0 flex-1">
                    <input type="checkbox" data-id="${task.id}" class="task-checkbox mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer shrink-0">
                    <div class="min-w-0">
                        <p class="text-sm font-medium text-gray-900 truncate">${task.name}</p>
                        <p class="text-xs text-gray-500 mt-0.5">${descriptionText}</p>
                    </div>
                </div>
                <div class="flex items-center gap-4 shrink-0">
                    <span class="text-sm text-gray-500">${formattedDate}</span>
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">• Ongoing</span>
                    <button data-id="${task.id}" class="edit-btn p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer" title="Edit">${editIconSvg}</button>
                    <button data-id="${task.id}" class="delete-btn p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer" title="Delete">${deleteIconSvg}</button>
                </div>
            `;
            ongoingList.appendChild(row);
        });
    }

    if (overdueTasks.length === 0) {
        overdueList.innerHTML = `<div class="px-6 py-6 text-center text-sm text-gray-400">No overdue tasks found.</div>`;
    } else {
        overdueTasks.forEach((task: Task) => {
            const taskDate: Date = new Date(task.date);
            const formattedDate: string = !isNaN(taskDate.getTime()) ? taskDate.toISOString().split('T')[0] : '';
            const descriptionText: string = task.description ? task.description : '';

            const row: HTMLDivElement = document.createElement('div');
            row.className = "flex items-center justify-between px-6 py-4 hover:bg-gray-50/80 transition-colors gap-4";
            row.innerHTML = `
                <div class="flex items-start gap-3 min-w-0 flex-1">
                    <input type="checkbox" data-id="${task.id}" class="task-checkbox mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer shrink-0">
                    <div class="min-w-0">
                        <p class="text-sm font-medium text-gray-900 truncate">${task.name}</p>
                        <p class="text-xs text-gray-500 mt-0.5">${descriptionText}</p>
                    </div>
                </div>
                <div class="flex items-center gap-4 shrink-0">
                    <span class="text-sm text-red-500 font-medium">${formattedDate}</span>
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700">⚠️ Overdue</span>
                    <button data-id="${task.id}" class="edit-btn p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer" title="Edit">${editIconSvg}</button>
                    <button data-id="${task.id}" class="delete-btn p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer" title="Delete">${deleteIconSvg}</button>
                </div>
            `;
            overdueList.appendChild(row);
        });
    }

    if (completedTasks.length === 0) {
        completedList.innerHTML = `<div class="px-6 py-6 text-center text-sm text-gray-400">No completed tasks found.</div>`;
    } else {
        completedTasks.forEach((task: Task) => {
            const taskDate: Date = new Date(task.date);
            const formattedDate: string = !isNaN(taskDate.getTime()) ? taskDate.toISOString().split('T')[0] : '';
            const descriptionText: string = task.description ? task.description : '';

            const row: HTMLDivElement = document.createElement('div');
            row.className = "flex items-center justify-between px-6 py-4 bg-gray-50/30 opacity-75 hover:bg-gray-50/80 transition-colors gap-4";
            row.innerHTML = `
                <div class="flex items-start gap-3 min-w-0 flex-1">
                    <input type="checkbox" data-id="${task.id}" class="task-checkbox mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer shrink-0" checked>
                    <div class="min-w-0">
                        <p class="text-sm font-medium text-gray-400 line-through truncate">${task.name}</p>
                        <p class="text-xs text-gray-400 mt-0.5">${descriptionText}</p>
                    </div>
                </div>
                <div class="flex items-center gap-4 shrink-0">
                    <span class="text-sm text-gray-400">${formattedDate}</span>
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">✓ Completed</span>
                    <button data-id="${task.id}" class="edit-btn p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer" title="Edit">${editIconSvg}</button>
                    <button data-id="${task.id}" class="delete-btn p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer" title="Delete">${deleteIconSvg}</button>
                </div>
            `;
            completedList.appendChild(row);
        });
    }

    updateCounts();
    attachCheckboxListeners();
    attachEditListeners();
    attachDeleteListeners();
}

function updateCounts(): void {
    const now: Date = new Date();
    const overdueTasksCount: number = tasks.filter((t: Task) => !t.completed && new Date(t.date) < now).length;
    const ongoingTasksCount: number = tasks.filter((t: Task) => !t.completed && new Date(t.date) >= now).length;
    const completedTasksCount: number = tasks.filter((t: Task) => t.completed).length;

    countAll.textContent = tasks.length.toString();
    countOngoing.textContent = ongoingTasksCount.toString();
    countCompleted.textContent = completedTasksCount.toString();
    
    countOverdue.textContent = overdueTasksCount.toString();
    if (overdueTasksCount === 0) {
        countOverdue.style.display = 'none';
    } else {
        countOverdue.style.display = 'inline-block';
    }
}

function attachCheckboxListeners(): void {
    const checkboxes: NodeListOf<HTMLInputElement> = document.querySelectorAll('.task-checkbox');
    checkboxes.forEach((checkbox: HTMLInputElement) => {
        checkbox.addEventListener('change', (e: Event) => {
            const target = e.target as HTMLInputElement;
            const taskId: number = parseInt(target.getAttribute('data-id') || '0', 10);
            const task: Task | undefined = tasks.find((t: Task) => t.id === taskId);
            if (task) {
                task.completed = target.checked;
                renderTasks();
            }
        });
    });
}

function attachEditListeners(): void {
    const editButtons: NodeListOf<HTMLButtonElement> = document.querySelectorAll('.edit-btn');
    editButtons.forEach((button: HTMLButtonElement) => {
        button.addEventListener('click', (e: MouseEvent) => {
            const btn = e.currentTarget as HTMLButtonElement;
            const taskId: number = parseInt(btn.getAttribute('data-id') || '0', 10);
            const task: Task | undefined = tasks.find((t: Task) => t.id === taskId);
            if (task) {
                editingTaskId = task.id;
                
                taskNameInput.value = task.name;
                taskDescInput.value = task.description || '';
                
                const taskDate: Date = new Date(task.date);
                taskDateInput.value = !isNaN(taskDate.getTime()) ? taskDate.toISOString().split('T')[0] : '';

                openModal();
            }
        });
    });
}

function attachDeleteListeners(): void {
    const deleteButtons: NodeListOf<HTMLButtonElement> = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach((button: HTMLButtonElement) => {
        button.addEventListener('click', (e: MouseEvent) => {
            const btn = e.currentTarget as HTMLButtonElement;
            const taskId: number = parseInt(btn.getAttribute('data-id') || '0', 10);
            tasks = tasks.filter((t: Task) => t.id !== taskId);
            renderTasks();
        });
    });
}

function openModal(): void {
    const today: string = new Date().toISOString().split('T')[0];
    taskDateInput.min = today;
    modal.style.display = 'flex';
}

function closeModal(): void {
    modal.style.display = 'none';
    editingTaskId = null;
    taskForm.reset();
}

openModalBtn.addEventListener('click', () => {
    editingTaskId = null;
    taskForm.reset();
    openModal();
});

closeModalBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e: MouseEvent) => {
    if (e.target === modal) {
        closeModal();
    }
});

taskForm.addEventListener('submit', (e: SubmitEvent) => {
    e.preventDefault();

    const submitBtn = taskForm.querySelector('button[type="submit"]') as HTMLButtonElement;
    const originalText: string = submitBtn.textContent || '';

    submitBtn.disabled = true;
    submitBtn.style.opacity = "0.7";
    submitBtn.textContent = "Adding Task...";

    setTimeout(() => {
        if (editingTaskId !== null) {
            const task: Task | undefined = tasks.find((t: Task) => t.id === editingTaskId);
            if (task) {
                task.name = taskNameInput.value.trim();
                task.description = taskDescInput.value.trim() ? taskDescInput.value.trim() : undefined;
                task.date = new Date(taskDateInput.value + 'T00:00:00Z');
            }
        } else {
            const newTask: Task = {
                id: Date.now(),
                name: taskNameInput.value.trim(),
                description: taskDescInput.value.trim() ? taskDescInput.value.trim() : undefined,
                date: new Date(taskDateInput.value + 'T00:00:00Z'),
                completed: false
            };
            tasks.push(newTask);
        }

        submitBtn.textContent = "New Task added";
        submitBtn.style.background = "#10B981";

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.style.opacity = "1";
            submitBtn.style.background = "#2766db";
            submitBtn.textContent = originalText;

            renderTasks();
            closeModal();
        }, 800);

    }, 1200);
});

if (searchInput) {
    searchInput.addEventListener('input', () => {
        renderTasks();
    });
}

filterButtons.forEach((btn: HTMLButtonElement) => {
    btn.addEventListener('click', (e: MouseEvent) => {
        filterButtons.forEach((b: HTMLButtonElement) => {
            b.classList.remove('border-blue-600', 'text-blue-600', 'font-medium');
            b.classList.add('border-transparent', 'text-gray-500');
        });

        const clickedBtn = e.currentTarget as HTMLButtonElement;
        clickedBtn.classList.remove('border-transparent', 'text-gray-500');
        clickedBtn.classList.add('border-blue-600', 'text-blue-600', 'font-medium');

        currentFilter = clickedBtn.getAttribute('data-filter') || 'all';
        renderTasks();
    });
});

document.addEventListener('DOMContentLoaded', () => {
    renderTasks();
});