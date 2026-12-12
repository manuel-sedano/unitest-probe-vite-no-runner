import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Task } from './taskService'

type TaskCollection = {
  createTask(title: string): Task
  listTasks(): Task[]
}

let taskService: TaskCollection

beforeEach(async () => {
  vi.resetModules()
  taskService = (await import('./taskService')) as unknown as TaskCollection
})

describe('taskService query list (subtask-3-2)', () => {
  it('subtask-3-2-01: returns an empty list before tasks are added', () => {
    // GENERATED_TEST_CASE: subtask-3-2-01 | Querying a newly constructed task collection returns an empty list with size 0
    const tasks = taskService.listTasks()

    expect(tasks).toEqual([])
    expect(tasks).toHaveLength(0)
  })

  it('subtask-3-2-02: retains all added tasks in insertion order', () => {
    // GENERATED_TEST_CASE: subtask-3-2-02 | Adding N tasks produces a list of N tasks in insertion order with matching titles and ids
    const addedTasks = [
      taskService.createTask('Plan sprint'),
      taskService.createTask('Implement query'),
      taskService.createTask('Review pull request'),
    ]

    const listedTasks = taskService.listTasks()

    expect(listedTasks).toHaveLength(addedTasks.length)
    expect(listedTasks.map(({ id, title }) => ({ id, title }))).toEqual(
      addedTasks.map(({ id, title }) => ({ id, title })),
    )
  })

  it('subtask-3-2-03: repeated queries preserve task count and insertion order', () => {
    // GENERATED_TEST_CASE: subtask-3-2-03 | Repeated queries expose the same N tasks in the same insertion order without changing the collection
    const addedTasks = [
      taskService.createTask('Capture requirements'),
      taskService.createTask('Build feature'),
      taskService.createTask('Deploy release'),
    ]

    const firstQuery = taskService.listTasks()
    const secondQuery = taskService.listTasks()

    expect(firstQuery).toEqual(addedTasks)
    expect(secondQuery).toEqual(addedTasks)
    expect(taskService.listTasks()).toHaveLength(addedTasks.length)
  })
})
