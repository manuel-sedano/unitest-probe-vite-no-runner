import { describe, expect, it } from 'vitest'
import { createTask } from './taskService'

describe('createTask (subtask-2-1)', () => {
  it('subtask-2-1-01 creates a task with its supplied title and default state', () => {
    // GENERATED_TEST_CASE: subtask-2-1-01 | Create a task with a valid title
    const task = createTask('Buy milk')

    expect(task).toMatchObject({ title: 'Buy milk', completed: false })
    expect(task.id).toEqual(expect.any(String))
    expect(task.id.length).toBeGreaterThan(0)
  })

  it('subtask-2-1-02 gives each created task a distinct non-empty ID', () => {
    // GENERATED_TEST_CASE: subtask-2-1-02 | Generate a unique ID for each created task
    const firstTask = createTask('Buy milk')
    const secondTask = createTask('Walk dog')

    expect(firstTask).toMatchObject({ title: 'Buy milk', completed: false })
    expect(secondTask).toMatchObject({ title: 'Walk dog', completed: false })
    expect(firstTask.id).toEqual(expect.any(String))
    expect(secondTask.id).toEqual(expect.any(String))
    expect(firstTask.id.length).toBeGreaterThan(0)
    expect(secondTask.id.length).toBeGreaterThan(0)
    expect(firstTask.id).not.toBe(secondTask.id)
  })

  it('subtask-2-1-03 rejects empty and whitespace-only titles', () => {
    // GENERATED_TEST_CASE: subtask-2-1-03 | Reject blank task titles on creation
    expect(() => createTask('')).toThrow()
    expect(() => createTask('   ')).toThrow()
  })
})
