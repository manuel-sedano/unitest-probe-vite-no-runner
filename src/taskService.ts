export type Task = { id: string; title: string; completed: boolean }

const tasks: Task[] = []

export function createTask(title: string): Task {
  const task = { id: crypto.randomUUID(), title, completed: false }
  tasks.push(task)
  return task
}

/** Marks the task identified by `id` as completed. */
export function completeTaskById(id: string): Task {
  const task = tasks.find((candidate) => candidate.id === id)

  if (task === undefined) {
    throw new Error(`Task not found: ${id}`)
  }

  task.completed = true
  return task
}
