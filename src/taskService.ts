export type Task = { id: string; title: string; completed: boolean }
export function createTask(title: string): Task {
  if (title.trim().length === 0) {
    throw new Error('Task title must not be blank')
  }

  return { id: crypto.randomUUID(), title, completed: false }
}
