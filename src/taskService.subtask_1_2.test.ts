import { describe, expect, it } from 'vitest'
import * as taskServiceModule from './taskService'

type Task = {
  id: string
  title: string
  completed: boolean
}

type InMemoryTaskService = {
  createTask(title: string): Task
  listTasks(): Task[]
  renameTask(id: string, title: string): Task
  completeTask(id: string): Task
  deleteTask(id: string): void
}

function createService(): InMemoryTaskService {
  const factory = (
    taskServiceModule as typeof taskServiceModule & {
      createTaskService?: () => InMemoryTaskService
    }
  ).createTaskService

  if (!factory) {
    throw new Error('taskService must expose createTaskService()')
  }

  return factory()
}

describe('In-memory task service (subtask-1-2)', () => {
  it('task-1-subtask-1-2-01: creates valid task records with independent IDs', () => {
    // GENERATED_TEST_CASE: task-1-subtask-1-2-01 | Create valid tasks through the exposed in-memory service
    const service = createService()

    const firstTask = service.createTask('Buy milk')
    const secondTask = service.createTask('Walk the dog')

    expect(firstTask).toMatchObject({ title: 'Buy milk', completed: false })
    expect(firstTask.id).toEqual(expect.any(String))
    expect(firstTask.id.length).toBeGreaterThan(0)
    expect(secondTask).toMatchObject({ title: 'Walk the dog', completed: false })
    expect(secondTask.id).toEqual(expect.any(String))
    expect(secondTask.id.length).toBeGreaterThan(0)
    expect(secondTask.id).not.toBe(firstTask.id)
  })

  it('task-1-subtask-1-2-02: lists records created by the same service in collection order', () => {
    // GENERATED_TEST_CASE: task-1-subtask-1-2-02 | List tasks owned by one service instance
    const service = createService()
    const firstTask = service.createTask('Buy milk')
    const secondTask = service.createTask('Walk the dog')

    expect(service.listTasks()).toEqual([firstTask, secondTask])
  })

  it('task-1-subtask-1-2-03: renames and completes only the selected existing task', () => {
    // GENERATED_TEST_CASE: task-1-subtask-1-2-03 | Rename and complete an existing task by ID
    const service = createService()
    const selectedTask = service.createTask('Buy milk')
    const untouchedTask = service.createTask('Walk the dog')

    service.renameTask(selectedTask.id, 'Buy oat milk')
    service.completeTask(selectedTask.id)

    expect(service.listTasks()).toEqual([
      { id: selectedTask.id, title: 'Buy oat milk', completed: true },
      untouchedTask,
    ])
  })

  it('task-1-subtask-1-2-04: deletes only the selected existing task', () => {
    // GENERATED_TEST_CASE: task-1-subtask-1-2-04 | Delete an existing task by ID
    const service = createService()
    const firstTask = service.createTask('Buy milk')
    const selectedTask = service.createTask('Walk the dog')
    const lastTask = service.createTask('Pay bills')

    service.deleteTask(selectedTask.id)

    expect(service.listTasks()).toEqual([firstTask, lastTask])
  })

  it('task-1-subtask-1-2-05: explicitly fails each mutation for an unknown task ID', () => {
    // GENERATED_TEST_CASE: task-1-subtask-1-2-05 | Attempt mutations for unknown task IDs
    const service = createService()
    const unknownId = 'missing-task-id'

    expect(() => service.renameTask(unknownId, 'Renamed')).toThrow()
    expect(() => service.completeTask(unknownId)).toThrow()
    expect(() => service.deleteTask(unknownId)).toThrow()
  })

  it('task-1-subtask-1-2-06: rejects blank titles without adding or overwriting tasks', () => {
    // GENERATED_TEST_CASE: task-1-subtask-1-2-06 | Reject blank task titles
    const service = createService()
    const existingTask = service.createTask('Keep this title')

    expect(() => service.createTask('')).toThrow()
    expect(() => service.createTask('   ')).toThrow()
    expect(() => service.renameTask(existingTask.id, '')).toThrow()
    expect(() => service.renameTask(existingTask.id, '   ')).toThrow()
    expect(service.listTasks()).toEqual([existingTask])
  })
})
