const tasks = [];
export function createTask(title) {
    const task = { id: crypto.randomUUID(), title, completed: false };
    tasks.push(task);
    return task;
}
export function listTasks() {
    return tasks.map((task) => ({ ...task }));
}
