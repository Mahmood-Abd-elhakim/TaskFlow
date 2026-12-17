import { getStats } from "../sherd/helpers.js";

import { renderWeekly } from "./charts/lineChart.js";

export class TaskView{
    constructor(translations){
        this.translations = translations;

        this.taskDialog = document.querySelector('.task-form')
        this.taskForm = document.querySelector('#task-form')
        this.taskTitle = document.querySelector('#taskTitle')
        this.taskDescription = document.querySelector('#taskDescription')
        this.taskList = document.querySelector('#tasksList')
        this.taskDueDate = document.querySelector('#due_data')

        this.editTaskDialog = document.querySelector("#editTaskDialog")
        this.editTaskForm = document.querySelector("#editTaskForm")
        this.editTaskTitle = document.querySelector("#editTaskTitle")
        this.editTaskDescription = document.querySelector('#editTaskDescription')
        this.editDueDate = document.querySelector('#editDueData')
        this.cancelEdit = document.querySelector('#cancleEdit')
        this.closeEditTask = document.querySelector('#editTaskForm .header span')

        this.totalTasks = document.querySelector("#total_tasks b")
        this.completedTasks = document.querySelector("#completed_tasks b")
        this.CompletionRate  = document.querySelector("#completed_tasks #rate")
        this.pendingTasks = document.querySelector("#pending_tasks b")
        this.dueTasks = document.querySelector("#due_tasks b")
        this.overdueTasks = document.querySelector("#overdue_tasks b")

        this.cards = document.querySelectorAll('.card')

        this.donutPercent = document.querySelector('#donutPercent')
        this.legendDone = document.querySelector('#legendDone')
        this.legendPending = document.querySelector('#legendPending')

        this.myTasks = document.querySelector('.tasks-section')

        this.search = document.querySelector('.search input')

        this.rangeSelect = document.querySelector('#rangeSelect')
    }
    renderTasks(tasks, language) {
        

        this.taskList.innerHTML="";

        const t = this.translations[language]

        tasks.forEach(task => {

            const taskElement = document.createElement("div");
            taskElement.classList.add("task-item");

            const headerElement = document.createElement("div");
            headerElement.classList.add("header-task-item");

            const textElement = document.createElement("div");
            headerElement.classList.add("header-task-item");

            const titleElement = document.createElement("h3");
            titleElement.textContent = task.title;

            const descriptionElement = document.createElement("p");
            descriptionElement.textContent = task.description;

            const statsElement = document.createElement("div");
            statsElement.classList.add("task-stats")

            const dueDateElement = document.createElement("b")
            dueDateElement.textContent = task.dueDate ? `${t.due_label} ${task.dueDate}` : t.no_due_date;
            
            const statusElement = document.createElement("span")
            statusElement.textContent = task.completed ? t.status_completed : t.status_pending;

            statusElement.classList.add(
                task.completed? "completed" : "pending"
            );

            const buttonsDiv = document.createElement("div");
            buttonsDiv.classList.add("task-btns");

            const toggleButton = document.createElement("input");
            toggleButton.type = "checkbox";

            toggleButton.checked = task.completed;

            toggleButton.addEventListener("change", () => {
                this.onToggleTask(task.id, toggleButton.checked);
            });

            const deleteButton = document.createElement("button");
            deleteButton.classList.add('delete-task')
            deleteButton.innerHTML = `<i class="fa-regular fa-trash-can"></i>`

            deleteButton.addEventListener("click", () => {
                this.onDeleteTask(task.id)
            })

            const editButton = document.createElement("button");
            editButton.innerHTML = `<i class="fa-solid fa-pen"></i>`

            editButton.addEventListener("click", () => {
                this.onEditTask(task);
            });

            textElement.append(titleElement, descriptionElement)
            statsElement.append(dueDateElement, statusElement)
            headerElement.append(textElement, statsElement)
            buttonsDiv.append(editButton, deleteButton);    
            taskElement.append(toggleButton,headerElement, buttonsDiv);
            this.taskList.appendChild(taskElement);
        });
    }
    bindAddTask(handler) {
        this.taskForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const title = this.taskTitle.value.trim();
            const description = this.taskDescription.value.trim();
            const dueDate = this.taskDueDate.value;
            await handler({
                title,
                description,
                dueDate
            });
            await this.taskDialog.close();
        });
    }
    bindToggleTask(handler) {
        this.onToggleTask = handler;
    }
    bindDeleteTask(handler) {
        this.onDeleteTask = handler;
    }
    bindEditTask(handler) {
        this.onEditTask = handler;
    }
    bindCardFilter(handler){
        this.cards.forEach(card => {
            card.addEventListener('click', () => {
                this.cards.forEach(item => {
                    item.classList.remove('active')
                })
                card.classList.add('active')
                const id = card.id;
                handler(id)
                
                this.myTasks.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                })
            })
        })
    }
    bindSearchTasks(handler){
        this.search.addEventListener('input', () => {
            handler(this.search.value)
        })
    }
    bindCancelEdit() {
        this.editTaskDialog.addEventListener("click", function(event) {
            if(event.target === editTaskDialog){
                editTaskDialog.close();
            }
        });
        this.cancelEdit.addEventListener("click", () => {
            this.editTaskDialog.close();
        });
        this.closeEditTask.addEventListener("click", () => {
            this.editTaskDialog.close();
        });
    }
    bindSubmitEdit(handler){
        this.editTaskForm.addEventListener("submit", (event) => {
            event.preventDefault()
            
            const id = this.editTaskForm.dataset.taskId;

            const title = this.editTaskTitle.value.trim();
            const dueDate = this.editDueDate.value
            const description = this.editTaskDescription.value.trim()

            handler(id,{
                title,
                dueDate,
                description
            })
        })
    }
    bindRangeChange(handler){
    this.rangeSelect.addEventListener('change', () => {
        handler(this.rangeSelect.value)
    })
    }
    showEditForm(task) {
        this.editTaskDialog.showModal();
        this.editTaskTitle.value = task.title;
        this.editTaskDescription.value = task.description;
        this.editDueDate.value = task.dueDate || "";
        this.editTaskForm.dataset.taskId = task.id;
    }
    renderStats(stats) {

        this.totalTasks.textContent = stats.total;
        this.completedTasks.textContent = stats.completed;
        this.pendingTasks.textContent = stats.pending;
        this.dueTasks.textContent = stats.due;
        this.overdueTasks.textContent = stats.overdue;
        this.CompletionRate.textContent = `${stats.rate}%`;

        this.donutPercent.textContent = `${stats.rate}%`;
        this.legendDone.textContent = `${stats.completed}`;
        this.legendPending.textContent = `${stats.total - stats.completed}`;

    }
    renderWeeklyStats({ dates, values }) {
        renderWeekly(dates, values);
    }
    resetForm() {
        this.taskForm.reset()
    }
}

