export type Task = { id: string; title: string; completed: boolean }

const tasks: Task[] = []

function validateTitle(title: string): void {
  if (!title.trim()) {
    throw new Error('Task title must not be blank')
  }
}

function findTask(id: string): Task {
  const task = tasks.find((candidate) => candidate.id === id)
  if (!task) {
    throw new Error(`Unknown task id: ${id}`)
  }
  return task
}

export function createTask(title: string): Task {
  validateTitle(title)
  const task = { id: crypto.randomUUID(), title, completed: false }
  tasks.push(task)
  return task
}

export function listTasks(): Task[] {
  return [...tasks]
}

export function completeTask(id: string): Task {
  const task = findTask(id)
  task.completed = true
  return task
}

export function renameTask(id: string, title: string): Task {
  validateTitle(title)
  const task = findTask(id)
  task.title = title
  return task
}

export function deleteTask(id: string): void {
  const task = findTask(id)
  tasks.splice(tasks.indexOf(task), 1)
}
