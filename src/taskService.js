const tasks = [];
function validateTitle(title) {
    if (!title.trim()) {
        throw new Error('Task title must not be blank');
    }
}
function findTask(id) {
    const task = tasks.find((candidate) => candidate.id === id);
    if (!task) {
        throw new Error(`Unknown task id: ${id}`);
    }
    return task;
}
export function createTask(title) {
    validateTitle(title);
    const task = { id: crypto.randomUUID(), title, completed: false };
    tasks.push(task);
    return task;
}
export function listTasks() {
    return [...tasks];
}
export function completeTask(id) {
    const task = findTask(id);
    task.completed = true;
    return task;
}
export function renameTask(id, title) {
    validateTitle(title);
    const task = findTask(id);
    task.title = title;
    return task;
}
export function deleteTask(id) {
    const task = findTask(id);
    tasks.splice(tasks.indexOf(task), 1);
}
