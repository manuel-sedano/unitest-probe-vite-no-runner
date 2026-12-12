import { describe, expect, it } from 'vitest'
import { createTask } from './taskService'

describe('createTask', () => {
  it('GENERATED_TEST_CASE: subtask-10-1-01 | creates a task with its supplied title, a non-empty ID, and an incomplete default', () => {
    const task = createTask('Buy groceries')

    expect(task.title).toBe('Buy groceries')
    expect(task.id).toEqual(expect.any(String))
    expect(task.id.length).toBeGreaterThan(0)
    expect(task.completed).toBe(false)
  })

  it('GENERATED_TEST_CASE: subtask-10-1-02 | returns a task synchronously without React rendering dependencies', () => {
    const result = createTask('Write tests')

    expect(result).not.toBeInstanceOf(Promise)
    expect(result).toMatchObject({ title: 'Write tests', completed: false })
  })
})
