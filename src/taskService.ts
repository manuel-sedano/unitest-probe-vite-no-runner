export type Task = { id: string; title: string; completed: boolean }

function validateTitle(title: string): void {
  if (title.trim().length === 0) {
    throw new Error('Task title must not be blank')
  }
}

export function createTask(title: string): Task {
  validateTitle(title)
  return { id: crypto.randomUUID(), title, completed: false }
}

export type InMemoryTaskService = {
  createTask: (title: string) => Task
  listTasks: () => Task[]
  completeTask: (id: string) => Task
  renameTask: (id: string, title: string) => Task
  deleteTask: (id: string) => void
}

/** Creates an independent, in-memory collection of tasks. */
export function createTaskService(): InMemoryTaskService {
  const tasks: Task[] = []

  function findTask(id: string): Task {
    const task = tasks.find((candidate) => candidate.id === id)
    if (!task) {
      throw new Error(`Unknown task id: ${id}`)
    }
    return task
  }

  return {
    createTask(title: string): Task {
      const task = createTask(title)
      tasks.push(task)
      return task
    },
    listTasks(): Task[] {
      return [...tasks]
    },
    completeTask(id: string): Task {
      const task = findTask(id)
      task.completed = true
      return task
    },
    renameTask(id: string, title: string): Task {
      validateTitle(title)
      const task = findTask(id)
      task.title = title
      return task
    },
    deleteTask(id: string): void {
      const task = findTask(id)
      tasks.splice(tasks.indexOf(task), 1)
    },
  }
}
