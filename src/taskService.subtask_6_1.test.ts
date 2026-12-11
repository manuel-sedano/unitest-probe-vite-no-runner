import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

type Task = {
  id: string
  title: string
  completed: boolean
}

type TaskServiceContract = {
  createTask: (title: string) => Task
  listTasks: () => Task[]
  completeTask: (id: string) => void
  deleteTask: (id: string) => void
}

describe('taskService delete/remove by id (subtask-6-1)', () => {
  let service: TaskServiceContract

  beforeEach(async () => {
    vi.resetModules()
    service = (await import('./taskService.ts')) as unknown as TaskServiceContract
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('GENERATED_TEST_CASE: subtask-6-1-T1 | deletes an existing task while retaining another task unchanged', () => {
    vi.spyOn(crypto, 'randomUUID')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000001')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000002')

    const deletedTask = service.createTask('Remove this task')
    const retainedTask = service.createTask('Keep this task')

    service.deleteTask(deletedTask.id)

    expect(service.listTasks()).toEqual([retainedTask])
    expect(service.listTasks().some((task) => task.id === deletedTask.id)).toBe(false)
  })

  it('GENERATED_TEST_CASE: subtask-6-1-T2 | rejects an unknown task ID without changing stored tasks', () => {
    vi.spyOn(crypto, 'randomUUID').mockReturnValueOnce('00000000-0000-4000-8000-000000000003')
    const existingTask = service.createTask('Still present')

    expect(() => service.deleteTask('unknown-task-id')).toThrow(/not found/i)
    expect(service.listTasks()).toEqual([existingTask])
  })

  it('GENERATED_TEST_CASE: subtask-6-1-T3 | preserves every field of retained tasks after deletion', () => {
    vi.spyOn(crypto, 'randomUUID')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000004')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000005')

    const taskToDelete = service.createTask('Delete me')
    const retainedTask = service.createTask('Keep my completed state')
    service.completeTask(retainedTask.id)

    service.deleteTask(taskToDelete.id)

    expect(service.listTasks()).toEqual([
      {
        id: retainedTask.id,
        title: 'Keep my completed state',
        completed: true,
      },
    ])
  })
})
