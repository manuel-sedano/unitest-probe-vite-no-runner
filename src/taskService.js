export function createTask(title) {
    if (title.trim() === '') {
        throw new Error('Task title cannot be blank');
    }
    return { id: crypto.randomUUID(), title, completed: false };
}
