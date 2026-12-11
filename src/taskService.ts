export type Task = { id: string; title: string; completed: boolean }
export function createTask(title: string): Task {
  if (title.trim() === '') {
    throw new Error('Task title cannot be blank')
  }

  return { id: crypto.randomUUID(), title, completed: false }
}
