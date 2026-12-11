import { describe, expect, it } from 'vitest'

import { createTask } from './taskService'

describe('createTask (subtask-2-1)', () => {
  it('subtask-2-1-01 creates a task with the supplied title and incomplete status', () => {
    // GENERATED_TEST_CASE: subtask-2-1-01 | Create a task with a valid title
    const task = createTask('Buy groceries')

    expect(task.title).toBe('Buy groceries')
    expect(task.completed).toBe(false)
  })

  it('subtask-2-1-03 preserves meaningful surrounding and internal whitespace in a title', () => {
    // GENERATED_TEST_CASE: subtask-2-1-03 | Preserve a title without normalization loss
    const title = '  Plan  focused work  '

    const task = createTask(title)

    expect(task.title).toBe(title)
  })
})
