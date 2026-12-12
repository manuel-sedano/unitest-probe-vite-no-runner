import { describe, expect, it } from 'vitest'
import { createTask } from './taskService'

describe('createTask duplicate-title policy (subtask-8-2)', () => {
  it('accepts identical non-blank titles as independent incomplete tasks', () => {
    // GENERATED_TEST_CASE: subtask-8-2-01 | Creating two tasks with the identical non-blank title
    const title = 'Plan weekend hike'

    const first = createTask(title)
    const second = createTask(title)

    expect(first.title).toBe(title)
    expect(second.title).toBe(title)
    expect(first.completed).toBe(false)
    expect(second.completed).toBe(false)
    expect(first.id).toEqual(expect.any(String))
    expect(second.id).toEqual(expect.any(String))
    expect(first.id).not.toBe('')
    expect(second.id).not.toBe('')
    expect(first.id).not.toBe(second.id)
  })
})
