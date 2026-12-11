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

export function completeTask(id: string): void {
  const task = tasks.find((task) => task.id === id)
  if (!task) {
    throw new Error(`Task not found: ${id}`)
  }
  task.completed = true
}

export function deleteTask(id: string): void {
  const taskIndex = tasks.findIndex((task) => task.id === id)
  if (taskIndex === -1) {
    throw new Error(`Task not found: ${id}`)
  }
  tasks.splice(taskIndex, 1)
}
