export type Task = { id: string; title: string; completed: boolean }

const tasks: Task[] = []

export function createTask(title: string): Task {
  const task = { id: crypto.randomUUID(), title, completed: false }
  tasks.push(task)
  return { ...task }
}

/** Returns a snapshot of the tasks currently stored by the service. */
export function listTasks(): Task[] {
  return tasks.map((task) => ({ ...task }))
}
