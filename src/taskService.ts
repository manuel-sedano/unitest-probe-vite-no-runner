export type Task = { id: string; title: string; completed: boolean }

export function createTask(title: string): Task {
  return { id: crypto.randomUUID(), title, completed: false }
}

/** Toggles the completion state of the task identified by `id`. */
export function toggleTaskById(tasks: Task[], id: string): Task {
  const task = tasks.find((candidate) => candidate.id === id)

  if (!task) {
    throw new Error(`Task with id "${id}" was not found`)
  }

  task.completed = !task.completed
  return task
}
