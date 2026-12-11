import { describe, expect, it } from 'vitest'

import { createTask } from './taskService'

describe('createTask (subtask-2-1)', () => {
  it('subtask-2-1-001: creates and returns a task with its supplied title', () => {
    // GENERATED_TEST_CASE: subtask-2-1-001 | Create a task with a valid title
    const task = createTask('Buy groceries')

    expect(task).toMatchObject({
      title: 'Buy groceries',
      completed: false,
    })
    expect(task.id).toEqual(expect.any(String))
    expect(task.id.length).toBeGreaterThan(0)
  })

  it('subtask-2-1-002: assigns different ids to separately created tasks', () => {
    // GENERATED_TEST_CASE: subtask-2-1-002 | Generate distinct identifiers for separate created tasks
    const firstTask = createTask('Buy groceries')
    const secondTask = createTask('Walk the dog')

    expect(firstTask).toMatchObject({ title: 'Buy groceries', completed: false })
    expect(secondTask).toMatchObject({ title: 'Walk the dog', completed: false })
    expect(firstTask.id).toEqual(expect.any(String))
    expect(secondTask.id).toEqual(expect.any(String))
    expect(firstTask.id.length).toBeGreaterThan(0)
    expect(secondTask.id.length).toBeGreaterThan(0)
    expect(firstTask.id).not.toBe(secondTask.id)
  })

  it('subtask-2-1-003: explicitly rejects empty and whitespace-only titles', () => {
    // GENERATED_TEST_CASE: subtask-2-1-003 | Reject invalid blank creation titles
    expect(() => createTask('')).toThrow()
    expect(() => createTask('   ')).toThrow()
  })
})
