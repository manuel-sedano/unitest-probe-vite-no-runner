import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { Task } from './taskService'

type TaskService = {
  createTask(title: string): Task
  list(): Task[]
}

describe('taskService list (subtask-3-2)', () => {
  let service: TaskService

  beforeEach(async () => {
    vi.resetModules()
    service = (await import('./taskService')) as TaskService
  })

  it('subtask-3-2-01: returns an empty list before tasks are added', () => {
    const listed = service.list()

    expect(listed).toEqual([])
    expect(listed).toHaveLength(0)
  })

  it('subtask-3-2-02: returns sequentially added tasks in stable insertion order', () => {
    const added = [
      service.createTask('Plan trip'),
      service.createTask('Pay utility bill'),
      service.createTask('Read book'),
    ]

    const listed = service.list()

    expect(listed).toHaveLength(added.length)
    expect(listed.map((task) => task.title)).toEqual(added.map((task) => task.title))
    expect(listed.map((task) => task.id)).toEqual(added.map((task) => task.id))
  })
})
