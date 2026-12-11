export function getStats(tasks) {
    const today = new Date().toLocaleDateString("en-CA");

    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;

    const pending = tasks.filter(t =>
        !t.completed && (t.dueDate > today || t.dueDate === "")
    ).length;

    const due = tasks.filter(t =>
        !t.completed && t.dueDate === today
    ).length;

    const overdue = tasks.filter(t =>
        !t.completed && t.dueDate < today && t.dueDate !== ""
    ).length;

    const rate = total === 0 ? 0 : Math.round((completed / total) * 100);

    return { total, completed, pending, due, overdue, rate };
}

export function getWeeklyStats(tasks){
    let dates =[];
    let values = [];

    for (let i = 6; i >= 0; i--){
        const data = new Date();
        data.setDate(data.getDate()-i);
        const StringData = data.toLocaleDateString('en-CA');
        const dayName = data.toLocaleDateString('en-US', {
            weekday: 'short'
        });
        dates.push(dayName)

        const dayTasks = tasks.filter(task =>
            task.createdAt === StringData
        ).length
        values.push(dayTasks)
    }
    return { dates, values }
}

