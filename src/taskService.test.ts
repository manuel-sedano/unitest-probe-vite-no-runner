import { describe, expect, it } from 'vitest'
import { createTask } from './taskService'

describe('createTask duplicate-title policy (subtask-8-1)', () => {
  it('subtask-8-1-01 allows tasks with the same title to retain distinct identities', () => {
    // GENERATED_TEST_CASE: subtask-8-1-01 | Allow two tasks created with the same title
    const title = 'Buy groceries'

    const first = createTask(title)
    const second = createTask(title)

    expect(first).toMatchObject({ title, completed: false })
    expect(second).toMatchObject({ title, completed: false })
    expect(first.id).toEqual(expect.any(String))
    expect(second.id).toEqual(expect.any(String))
    expect(first.id).not.toBe('')
    expect(second.id).not.toBe('')
    expect(first.id).not.toBe(second.id)
  })
})
