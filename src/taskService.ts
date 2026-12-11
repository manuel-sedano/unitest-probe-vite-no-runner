export type Task = { id: string; title: string; completed: boolean }

export function createTask(title: string): Task {
  return { id: crypto.randomUUID(), title, completed: false }
}

/** A synchronous, isolated in-memory collection of personal tasks. */
export class InMemoryTaskService {
  private readonly tasks: Task[] = []

  add(title: string): Task {
    this.assertValidTitle(title)
    const task = createTask(title)
    this.tasks.push(task)
    return task
  }

  list(): Task[] {
    return [...this.tasks]
  }

  complete(id: string): void {
    this.findTask(id).completed = true
  }

  rename(id: string, title: string): void {
    this.assertValidTitle(title)
    this.findTask(id).title = title
  }

  delete(id: string): void {
    const index = this.tasks.findIndex((task) => task.id === id)
    if (index === -1) {
      throw new Error(`Unknown task id: ${id}`)
    }
    this.tasks.splice(index, 1)
  }

  private findTask(id: string): Task {
    const task = this.tasks.find((candidate) => candidate.id === id)
    if (!task) {
      throw new Error(`Unknown task id: ${id}`)
    }
    return task
  }

  private assertValidTitle(title: string): void {
    if (!title.trim()) {
      throw new Error('Task title must not be blank')
    }
  }
}
