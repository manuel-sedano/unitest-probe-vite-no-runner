const tasks = [];
export function createTask(title) {
    const task = { id: crypto.randomUUID(), title, completed: false };
    tasks.push(task);
    return task;
}
export function listTasks() {
    return [...tasks];
}
export function completeTask(id) {
    const task = tasks.find((task) => task.id === id);
    if (!task) {
        throw new Error(`Task not found: ${id}`);
    }
    task.completed = true;
}
export function deleteTask(id) {
    const taskIndex = tasks.findIndex((task) => task.id === id);
    if (taskIndex === -1) {
        throw new Error(`Task not found: ${id}`);
    }
    tasks.splice(taskIndex, 1);
}
