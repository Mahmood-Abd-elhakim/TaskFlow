export class FilterTasks{
    execute(tasks, filterType){
        const today = new Date().toLocaleDateString("en-CA");

        if(filterType === "total_tasks" ){
            tasks = tasks.filter(task => 
                task
            )
        }
        if(filterType === "completed_tasks" ){
            tasks = tasks.filter(task => 
                task.completed
            )
        }
        if(filterType === "pending_tasks" ){
            tasks = tasks.filter(task => 
                !task.completed && (task.dueDate > today || 
            !task.completed && task.dueDate === "")
            )
        }
        if(filterType === "due_tasks" ){
            tasks = tasks.filter(task => 
                !task.completed && task.dueDate === today
            )
        }
        if(filterType === "overdue_tasks" ){
            tasks = tasks.filter(task => 
                !task.completed && task.dueDate < today && task.dueDate !== ""
            )
        }
        return tasks
    }

    
}