export class UpdataTask{
    constructor(taskRepository) {
        this.taskRepository = taskRepository
    }
    async execute(id, data) {
        return await this.taskRepository.update(id, data)
    }
}