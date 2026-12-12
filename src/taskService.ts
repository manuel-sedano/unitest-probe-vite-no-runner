export type Task = { id: string; title: string; completed: boolean }

const tasks = new Map<string, Task>()

function assertNonBlankTitle(title: string): void {
  if (title.trim().length === 0) {
    throw new Error('Task title must not be blank')
  }
}

export function createTask(title: string): Task {
  assertNonBlankTitle(title)

  const task = { id: crypto.randomUUID(), title, completed: false }
  tasks.set(task.id, task)
  return task
}

export function renameTask(id: string, title: string): Task {
  assertNonBlankTitle(title)

  const task = tasks.get(id)
  if (!task) {
    throw new Error(`Task not found: ${id}`)
  }

  task.title = title
  return task
}
