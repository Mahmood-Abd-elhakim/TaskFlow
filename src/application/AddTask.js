import { Task } from "../domain/task.js"

export class AddTask{
    constructor(taskRepository) {
        this.taskRepository = taskRepository
    }
    async execute(taskData){
        const task = new Task(taskData);

        await this.taskRepository.add(task)

        return task;
    }
}