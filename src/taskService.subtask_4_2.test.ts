import { describe, expect, it } from 'vitest'
import { completeTaskById, createTask } from './taskService'

describe('taskService completion (subtask-4-2)', () => {
  it('subtask-4-2-01: completes a known stored task and preserves its id and title', () => {
    const task = createTask('Submit expense report')

    const completedTask = completeTaskById(task.id)

    expect(completedTask).toEqual({
      id: task.id,
      title: 'Submit expense report',
      completed: true,
    })
  })

  it('subtask-4-2-02: explicitly fails for an unknown id without modifying a stored task', () => {
    const existingTask = createTask('Keep this task unchanged')
    const missingId = 'unknown-task-id'

    expect(() => completeTaskById(missingId)).toThrow(`Task not found: ${missingId}`)
    expect(existingTask).toEqual({
      id: existingTask.id,
      title: 'Keep this task unchanged',
      completed: false,
    })
  })
})
