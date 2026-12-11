import { describe, expect, it } from 'vitest'

import * as taskServiceModule from './taskService'
import type { Task } from './taskService'

interface InMemoryTaskServiceApi {
  add(title: string): Task
  list(): Task[]
  complete(id: string): void
  rename(id: string, title: string): void
  delete(id: string): void
}

type InMemoryTaskServiceConstructor = new () => InMemoryTaskServiceApi

function createService(): InMemoryTaskServiceApi {
  const { InMemoryTaskService } = taskServiceModule as unknown as {
    InMemoryTaskService: InMemoryTaskServiceConstructor
  }

  return new InMemoryTaskService()
}

describe('in-memory task service (subtask-1-2)', () => {
  it('creates, stores, and lists a valid task', () => {
    // GENERATED_TEST_CASE: subtask-1-2-01 | Create/add a valid task through the in-memory service
    const service = createService()

    const task = service.add('Buy groceries')

    expect(task).toMatchObject({ title: 'Buy groceries', completed: false })
    expect(task.id).toEqual(expect.any(String))
    expect(task.id).not.toHaveLength(0)
    expect(service.list()).toContainEqual(task)
  })

  it('lists only the tasks owned by the service, including multiple additions', () => {
    // GENERATED_TEST_CASE: subtask-1-2-02 | List tasks owned by a fresh service and after multiple additions
    const service = createService()

    expect(service.list()).toEqual([])

    const firstTask = service.add('Plan trip')
    const secondTask = service.add('Book hotel')

    expect(service.list()).toEqual([firstTask, secondTask])
  })

  it('completes and renames only the task selected by id', () => {
    // GENERATED_TEST_CASE: subtask-1-2-03 | Complete and rename an existing task by id
    const service = createService()
    const selectedTask = service.add('Draft report')
    const unrelatedTask = service.add('Review budget')

    service.complete(selectedTask.id)
    service.rename(selectedTask.id, 'Submit report')

    expect(service.list()).toEqual([
      { ...selectedTask, title: 'Submit report', completed: true },
      unrelatedTask,
    ])
  })

  it('deletes only the task selected by id', () => {
    // GENERATED_TEST_CASE: subtask-1-2-04 | Delete an existing task by id
    const service = createService()
    const taskToDelete = service.add('Discard notes')
    const retainedTask = service.add('Keep meeting notes')

    service.delete(taskToDelete.id)

    expect(service.list()).toEqual([retainedTask])
  })

  it('explicitly fails each operation for an unknown task id without changing tasks', () => {
    // GENERATED_TEST_CASE: subtask-1-2-05 | Operate on an unknown task id
    const service = createService()
    const existingTask = service.add('Keep unchanged')

    expect(() => service.complete('unknown-task-id')).toThrow()
    expect(() => service.rename('unknown-task-id', 'Unexpected rename')).toThrow()
    expect(() => service.delete('unknown-task-id')).toThrow()
    expect(service.list()).toEqual([existingTask])
  })

  it('rejects empty and whitespace-only titles without changing service state', () => {
    // GENERATED_TEST_CASE: subtask-1-2-06 | Reject invalid titles during create and rename
    const service = createService()

    expect(() => service.add('')).toThrow()
    expect(() => service.add('   ')).toThrow()
    expect(service.list()).toEqual([])

    const existingTask = service.add('Valid title')

    expect(() => service.rename(existingTask.id, '')).toThrow()
    expect(() => service.rename(existingTask.id, '   ')).toThrow()
    expect(service.list()).toEqual([existingTask])
  })
})
