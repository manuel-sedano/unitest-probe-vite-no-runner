import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { Task } from './taskService'

type TaskService = {
  createTask(title: string): Task
  listTasks(): Task[]
}

describe('taskService list (subtask-3-1)', () => {
  let taskService: TaskService

  beforeEach(async () => {
    vi.resetModules()
    taskService = (await import('./taskService')) as unknown as TaskService
  })

  it('subtask-3-1-01: returns stored tasks in insertion order synchronously', () => {
    // GENERATED_TEST_CASE: subtask-3-1-01 | list returns the current stored tasks in insertion order after tasks are added
    const firstTask = taskService.createTask('Buy groceries')
    const secondTask = taskService.createTask('Book dentist appointment')

    const listedTasks = taskService.listTasks()

    expect(listedTasks).not.toBeInstanceOf(Promise)
    expect(listedTasks).toEqual([firstTask, secondTask])
    expect(listedTasks).toEqual([
      { id: expect.any(String), title: 'Buy groceries', completed: false },
      { id: expect.any(String), title: 'Book dentist appointment', completed: false },
    ])
    expect(listedTasks.every((task) => task.id.length > 0)).toBe(true)
  })

  it('subtask-3-1-02: returns an empty collection before tasks are stored', () => {
    // GENERATED_TEST_CASE: subtask-3-1-02 | list returns an empty collection when no tasks have been stored
    const listedTasks = taskService.listTasks()

    expect(listedTasks).toEqual([])
  })

  it('subtask-3-1-03: returns a collection snapshot that cannot change stored order or count', () => {
    // GENERATED_TEST_CASE: subtask-3-1-03 | list result is a snapshot/copy of the service collection
    const firstTask = taskService.createTask('First')
    const secondTask = taskService.createTask('Second')
    const snapshot = taskService.listTasks()

    snapshot.pop()
    snapshot.push({ id: 'extra-task', title: 'Extra', completed: false })
    snapshot.reverse()

    expect(taskService.listTasks()).toEqual([firstTask, secondTask])
  })
})
