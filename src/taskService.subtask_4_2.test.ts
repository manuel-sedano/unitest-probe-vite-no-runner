import { describe, expect, test } from 'vitest'
import { completeTask, createTask } from './taskService'

describe('task completion (subtask-4-2)', () => {
  test('GENERATED_TEST_CASE: subtask-4-2-01 | completes an existing task while retaining its ID and title', () => {
    const task = createTask('Submit expense report')

    const completedTask = completeTask(task.id)

    expect(completedTask).toEqual({
      id: task.id,
      title: 'Submit expense report',
      completed: true,
    })
  })

  test('GENERATED_TEST_CASE: subtask-4-2-02 | throws synchronously when completing an unknown task ID', () => {
    const unknownId = crypto.randomUUID()

    expect(() => completeTask(unknownId)).toThrow()
  })
})
