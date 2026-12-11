import { beforeEach, describe, expect, it, vi } from 'vitest'

type Task = { id: string; title: string; completed: boolean }

type TaskServiceContract = {
  createTask: (title: string) => Task
  listTasks: () => Task[]
  completeTask: (id: string) => Task
  renameTask: (id: string, title: string) => Task
  deleteTask: (id: string) => void
}

describe('taskService edge flows (subtask-9-2)', () => {
  let service: TaskServiceContract

  beforeEach(async () => {
    vi.resetModules()
    service = (await import('./taskService')) as TaskServiceContract
  })

  it('GENERATED_TEST_CASE: subtask-9-2-TC1 | persists every successful operation in a chained task lifecycle', () => {
    const created = service.createTask('draft release notes')

    expect(created.id).toEqual(expect.any(String))
    expect(created.id).not.toBe('')
    expect(created.completed).toBe(false)
    expect(service.listTasks()).toEqual([created])

    service.renameTask(created.id, 'publish release notes')
    expect(service.listTasks()).toContainEqual({
      id: created.id,
      title: 'publish release notes',
      completed: false,
    })

    service.completeTask(created.id)
    expect(service.listTasks()).toContainEqual({
      id: created.id,
      title: 'publish release notes',
      completed: true,
    })

    service.deleteTask(created.id)
    expect(service.listTasks().some((task) => task.id === created.id)).toBe(false)
  })

  it('GENERATED_TEST_CASE: subtask-9-2-TC2 | leaves all established tasks unchanged when renaming to a blank title fails', () => {
    const target = service.createTask('keep this title')
    const companion = service.createTask('also preserve this task')
    service.completeTask(target.id)
    const stateBeforeFailure = service.listTasks().map((task) => ({ ...task }))

    expect(() => service.renameTask(target.id, '   ')).toThrow()

    expect(service.listTasks()).toEqual(stateBeforeFailure)
    expect(service.listTasks()).toHaveLength(2)
    expect(service.listTasks()).toContainEqual({
      id: target.id,
      title: 'keep this title',
      completed: true,
    })
    expect(service.listTasks()).toContainEqual(companion)
  })

  it('GENERATED_TEST_CASE: subtask-9-2-TC3 | leaves existing records unchanged when unknown-id mutations fail', () => {
    const first = service.createTask('first established task')
    const second = service.createTask('second established task')
    service.completeTask(second.id)
    const stateBeforeFailure = service.listTasks().map((task) => ({ ...task }))
    const unknownId = 'missing-task-id'

    expect(() => service.completeTask(unknownId)).toThrow()
    expect(() => service.renameTask(unknownId, 'should not be created')).toThrow()
    expect(() => service.deleteTask(unknownId)).toThrow()

    expect(service.listTasks()).toEqual(stateBeforeFailure)
    expect(service.listTasks()).toContainEqual(first)
    expect(service.listTasks()).toContainEqual({
      id: second.id,
      title: 'second established task',
      completed: true,
    })
  })
})
