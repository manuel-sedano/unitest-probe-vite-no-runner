import { beforeEach, describe, expect, it, vi } from 'vitest'

type Task = { id: string; title: string; completed: boolean }

type TaskService = {
  createTask(title: string): Task
  list(): Task[]
}

describe('taskService list (subtask-3-1)', () => {
  let service: TaskService

  beforeEach(async () => {
    vi.resetModules()
    service = (await import('./taskService')) as unknown as TaskService
  })

  it('subtask-3-1-01: lists all created tasks in insertion order with their defaults', () => {
    const first = service.createTask('Buy groceries')
    const second = service.createTask('Schedule appointment')

    const listed = service.list()

    expect(listed).toEqual([first, second])
    expect(listed.map((task) => task.id)).toEqual([first.id, second.id])
    expect(listed.every((task) => task.id.length > 0)).toBe(true)
    expect(listed.map((task) => task.title)).toEqual([
      'Buy groceries',
      'Schedule appointment',
    ])
    expect(listed.map((task) => task.completed)).toEqual([false, false])
  })

  it('subtask-3-1-02: returns an empty array when no tasks have been stored', () => {
    expect(service.list()).toEqual([])
  })

  it('subtask-3-1-03: returns a collection snapshot that caller mutations cannot change', () => {
    const first = service.createTask('First task')
    const second = service.createTask('Second task')
    const snapshot = service.list()

    snapshot.reverse()
    snapshot.pop()
    snapshot.push({ id: 'caller-added', title: 'Caller added task', completed: false })

    expect(service.list()).toEqual([first, second])
  })
})
