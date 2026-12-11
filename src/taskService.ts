export type Task = { id: string; title: string; completed: boolean }

/** Creates a task with the standard initial completion state. */
export function createTask(title: string): Task {
  assertTitle(title)
  return { id: crypto.randomUUID(), title, completed: false }
}

export type TaskService = {
  addTask(title: string): Task
  listTasks(): Task[]
  completeTask(id: string): Task
  renameTask(id: string, title: string): Task
  deleteTask(id: string): void
}

/**
 * Creates an independent, in-memory collection of tasks.
 * Each call owns its own collection, so callers can use separate services
 * without sharing task state.
 */
export function createTaskService(): TaskService {
  let tasks: Task[] = []

  const findTaskIndex = (id: string): number => {
    const index = tasks.findIndex((task) => task.id === id)
    if (index === -1) {
      throw new Error(`Task not found: ${id}`)
    }
    return index
  }

  return {
    addTask(title: string): Task {
      const task = createTask(title)
      tasks = [...tasks, task]
      return { ...task }
    },

    listTasks(): Task[] {
      return tasks.map((task) => ({ ...task }))
    },

    completeTask(id: string): Task {
      const index = findTaskIndex(id)
      const completedTask = { ...tasks[index], completed: true }
      tasks = tasks.map((task, taskIndex) => taskIndex === index ? completedTask : task)
      return { ...completedTask }
    },

    renameTask(id: string, title: string): Task {
      assertTitle(title)
      const index = findTaskIndex(id)
      const renamedTask = { ...tasks[index], title }
      tasks = tasks.map((task, taskIndex) => taskIndex === index ? renamedTask : task)
      return { ...renamedTask }
    },

    deleteTask(id: string): void {
      const index = findTaskIndex(id)
      tasks = tasks.filter((_, taskIndex) => taskIndex !== index)
    },
  }
}

function assertTitle(title: string): void {
  if (title.trim().length === 0) {
    throw new Error('Task title must not be blank')
  }
}
