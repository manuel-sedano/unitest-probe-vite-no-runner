export type Task = { id: string; title: string; completed: boolean }

const tasks: Task[] = []

export function createTask(title: string): Task {
  const task = { id: crypto.randomUUID(), title, completed: false }
  tasks.push(task)
  return task
}

/** Marks the task with the supplied ID as completed. */
export function completeTask(id: string): Task {
  const task = tasks.find((candidate) => candidate.id === id)

  if (!task) {
    throw new Error(`Task not found: ${id}`)
  }

  task.completed = true
  return task
}
