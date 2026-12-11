import { describe, expect, it } from 'vitest'
import { createTask } from './taskService'

describe('Task model (subtask-1-1)', () => {
  it('subtask-1-1-01: creates a task with the supplied title and default completion state', () => {
    // GENERATED_TEST_CASE: subtask-1-1-01 | Create a task with a supplied title
    const task = createTask('Buy milk')

    expect(task.title).toBe('Buy milk')
    expect(task.id).toEqual(expect.any(String))
    expect(task.id.length).toBeGreaterThan(0)
    expect(task.completed).toBe(false)
  })

  it('subtask-1-1-02: creates independent task records with their supplied titles', () => {
    // GENERATED_TEST_CASE: subtask-1-1-02 | Create independent task records
    const firstTask = createTask('Buy milk')
    const secondTask = createTask('Walk the dog')

    expect(firstTask).not.toBe(secondTask)
    expect(firstTask.title).toBe('Buy milk')
    expect(firstTask.completed).toBe(false)
    expect(firstTask.id).toEqual(expect.any(String))
    expect(firstTask.id.length).toBeGreaterThan(0)
    expect(secondTask.title).toBe('Walk the dog')
    expect(secondTask.completed).toBe(false)
    expect(secondTask.id).toEqual(expect.any(String))
    expect(secondTask.id.length).toBeGreaterThan(0)
  })
})
