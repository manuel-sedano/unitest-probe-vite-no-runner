export type Task = { id: string; title: string; completed: boolean }

const tasks: Task[] = []

export function createTask(title: string): Task {
  const task = { id: crypto.randomUUID(), title, completed: false }
  tasks.push(task)
  return task
}

export function listTasks(): Task[] {
  return [...tasks]
}

/**
 * Removes the task identified by `id`.
 *
 * Throws when no task has that id, leaving the collection unchanged.
 */
export function deleteTask(id: string): boolean {
  const taskIndex = tasks.findIndex((task) => task.id === id)
  if (taskIndex === -1) {
    throw new Error(`Task not found: ${id}`)
  }

  tasks.splice(taskIndex, 1)
  return true
}
