import { describe, expect, it } from 'vitest'

import { createTask } from './taskService'

describe('Task model (subtask-1-1)', () => {
  // GENERATED_TEST_CASE: subtask-1-1-01 | Create a task from a normal title
  it('subtask-1-1-01 creates a task preserving its title and defaulting completed to false', () => {
    const task = createTask('Buy groceries')

    expect(task.title).toBe('Buy groceries')
    expect(task.completed).toBe(false)
  })

  // GENERATED_TEST_CASE: subtask-1-1-02 | Assign an identity to each created task
  it('subtask-1-1-02 assigns a distinct non-empty string identity to each task', () => {
    const firstTask = createTask('First task')
    const secondTask = createTask('Second task')

    expect(firstTask.id).toEqual(expect.any(String))
    expect(firstTask.id.length).toBeGreaterThan(0)
    expect(secondTask.id).toEqual(expect.any(String))
    expect(secondTask.id.length).toBeGreaterThan(0)
    expect(firstTask.id).not.toBe(secondTask.id)
  })

  // GENERATED_TEST_CASE: subtask-1-1-03 | Expose the task record's required fields
  it('subtask-1-1-03 exposes exactly id, title, and completed with their model types', () => {
    const task = createTask('Read a book')

    expect(Object.keys(task).sort()).toEqual(['completed', 'id', 'title'])
    expect(typeof task.id).toBe('string')
    expect(typeof task.title).toBe('string')
    expect(typeof task.completed).toBe('boolean')
  })
})
