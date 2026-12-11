import { describe, expect, it } from 'vitest'
import { toggleTaskById, type Task } from './taskService'

describe('task completion by ID (subtask-4-2)', () => {
  it('GENERATED_TEST_CASE: subtask-4-2-01 | completes an existing task and preserves its ID and title', () => {
    const tasks: Task[] = [
      { id: 'task-123', title: 'Write focused tests', completed: false },
    ]

    const completed = toggleTaskById(tasks, 'task-123')

    expect(completed).toEqual({
      id: 'task-123',
      title: 'Write focused tests',
      completed: true,
    })
    expect(tasks[0]).toEqual(completed)
  })

  it('GENERATED_TEST_CASE: subtask-4-2-02 | throws for an unknown ID without creating or mutating a task', () => {
    const tasks: Task[] = [
      { id: 'existing-task', title: 'Remain unchanged', completed: false },
    ]
    const tasksBefore = structuredClone(tasks)

    expect(() => toggleTaskById(tasks, 'unknown-task')).toThrow()
    expect(tasks).toEqual(tasksBefore)
  })
})
