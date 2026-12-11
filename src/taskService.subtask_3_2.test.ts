import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Task } from './taskService'

type TaskServiceWithList = typeof import('./taskService') & {
  listTasks: () => Task[]
}

async function loadFreshTaskService(): Promise<TaskServiceWithList> {
  return (await import('./taskService')) as TaskServiceWithList
}

describe('taskService list (subtask-3-2)', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  it('GENERATED_TEST_CASE: subtask-3-2-01 | lists no tasks from a newly initialized service', async () => {
    const { listTasks } = await loadFreshTaskService()

    const tasks = listTasks()

    expect(tasks).toEqual([])
    expect(tasks).toHaveLength(0)
  })

  it('GENERATED_TEST_CASE: subtask-3-2-02 | retains N added tasks in stable insertion order', async () => {
    const { createTask, listTasks } = await loadFreshTaskService()
    const titles = ['Plan sprint', 'Review pull request', 'Publish release', 'Archive notes']

    titles.forEach((title) => createTask(title))

    const tasks = listTasks()

    expect(tasks).toHaveLength(titles.length)
    expect(tasks.map((task) => task.title)).toEqual(titles)
    for (const task of tasks) {
      expect(task.id).not.toHaveLength(0)
      expect(task.completed).toBe(false)
    }
  })
})
