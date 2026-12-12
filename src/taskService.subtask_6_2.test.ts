import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Task } from './taskService'

type TaskServiceApi = {
  createTask: (title: string) => Task
  listTasks: () => Task[]
  deleteTask: (id: string) => void
}

let service: TaskServiceApi

beforeEach(async () => {
  // Reloading the module gives each case an isolated in-memory collection.
  vi.resetModules()
  service = (await import('./taskService')) as unknown as TaskServiceApi
})

describe('task deletion (subtask-6-2)', () => {
  it('GENERATED_TEST_CASE: subtask-6-2-1 | deleting an existing task shrinks the list and retains other tasks', () => {
    const taskToDelete = service.createTask('remove me')
    const taskToKeep = service.createTask('keep me')
    const tasksBeforeDeletion = service.listTasks()

    service.deleteTask(taskToDelete.id)

    const tasksAfterDeletion = service.listTasks()
    expect(tasksAfterDeletion).toHaveLength(tasksBeforeDeletion.length - 1)
    expect(tasksAfterDeletion).toEqual([taskToKeep])
  })

  it('GENERATED_TEST_CASE: subtask-6-2-2 | deleting an unknown ID throws without mutating the list', () => {
    const existingTask = service.createTask('keep me')
    const tasksBeforeDeletion = service.listTasks()

    expect(() => service.deleteTask('unknown-task-id')).toThrow()

    expect(service.listTasks()).toEqual(tasksBeforeDeletion)
    expect(service.listTasks()).toEqual([existingTask])
  })
})
