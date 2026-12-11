import { describe, expect, it } from 'vitest'
import * as taskServiceModule from './taskService'
import type { Task } from './taskService'

type InMemoryTaskService = {
  createTask: (title: string) => Task
  listTasks: () => Task[]
  completeTask: (id: string) => Task
  renameTask: (id: string, title: string) => Task
  deleteTask: (id: string) => void
}

type TaskServiceModule = {
  createTaskService: () => InMemoryTaskService
}

const createTaskService = () =>
  (taskServiceModule as unknown as TaskServiceModule).createTaskService()

describe('in-memory task service (subtask-1-2)', () => {
  it('task-1-subtask-1-2-01: creates a stored task with an ID, title, and incomplete default', () => {
    const service = createTaskService()

    const created = service.createTask('Write unit tests')

    expect(created).toMatchObject({ title: 'Write unit tests', completed: false })
    expect(typeof created.id).toBe('string')
    expect(created.id).not.toBe('')
    expect(service.listTasks()).toEqual([created])
  })

  it('task-1-subtask-1-2-02: lists service-owned tasks in creation order', () => {
    const service = createTaskService()

    const first = service.createTask('Plan release')
    const second = service.createTask('Review pull request')
    const third = service.createTask('Publish notes')

    expect(service.listTasks()).toEqual([first, second, third])
  })

  it('task-1-subtask-1-2-03: completes only the identified task and fails for unknown IDs', () => {
    const service = createTaskService()
    const target = service.createTask('Complete me')
    const other = service.createTask('Leave me open')

    service.completeTask(target.id)

    expect(service.listTasks()).toEqual([
      { ...target, completed: true },
      other,
    ])
    expect(() => service.completeTask('unknown-task-id')).toThrow()
  })

  it('task-1-subtask-1-2-04: renames only the identified task, retaining completion, and fails for unknown IDs', () => {
    const service = createTaskService()
    const target = service.createTask('Original title')
    const other = service.createTask('Other title')
    service.completeTask(target.id)

    service.renameTask(target.id, 'Renamed title')

    expect(service.listTasks()).toEqual([
      { ...target, title: 'Renamed title', completed: true },
      other,
    ])
    expect(() => service.renameTask('unknown-task-id', 'New title')).toThrow()
  })

  it('task-1-subtask-1-2-05: deletes only the identified task and fails for unknown IDs', () => {
    const service = createTaskService()
    const retained = service.createTask('Keep this task')
    const removed = service.createTask('Remove this task')

    service.deleteTask(removed.id)

    expect(service.listTasks()).toEqual([retained])
    expect(() => service.deleteTask('unknown-task-id')).toThrow()
  })

  it('task-1-subtask-1-2-06: rejects blank titles without creating or overwriting tasks', () => {
    const service = createTaskService()
    const original = service.createTask('Existing title')

    expect(() => service.createTask('')).toThrow()
    expect(() => service.createTask('   \t\n')).toThrow()
    expect(() => service.renameTask(original.id, '')).toThrow()
    expect(() => service.renameTask(original.id, '  \t')).toThrow()
    expect(service.listTasks()).toEqual([original])
  })
})
