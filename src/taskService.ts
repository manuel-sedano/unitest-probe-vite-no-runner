export type Task = { id: string; title: string; completed: boolean }

export type InMemoryTaskService = {
  createTask: (title: string) => Task
  listTasks: () => Task[]
  completeTask: (id: string) => Task
  renameTask: (id: string, title: string) => Task
  deleteTask: (id: string) => void
}

function validateTitle(title: string): void {
  if (title.trim().length === 0) {
    throw new Error('Task title must not be blank')
  }
}

function newTask(title: string): Task {
  validateTitle(title)
  return { id: crypto.randomUUID(), title, completed: false }
}

/** Creates an individual task without adding it to a service collection. */
export function createTask(title: string): Task {
  return newTask(title)
}

/** Creates an isolated in-memory task collection and its mutation API. */
export function createTaskService(): InMemoryTaskService {
  const tasks: Task[] = []

  const findTask = (id: string): Task => {
    const task = tasks.find((candidate) => candidate.id === id)
    if (!task) {
      throw new Error(`Task not found: ${id}`)
    }
    return task
  }

  const copy = (task: Task): Task => ({ ...task })

  return {
    createTask(title) {
      const task = newTask(title)
      tasks.push(task)
      return copy(task)
    },
    listTasks() {
      return tasks.map(copy)
    },
    completeTask(id) {
      const task = findTask(id)
      task.completed = true
      return copy(task)
    },
    renameTask(id, title) {
      validateTitle(title)
      const task = findTask(id)
      task.title = title
      return copy(task)
    },
    deleteTask(id) {
      const task = findTask(id)
      tasks.splice(tasks.indexOf(task), 1)
    },
  }
}
