import { LocalStorageTaskRepository } from "./infrastructure/localStorageTaskRepository.js";
const taskRepository = new LocalStorageTaskRepository();

import { AddTask } from "./application/AddTask.js";
const addTask = new AddTask(taskRepository);

import { GetTasks } from "./application/GetTasks.js";
const getTasks = new GetTasks(taskRepository);

import { UpdataTask } from "./application/UpdataTask.js";
const updataTask = new UpdataTask(taskRepository);

import { DeleteTask } from "./application/DeleteTask.js";
const deleteTask = new DeleteTask(taskRepository)

import { TaskView } from "./presentation/TaskView.js";
const taskView = new TaskView(translations);

import { FilterTasks } from "./application/FilterTask.js";
const filterTasks = new FilterTasks()

import { SearchTasks } from "./application/SearchTasks.js";
const searchTasks = new SearchTasks()

import { getStats, getWeeklyStats } from "./sherd/helpers.js";

import { renderDonut } from "./presentation/charts/donutChart.js";

import { translations } from "./presentation/language/translations.js";

import { LocalStorageLanguageRepository } from "./infrastructure/localStorageLanguageRepository.js";
import { GetLanguage } from "./application/GetLanguage.js";

const languageRepository = new LocalStorageLanguageRepository();
const getLanguage = new GetLanguage(languageRepository);

taskView.bindAddTask(async (taskData) => {
    await addTask.execute({
        id:crypto.randomUUID(),
        ...taskData
    });

    taskView.resetForm()

    await refresh()
});
taskView.bindToggleTask(async (id, completed) => {

    await updataTask.execute(id, {
        completed: completed
    });
    
    await refresh()
});
taskView.bindDeleteTask(async (id) => {
    await deleteTask.execute(id);

    await refresh()

});
taskView.bindEditTask( (task) => {
    taskView.showEditForm(task);
});
taskView.bindCancelEdit();
taskView.bindSubmitEdit(async (id, data) => {
    await updataTask.execute(id, data);

    taskView.editTaskDialog.close();

    await refresh()
});

let currentFilter = "total_tasks";
let currentSearch = "";
let currentRange = "week";

taskView.bindCardFilter(async (id) => {
    currentFilter = id
    await refresh()
});
taskView.bindSearchTasks(async (value) => {
    currentSearch = value
    await refresh()
});
taskView.bindRangeChange(async (value) => {
    currentRange = value
    await refresh()
});

async function refresh() {
    const tasks = await getTasks.execute();  
    const stats = getStats(tasks);
    const filteredTasks = filterTasks.execute(tasks, currentFilter)
    const searchedTasks = searchTasks.execute(filteredTasks, currentSearch)
    const language = getLanguage.execute();
    const weeklyStats = getWeeklyStats(tasks, currentRange, language);

    taskView.renderTasks(searchedTasks, language);
    taskView.renderStats(stats);
    taskView.renderWeeklyStats(weeklyStats);
    renderDonut (stats.completed, (stats.total - stats.completed ))


}
refresh()