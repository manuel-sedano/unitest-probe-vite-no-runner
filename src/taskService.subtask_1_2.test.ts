import { describe, expect, it } from 'vitest'

import * as taskServiceModule from './taskService'

type Task = {
  id: string
  title: string
  completed: boolean
}

type TaskService = {
  addTask(title: string): Task
  listTasks(): Task[]
  completeTask(id: string): Task
  renameTask(id: string, title: string): Task
  deleteTask(id: string): void
}

/** The public service factory required by subtask-1-2. */
const createTaskService = (taskServiceModule as unknown as { createTaskService: () => TaskService }).createTaskService

describe('In-memory task service (subtask-1-2)', () => {
  // GENERATED_TEST_CASE: task-1-subtask-1-2-01 | Create/add task with a valid title
  it('task-1-subtask-1-2-01 adds a valid task with its initialized task fields', () => {
    const service = createTaskService()

    const task = service.addTask('Buy groceries')

    expect(task.id).toEqual(expect.any(String))
    expect(task.id.length).toBeGreaterThan(0)
    expect(task).toMatchObject({ title: 'Buy groceries', completed: false })
    expect(service.listTasks()).toEqual([task])
  })

  // GENERATED_TEST_CASE: task-1-subtask-1-2-02 | List tasks from the service-owned in-memory collection
  it('task-1-subtask-1-2-02 lists an initially empty collection and every added task intact', () => {
    const service = createTaskService()

    expect(service.listTasks()).toEqual([])

    const first = service.addTask('Plan trip')
    const second = service.addTask('Pack bags')

    expect(service.listTasks()).toEqual([first, second])
  })

  // GENERATED_TEST_CASE: task-1-subtask-1-2-03 | Complete a task by its id
  it('task-1-subtask-1-2-03 completes only the task selected by id', () => {
    const service = createTaskService()
    const taskToComplete = service.addTask('Send report')
    const otherTask = service.addTask('Book meeting room')

    service.completeTask(taskToComplete.id)

    expect(service.listTasks()).toEqual([
      { ...taskToComplete, completed: true },
      otherTask,
    ])
  })

  // GENERATED_TEST_CASE: task-1-subtask-1-2-04 | Rename a task by its id
  it('task-1-subtask-1-2-04 renames the selected task without changing its identity or completion state', () => {
    const service = createTaskService()
    const task = service.addTask('Draft email')
    service.completeTask(task.id)

    service.renameTask(task.id, 'Send email')

    expect(service.listTasks()).toEqual([
      { id: task.id, title: 'Send email', completed: true },
    ])
  })

  // GENERATED_TEST_CASE: task-1-subtask-1-2-05 | Delete a task by its id
  it('task-1-subtask-1-2-05 deletes only the task selected by id', () => {
    const service = createTaskService()
    const taskToDelete = service.addTask('Discard draft')
    const remainingTask = service.addTask('Keep notes')

    service.deleteTask(taskToDelete.id)

    expect(service.listTasks()).toEqual([remainingTask])
  })

  // GENERATED_TEST_CASE: task-1-subtask-1-2-06 | Reject blank titles on create and rename
  it('task-1-subtask-1-2-06 rejects empty and whitespace-only titles without changing state', () => {
    const service = createTaskService()
    const task = service.addTask('Original title')

    expect(() => service.addTask('')).toThrow()
    expect(() => service.addTask('   ')).toThrow()
    expect(() => service.renameTask(task.id, '')).toThrow()
    expect(() => service.renameTask(task.id, '   ')).toThrow()

    expect(service.listTasks()).toEqual([task])
  })

  // GENERATED_TEST_CASE: task-1-subtask-1-2-07 | Handle unknown task ids explicitly
  it('task-1-subtask-1-2-07 rejects all mutations for an unknown id without changing state', () => {
    const service = createTaskService()
    const task = service.addTask('Keep unchanged')
    const unknownId = 'unknown-task-id'

    expect(() => service.completeTask(unknownId)).toThrow()
    expect(() => service.renameTask(unknownId, 'Replacement title')).toThrow()
    expect(() => service.deleteTask(unknownId)).toThrow()

    expect(service.listTasks()).toEqual([task])
  })
})
