export type Task = { id: string; title: string; completed: boolean }

/** Creates a standalone task record. */
export function createTask(title: string): Task {
  validateTitle(title)
  return { id: crypto.randomUUID(), title, completed: false }
}

export type TaskService = {
  createTask(title: string): Task
  listTasks(): Task[]
  renameTask(id: string, title: string): Task
  completeTask(id: string): Task
  deleteTask(id: string): void
}

/**
 * Creates an isolated, in-memory collection of tasks.
 * Each call owns its own collection.
 */
export function createTaskService(): TaskService {
  const tasks: Task[] = []

  const taskForId = (id: string): Task => {
    const task = tasks.find((candidate) => candidate.id === id)
    if (!task) {
      throw new Error(`Task not found: ${id}`)
    }
    return task
  }

  return {
    createTask(title: string): Task {
      const task = createTask(title)
      tasks.push(task)
      return { ...task }
    },

    listTasks(): Task[] {
      return tasks.map((task) => ({ ...task }))
    },

    renameTask(id: string, title: string): Task {
      validateTitle(title)
      const task = taskForId(id)
      task.title = title
      return { ...task }
    },

    completeTask(id: string): Task {
      const task = taskForId(id)
      task.completed = true
      return { ...task }
    },

    deleteTask(id: string): void {
      const task = taskForId(id)
      tasks.splice(tasks.indexOf(task), 1)
    },
  }
}

function validateTitle(title: string): void {
  if (title.trim().length === 0) {
    throw new Error('Task title must not be blank')
  }
}
