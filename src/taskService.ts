export type Task = { id: string; title: string; completed: boolean }

const tasks: Task[] = []

function validateTitle(title: string): void {
  if (title.trim() === '') {
    throw new Error('Task title must not be blank')
  }
}

function getTask(id: string): Task {
  const task = tasks.find((candidate) => candidate.id === id)
  if (!task) {
    throw new Error(`Unknown task id: ${id}`)
  }
  return task
}

export function createTask(title: string): Task {
  validateTitle(title)
  return { id: crypto.randomUUID(), title, completed: false }
}

export function addTask(title: string): Task {
  const task = createTask(title)
  tasks.push(task)
  return task
}

export function listTasks(): Task[] {
  return [...tasks]
}

export function completeTask(id: string): void {
  getTask(id).completed = true
}

export function renameTask(id: string, title: string): void {
  validateTitle(title)
  getTask(id).title = title
}

export function deleteTask(id: string): void {
  const index = tasks.findIndex((task) => task.id === id)
  if (index === -1) {
    throw new Error(`Unknown task id: ${id}`)
  }
  tasks.splice(index, 1)
}
