import { describe, expect, it } from 'vitest'

import { createTask } from './taskService'

describe('createTask task model (subtask-1-1)', () => {
  it('GENERATED_TEST_CASE: subtask-1-1-01 | creates a task with the supplied title and default completion state', () => {
    const task = createTask('Buy milk')

    expect(task.title).toBe('Buy milk')
    expect(task.id).toEqual(expect.any(String))
    expect(task.id.length).toBeGreaterThan(0)
    expect(task.completed).toBe(false)
  })

  it('GENERATED_TEST_CASE: subtask-1-1-02 | creates independent task records with default completion states', () => {
    const firstTask = createTask('Buy milk')
    const secondTask = createTask('Walk dog')

    expect(firstTask).not.toBe(secondTask)
    expect(firstTask).toMatchObject({
      id: expect.any(String),
      title: 'Buy milk',
      completed: false,
    })
    expect(secondTask).toMatchObject({
      id: expect.any(String),
      title: 'Walk dog',
      completed: false,
    })
    expect(firstTask.id.length).toBeGreaterThan(0)
    expect(secondTask.id.length).toBeGreaterThan(0)

    firstTask.completed = true

    expect(secondTask.completed).toBe(false)
  })
})
