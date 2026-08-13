let tasks = [
    {
        id: 1,
        name: "Team Sync Meeting",
        description: "Weekly synchronization with engineering leads.",
        dueDate: "2026-08-11",
        completed: false
    },
    {
        id: 2,
        name: "Gym Session",
        description: "Cardio and upper body workout.",
        dueDate: "2026-08-11",
        completed: true
    },
    {
        id: 3,
        name: "Database Optimization",
        description: "Run index tuning scripts on the production cluster.",
        dueDate: "2026-08-12",
        completed: false
    },
    {
        id: 4,
        name: "Doctor Appointment",
        description: "Annual medical checkup.",
        dueDate: "2026-08-14",
        completed: false
    },
    {
        id: 5,
        name: "Grocery Shopping",
        description: "Pick up milk, eggs, chicken breast, and vegetables.",
        dueDate: "2026-08-15",
        completed: false
    },
    {
        id: 6,
        name: "Submit Expense Reports",
        description: "Compile and upload all travel receipts from the conference.",
        dueDate: "2026-08-17",
        completed: true
    },
    {
        id: 7,
        name: "Update Documentation",
        description: "Document the new API endpoints added during the sprint.",
        dueDate: "2026-08-18",
        completed: false
    },
    {
        id: 8,
        name: "Car Maintenance",
        description: "Scheduled oil change and tire rotation.",
        dueDate: "2026-08-19",
        completed: false
    },
    {
        id: 9,
        name: "Plan Weekend Getaway",
        description: "Book hotel and review travel itinerary.",
        dueDate: "2026-08-20",
        completed: false
    },
    {
        id: 10,
        name: "Code Review: Pull Request #42",
        description: "Check the authentication middleware logic for edge cases.",
        dueDate: "2026-08-21",
        completed: true
    },
    {
        id: 11,
        name: "Call Parents",
        description: "Catch up and finalize plans for Sunday dinner.",
        dueDate: "2026-08-23",
        completed: false
    },
    {
        id: 12,
        name: "Review Project Proposal",
        description: "Read through the initial draft and provider feedback on the budget section.",
        dueDate: "2026-08-10",
        completed: "true",
    }
];

const ongoingList = document.getElementById('ongoing-task-list');
const overdueList = document.getElementById('overdue-task-list');
const completedList = document.getElementById('completed-task-list');

const ongoingSection = ongoingList.closest('.bg-white.border');
const overdueSection = overdueList.closest('.bg-white.border');
const completedSection = completedList.closest('.bg-white.border');

const countAll = document.getElementById('count-all');
const countOngoing = document.getElementById('count-ongoing');
const countOverdue = document.getElementById('count-overdue');
const countCompleted = document.getElementById('count-completed');
const filterButtons = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';

function renderTasks() {
    ongoingList.innerHTML = '';
    overdueList.innerHTML = '';
    completedList.innerHTML = '';

    const ongoingTasks = tasks.filter(task => !task.completed);
    const overdueTasks = []; // Empty for Phase 1
    const completedTasks = tasks.filter(task => task.completed);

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
        ongoingList.innerHTML = `<div class="px-6 py-6 text-center text-sm text-gray-400">No ongoing tasks.</div>`;
    } else {
        ongoingTasks.forEach(task => {
            const row = document.createElement('div');
            row.className = "grid grid-cols-12 px-6 py-4 items-center hover:bg-gray-50/80 transition-colors";
            row.innerHTML = `
                <div class="col-span-7 flex items-start gap-3">
                    <input type="checkbox" data-id="${task.id}" class="task-checkbox mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer">
                    <div>
                        <p class="text-sm font-medium text-gray-900">${task.name}</p>
                        <p class="text-xs text-gray-500 mt-0.5">${task.description}</p>
                    </div>
                </div>
                <div class="col-span-3 text-sm text-gray-500">${task.dueDate}</div>
                <div class="col-span-2">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">• Ongoing</span>
                </div>
            `;
            ongoingList.appendChild(row);
        });
    }

    if (overdueTasks.length === 0) {
        overdueList.innerHTML = `<div class="px-6 py-6 text-center text-sm text-gray-400">No overdue tasks.</div>`;
    }

    if (completedTasks.length === 0) {
        completedList.innerHTML = `<div class="px-6 py-6 text-center text-sm text-gray-400">No completed tasks.</div>`;
    } else {
        completedTasks.forEach(task => {
            const row = document.createElement('div');
            row.className = "grid grid-cols-12 px-6 py-4 items-center bg-gray-50/30 opacity-75 hover:bg-gray-50/80 transition-colors";
            row.innerHTML = `
                <div class="col-span-7 flex items-start gap-3">
                    <input type="checkbox" data-id="${task.id}" class="task-checkbox mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer" checked>
                    <div>
                        <p class="text-sm font-medium text-gray-400 line-through">${task.name}</p>
                        <p class="text-xs text-gray-400 mt-0.5">${task.description}</p>
                    </div>
                </div>
                <div class="col-span-3 text-sm text-gray-400">${task.dueDate}</div>
                <div class="col-span-2">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">✓ Completed</span>
                </div>
            `;
            completedList.appendChild(row);
        });
    }

    updateCounts();
    attachCheckboxListeners();
}


function updateCounts() {
    countAll.textContent = tasks.length;
    countOngoing.textContent = tasks.filter(t => !t.completed).length;
    countCompleted.textContent = tasks.filter(t => t.completed).length;
    
    const overdueCount = 0;
    countOverdue.textContent = overdueCount;
    if (overdueCount === 0) {
        countOverdue.style.display = 'none';
    } else {
        countOverdue.style.display = 'inline-block';
    }
}


function attachCheckboxListeners() {
    const checkboxes = document.querySelectorAll('.task-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const taskId = parseInt(e.target.getAttribute('data-id'));
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                task.completed = e.target.checked;
                renderTasks();
            }
        });
    });
}


filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterButtons.forEach(b => {
            b.classList.remove('border-blue-600', 'text-blue-600', 'font-medium');
            b.classList.add('border-transparent', 'text-gray-500');
        });

        const clickedBtn = e.currentTarget;
        clickedBtn.classList.remove('border-transparent', 'text-gray-500');
        clickedBtn.classList.add('border-blue-600', 'text-blue-600', 'font-medium');

        currentFilter = clickedBtn.getAttribute('data-filter');
        renderTasks();
    });
});

document.addEventListener('DOMContentLoaded', () => {
    renderTasks();
});