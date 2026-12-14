export class SearchTasks{
    execute(tasks, value){
        const searchValue = value.trim().toLowerCase()
        const taskSearchValue = tasks.filter(task =>
            task.title.toLowerCase().includes(searchValue) || (task.description ?? "").toLowerCase().includes(searchValue)
        
        )
        return taskSearchValue
    }

}