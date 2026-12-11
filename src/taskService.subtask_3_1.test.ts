import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Task } from './taskService'

type TaskServiceWithList = typeof import('./taskService') & {
  listTasks: () => Task[]
}

async function loadFreshTaskService(): Promise<TaskServiceWithList> {
  return (await import('./taskService')) as TaskServiceWithList
}

describe('taskService list (subtask-3-1)', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  it('GENERATED_TEST_CASE: subtask-3-1-01 | lists an empty newly initialized task collection', async () => {
    const { listTasks } = await loadFreshTaskService()

    const tasks = listTasks()

    expect(tasks).toEqual([])
    expect(tasks).not.toBeNull()
    expect(tasks).not.toBeUndefined()
  })

  it('GENERATED_TEST_CASE: subtask-3-1-02 | lists every stored task in insertion order', async () => {
    const { createTask, listTasks } = await loadFreshTaskService()
    const first = createTask('Buy groceries')
    const second = createTask('Write report')
    const third = createTask('Call dentist')

    expect(listTasks()).toEqual([
      { id: first.id, title: 'Buy groceries', completed: false },
      { id: second.id, title: 'Write report', completed: false },
      { id: third.id, title: 'Call dentist', completed: false },
    ])
  })

  it('GENERATED_TEST_CASE: subtask-3-1-03 | returns an array snapshot rather than its internal collection', async () => {
    const { createTask, listTasks } = await loadFreshTaskService()
    const first = createTask('First task')
    const second = createTask('Second task')
    const listedTasks = listTasks()

    listedTasks.reverse()
    listedTasks.pop()

    expect(listTasks()).toEqual([first, second])
  })

  it('GENERATED_TEST_CASE: subtask-3-1-04 | returns task record copies that cannot mutate persisted state', async () => {
    const { createTask, listTasks } = await loadFreshTaskService()
    const created = createTask('Original title')
    const listedTask = listTasks()[0]

    listedTask.title = 'Changed outside the service'
    listedTask.completed = true

    expect(listTasks()).toEqual([
      { id: created.id, title: 'Original title', completed: false },
    ])
  })
})
