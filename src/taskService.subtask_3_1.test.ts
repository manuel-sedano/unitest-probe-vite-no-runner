import { describe, expect, it, vi } from 'vitest'
import type { Task } from './taskService.ts'

type ListableTaskService = typeof import('./taskService.ts') & {
  listTasks: () => Task[]
}

async function initializeTaskService(): Promise<ListableTaskService> {
  vi.resetModules()
  return (await import('./taskService.ts')) as ListableTaskService
}

describe('taskService list snapshots (subtask-3-1)', () => {
  it('GENERATED_TEST_CASE: subtask-3-1-T1 | returns an empty list for a newly initialized service', async () => {
    const taskService = await initializeTaskService()

    expect(taskService.listTasks()).toEqual([])
  })

  it('GENERATED_TEST_CASE: subtask-3-1-T2 | returns all created tasks in insertion order with default completion state', async () => {
    const taskService = await initializeTaskService()
    const firstTask = taskService.createTask('Plan sprint')
    const secondTask = taskService.createTask('Review pull request')

    expect(taskService.listTasks()).toEqual([
      { id: firstTask.id, title: 'Plan sprint', completed: false },
      { id: secondTask.id, title: 'Review pull request', completed: false },
    ])
  })

  it('GENERATED_TEST_CASE: subtask-3-1-T3 | isolates stored tasks from mutations to a returned list collection', async () => {
    const taskService = await initializeTaskService()
    const firstTask = taskService.createTask('First task')
    const secondTask = taskService.createTask('Second task')
    const listedTasks = taskService.listTasks()

    listedTasks.pop()
    listedTasks.unshift({ id: 'caller-added-task', title: 'Caller added', completed: true })
    listedTasks.reverse()

    expect(taskService.listTasks()).toEqual([firstTask, secondTask])
  })

  it('GENERATED_TEST_CASE: subtask-3-1-T4 | isolates stored task objects from mutations to a returned snapshot', async () => {
    const taskService = await initializeTaskService()
    const createdTask = taskService.createTask('Original title')
    const [listedTask] = taskService.listTasks()

    listedTask.title = 'Caller changed title'
    listedTask.completed = true

    expect(taskService.listTasks()).toEqual([
      { id: createdTask.id, title: 'Original title', completed: false },
    ])
  })
})
