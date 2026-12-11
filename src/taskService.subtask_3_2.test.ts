import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { Task } from './taskService'

type TaskService = {
  createTask(title: string): Task
  listTasks(): Task[]
}

describe('taskService list (subtask-3-2)', () => {
  let taskService: TaskService

  beforeEach(async () => {
    vi.resetModules()
    taskService = (await import('./taskService')) as unknown as TaskService
  })

  it('subtask-3-2-T1: returns no tasks before any are added', () => {
    // GENERATED_TEST_CASE: subtask-3-2-T1 | New task-list service state queried before any adds returns an empty array without fabricated tasks
    const tasks = taskService.listTasks()

    expect(tasks).toEqual([])
    expect(tasks).toHaveLength(0)
  })

  it('subtask-3-2-T2: returns every added task in insertion order', () => {
    // GENERATED_TEST_CASE: subtask-3-2-T2 | Add N distinct tasks and then query the task list preserves exactly N tasks in first-through-Nth insertion order
    const firstTask = taskService.createTask('Plan trip')
    const secondTask = taskService.createTask('Review pull request')
    const thirdTask = taskService.createTask('Water plants')
    const fourthTask = taskService.createTask('Pay invoice')

    const tasks = taskService.listTasks()

    expect(tasks).toHaveLength(4)
    expect(tasks).toEqual([firstTask, secondTask, thirdTask, fourthTask])
  })

  it('subtask-3-2-T3: repeated queries retain the stored count and insertion order', () => {
    // GENERATED_TEST_CASE: subtask-3-2-T3 | Querying repeatedly after additions does not mutate the stored collection count or insertion order
    const firstTask = taskService.createTask('Draft agenda')
    const secondTask = taskService.createTask('Send agenda')
    const thirdTask = taskService.createTask('Attend meeting')

    const firstQuery = taskService.listTasks()
    const secondQuery = taskService.listTasks()
    const thirdQuery = taskService.listTasks()

    expect(firstQuery).toEqual([firstTask, secondTask, thirdTask])
    expect(secondQuery).toEqual([firstTask, secondTask, thirdTask])
    expect(thirdQuery).toEqual([firstTask, secondTask, thirdTask])
    expect(thirdQuery).toHaveLength(3)
  })
})
