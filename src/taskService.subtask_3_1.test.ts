import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Task } from './taskService'

type TaskListService = {
  createTask(title: string): Task
  listTasks(): Task[]
}

let taskService: TaskListService

beforeEach(async () => {
  vi.resetModules()
  taskService = (await import('./taskService')) as unknown as TaskListService
})

describe('taskService list (subtask-3-1)', () => {
  it('subtask-3-1-01: lists an empty task store', () => {
    // GENERATED_TEST_CASE: subtask-3-1-01 | List an empty task store
    expect(taskService.listTasks()).toEqual([])
  })

  it('subtask-3-1-02: lists every stored task in insertion order', () => {
    // GENERATED_TEST_CASE: subtask-3-1-02 | List all stored tasks
    const firstTask = taskService.createTask('Write tests')
    const secondTask = taskService.createTask('Review changes')

    expect(taskService.listTasks()).toEqual([firstTask, secondTask])
  })

  it('subtask-3-1-03: returns an array snapshot rather than its internal array', () => {
    // GENERATED_TEST_CASE: subtask-3-1-03 | Return a snapshot rather than the internal array
    const storedTask = taskService.createTask('Keep this task')
    const returnedTasks = taskService.listTasks()

    returnedTasks.pop()
    returnedTasks.push({ id: 'injected-task', title: 'Injected task', completed: true })

    expect(taskService.listTasks()).toEqual([storedTask])
  })
})
