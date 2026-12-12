export type Task = { id: string; title: string; completed: boolean }

export function createTask(title: string): Task {
  return { id: crypto.randomUUID(), title, completed: false }
}

/**
 * Updates a task title in the supplied in-memory task collection.
 *
 * Task identity and completion state are deliberately left unchanged.
 */
export function updateTitle(tasks: Task[], id: string, title: string): Task {
  if (title.trim().length === 0) {
    throw new Error('Task title must not be blank')
  }

  const task = tasks.find((candidate) => candidate.id === id)
  if (!task) {
    throw new Error(`Task not found: ${id}`)
  }

  task.title = title
  return task
}
