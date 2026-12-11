import { describe, expect, it, vi } from 'vitest'
import type { Task } from './taskService'

type TaskStoreService = {
  createTask: (title: string) => Task
  listTasks: () => Task[]
}

async function createFreshTaskStore(): Promise<TaskStoreService> {
  vi.resetModules()
  return (await import('./taskService')) as unknown as TaskStoreService
}

describe('taskService list (subtask-3-1)', () => {
  it('subtask-3-1-list-empty returns an empty array for a new store', async () => {
    // GENERATED_TEST_CASE: subtask-3-1-list-empty | A newly initialized store lists as an empty array.
    const service = await createFreshTaskStore()

    const tasks = service.listTasks()

    expect(Array.isArray(tasks)).toBe(true)
    expect(tasks).toEqual([])
  })

  it('subtask-3-1-list-stored-tasks returns created tasks in insertion order', async () => {
    // GENERATED_TEST_CASE: subtask-3-1-list-stored-tasks | Created tasks are listed with their original data in insertion order.
    const service = await createFreshTaskStore()
    const first = service.createTask('Buy groceries')
    const second = service.createTask('Write unit tests')

    const tasks = service.listTasks()

    expect(tasks).toEqual([first, second])
    expect(tasks.map((task) => task.id)).toEqual([first.id, second.id])
    expect(tasks.map((task) => task.title)).toEqual(['Buy groceries', 'Write unit tests'])
    expect(tasks.map((task) => task.completed)).toEqual([false, false])
  })

  it('subtask-3-1-list-snapshot-array does not allow list-array mutations to change stored membership', async () => {
    // GENERATED_TEST_CASE: subtask-3-1-list-snapshot-array | Mutating a returned array cannot change stored task membership.
    const service = await createFreshTaskStore()
    const storedTask = service.createTask('Keep me')
    const snapshot = service.listTasks()

    snapshot.pop()
    snapshot.push({ id: 'caller-added', title: 'Not stored', completed: false })

    expect(service.listTasks()).toEqual([storedTask])
  })

  it('subtask-3-1-list-snapshot-task-records does not expose mutable stored task records', async () => {
    // GENERATED_TEST_CASE: subtask-3-1-list-snapshot-task-records | Mutating a returned task record cannot change stored task data.
    const service = await createFreshTaskStore()
    const storedTask = service.createTask('Original title')
    const snapshot = service.listTasks()

    snapshot[0].title = 'Caller changed title'
    snapshot[0].completed = true

    expect(service.listTasks()).toEqual([storedTask])
    expect(service.listTasks()[0]).toEqual({
      id: storedTask.id,
      title: 'Original title',
      completed: false,
    })
  })
})
