import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Task } from './taskService'

type TaskServiceContract = {
  createTask: (title: string) => Task
  listTasks: () => Task[]
  completeTask: (id: string) => Task
  renameTask: (id: string, title: string) => Task
  deleteTask: (id: string) => void
}

describe('taskService chained operations (subtask-9-1)', () => {
  let service: TaskServiceContract

  beforeEach(async () => {
    // The in-memory collection is module-local, so every scenario gets a new store.
    vi.resetModules()
    service = (await import('./taskService.ts')) as unknown as TaskServiceContract
  })

  it('GENERATED_TEST_CASE: subtask-9-1-chain-success | completes, renames, and deletes the task created by its returned ID', () => {
    const created = service.createTask('write tests')

    expect(created).toMatchObject({ title: 'write tests', completed: false })
    expect(created.id).toEqual(expect.any(String))
    expect(created.id).not.toBe('')

    const completed = service.completeTask(created.id)
    expect(completed).toEqual({
      id: created.id,
      title: 'write tests',
      completed: true,
    })

    const renamed = service.renameTask(created.id, 'ship tests')
    expect(renamed).toEqual({
      id: created.id,
      title: 'ship tests',
      completed: true,
    })

    service.deleteTask(created.id)
    expect(service.listTasks().some((task) => task.id === created.id)).toBe(false)
  })

  it('GENERATED_TEST_CASE: subtask-9-1-chain-state-integrity | changes only the task selected by the chained ID operations', () => {
    const chainedTask = service.createTask('chain target')
    const unrelatedTask = service.createTask('leave unchanged')

    service.completeTask(chainedTask.id)
    service.renameTask(chainedTask.id, 'renamed target')
    service.deleteTask(chainedTask.id)

    expect(service.listTasks()).toEqual([unrelatedTask])
  })

  it('GENERATED_TEST_CASE: subtask-9-1-chain-terminal-unknown-id | rejects further ID-targeted mutations after terminal deletion without changing state', () => {
    const created = service.createTask('terminal task')
    service.completeTask(created.id)
    service.renameTask(created.id, 'completed terminal task')
    service.deleteTask(created.id)

    expect(() => service.completeTask(created.id)).toThrow(/unknown.*id|not.*found/i)
    expect(() => service.renameTask(created.id, 'must not reappear')).toThrow(/unknown.*id|not.*found/i)
    expect(() => service.deleteTask(created.id)).toThrow(/unknown.*id|not.*found/i)
    expect(service.listTasks()).toEqual([])
  })
})
