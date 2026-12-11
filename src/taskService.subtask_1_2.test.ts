import { describe, expect, it } from 'vitest'
import type { Task } from './taskService'
import * as taskServiceModule from './taskService'

type InMemoryTaskService = {
  createTask: (title: string) => Task
  listTasks: () => Task[]
  completeTask: (id: string) => Task
  renameTask: (id: string, title: string) => Task
  deleteTask: (id: string) => void
}

type TaskServiceModule = {
  createTaskService?: () => InMemoryTaskService
}

function createService(): InMemoryTaskService {
  const createTaskService = (taskServiceModule as TaskServiceModule).createTaskService

  expect(createTaskService).toBeTypeOf('function')
  return createTaskService!()
}

describe('in-memory task service (subtask-1-2)', () => {
  it('task-service-01: creates a default incomplete task that is listed by the service', () => {
    // GENERATED_TEST_CASE: task-service-01 | Create tasks through the exposed in-memory service
    const service = createService()

    const task = service.createTask('Buy groceries')

    expect(task).toMatchObject({ title: 'Buy groceries', completed: false })
    expect(task.id).toEqual(expect.any(String))
    expect(task.id.length).toBeGreaterThan(0)
    expect(service.listTasks()).toEqual([task])
  })

  it('task-service-02: lists only tasks owned by its service instance', () => {
    // GENERATED_TEST_CASE: task-service-02 | List tasks owned by the service
    const service = createService()

    expect(service.listTasks()).toEqual([])

    const first = service.createTask('First task')
    const second = service.createTask('Second task')

    expect(service.listTasks()).toEqual([first, second])
  })

  it('task-service-03: completes, renames, and deletes a task by id', () => {
    // GENERATED_TEST_CASE: task-service-03 | Complete, rename, and delete a task by id
    const service = createService()
    const task = service.createTask('Original title')

    service.completeTask(task.id)
    expect(service.listTasks()).toEqual([{ ...task, completed: true }])

    service.renameTask(task.id, 'Replacement title')
    expect(service.listTasks()).toEqual([
      { ...task, title: 'Replacement title', completed: true },
    ])

    service.deleteTask(task.id)
    expect(service.listTasks()).toEqual([])
  })

  it('task-service-04: explicitly fails unknown mutations without changing known tasks', () => {
    // GENERATED_TEST_CASE: task-service-04 | Mutate an unknown task id
    const service = createService()
    const knownTask = service.createTask('Keep me')
    const unknownId = 'missing-task-id'

    expect(() => service.completeTask(unknownId)).toThrow()
    expect(() => service.renameTask(unknownId, 'Unexpected title')).toThrow()
    expect(() => service.deleteTask(unknownId)).toThrow()
    expect(service.listTasks()).toEqual([knownTask])
  })

  it('task-service-05: rejects empty and whitespace-only titles without changing a task on rejected rename', () => {
    // GENERATED_TEST_CASE: task-service-05 | Reject blank task titles
    const service = createService()
    const task = service.createTask('Unchanged title')

    expect(() => service.createTask('')).toThrow()
    expect(() => service.createTask('   ')).toThrow()
    expect(() => service.renameTask(task.id, '')).toThrow()
    expect(() => service.renameTask(task.id, '   ')).toThrow()
    expect(service.listTasks()).toEqual([task])
  })
})
