export class Task{
    constructor({
        id,
        title, 
        description = "", 
        completed = false,
        dueDate = null
    }){

        if(typeof title !== 'string' || !title.trim()){
            throw new Error("Task title must be a valid string")
        }

        this.id = id;
        this.title = title.trim();
        this.description = description;
        this.completed = completed;
        this.createdAt = new Date().toLocaleDateString("en-CA");
        this.dueDate = dueDate;
       }
}