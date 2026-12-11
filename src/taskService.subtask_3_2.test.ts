import { describe, expect, it, vi } from 'vitest'
import type { Task } from './taskService'

type TaskListService = {
  createTask: (title: string) => Task
  listTasks: () => Task[]
}

async function createFreshTaskListService(): Promise<TaskListService> {
  vi.resetModules()
  return (await import('./taskService')) as TaskListService
}

describe('taskService list (subtask-3-2)', () => {
  it('subtask-3-2-01 returns an empty list before tasks are added', async () => {
    // GENERATED_TEST_CASE: subtask-3-2-01 | Querying a new task service before adding tasks returns an empty list with length zero.
    const service = await createFreshTaskListService()

    const tasks = service.listTasks()

    expect(tasks).toEqual([])
    expect(tasks).toHaveLength(0)
  })

  it('subtask-3-2-02 lists exactly every task after N adds', async () => {
    // GENERATED_TEST_CASE: subtask-3-2-02 | Adding N distinguishable tasks produces a list of length N that contains every added task.
    const service = await createFreshTaskListService()
    const addedTasks = [
      service.createTask('Plan sprint'),
      service.createTask('Review pull request'),
      service.createTask('Deploy release'),
    ]

    const tasks = service.listTasks()

    expect(tasks).toHaveLength(addedTasks.length)
    expect(tasks).toEqual(expect.arrayContaining(addedTasks))
  })

  it('subtask-3-2-03 preserves task insertion order when listing', async () => {
    // GENERATED_TEST_CASE: subtask-3-2-03 | Listing tasks retains the known creation sequence, verified without UUID literals.
    const service = await createFreshTaskListService()
    const first = service.createTask('First task')
    const second = service.createTask('Second task')
    const third = service.createTask('Third task')

    const tasks = service.listTasks()

    expect(tasks.map((task) => task.title)).toEqual([
      'First task',
      'Second task',
      'Third task',
    ])
    expect(tasks.map((task) => task.id)).toEqual([first.id, second.id, third.id])
  })
})
