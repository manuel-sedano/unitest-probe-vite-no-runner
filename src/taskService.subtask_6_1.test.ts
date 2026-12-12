import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Task } from './taskService'

type TaskServiceApi = {
  createTask: (title: string) => Task
  listTasks: () => Task[]
  deleteTask: (id: string) => boolean
}

let service: TaskServiceApi

beforeEach(async () => {
  // Reloading the module gives each case an isolated in-memory collection.
  vi.resetModules()
  service = (await import('./taskService')) as unknown as TaskServiceApi
})

describe('task deletion (subtask-6-1)', () => {
  it('GENERATED_TEST_CASE: subtask-6-1-T1 | deletes an existing task and preserves other tasks', () => {
    const taskToDelete = service.createTask('remove me')
    const taskToKeep = service.createTask('keep me')

    const deleted = service.deleteTask(taskToDelete.id)

    expect(deleted).toBe(true)
    expect(service.listTasks()).toEqual([taskToKeep])
    expect(service.listTasks()).not.toContainEqual(taskToDelete)
  })

  it('GENERATED_TEST_CASE: subtask-6-1-T2 | explicitly rejects an unknown task ID without mutating tasks', () => {
    const existingTask = service.createTask('keep me')

    let failure: unknown
    let result: boolean | undefined
    try {
      result = service.deleteTask('unknown-task-id')
    } catch (error) {
      failure = error
    }

    if (failure !== undefined) {
      expect(failure).toBeInstanceOf(Error)
    } else {
      expect(result).toBe(false)
    }
    expect(service.listTasks()).toEqual([existingTask])
  })

  it('GENERATED_TEST_CASE: subtask-6-1-T3 | removes by ID when tasks share a title', () => {
    const firstTask = service.createTask('same title')
    const secondTask = service.createTask('same title')

    expect(firstTask.id).not.toBe(secondTask.id)
    expect(service.deleteTask(firstTask.id)).toBe(true)
    expect(service.listTasks()).toEqual([secondTask])
  })
})
