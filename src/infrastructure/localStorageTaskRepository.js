import { TaskRepository } from '../domain/taskRepository.js';

export class LocalStorageTaskRepository extends TaskRepository {

    constructor(){
        super();
        this.storageKey = "taskflow_tasks";
    }
    async getAll() {
        const data = localStorage.getItem(this.storageKey);

        return data?JSON.parse(data):[];
    }
    async add(task) {
        const tasks = await this.getAll();

        tasks.push(task);

        localStorage.setItem(
            this.storageKey,
            JSON.stringify(tasks)
        )
    }
    async update(id, data) {
        const tasks = await this.getAll();

        const taskIndex = tasks.findIndex(
            task => task.id === id
        );

        if(taskIndex === -1){
            throw new Error("Task not found");            
        }
        tasks[taskIndex] = {
            ...tasks[taskIndex],
            ...data
        };
        localStorage.setItem(
            this.storageKey,
            JSON.stringify(tasks)
        );
    }
    async delete(id){
        const tasks = await this.getAll();

        const updatedTasks = tasks.filter(
            task => task.id !== id
        );

        localStorage.setItem(
            this.storageKey,
            JSON.stringify(updatedTasks)
        )
    }
}