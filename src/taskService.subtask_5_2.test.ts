import { describe, expect, it } from 'vitest'
import { updateTitle } from './taskService'
import type { Task } from './taskService'

describe('updateTitle (subtask-5-2)', () => {
  it('GENERATED_TEST_CASE: subtask-5-2-1 | preserves the ID and completed state when renaming a completed task', () => {
    const task: Task = {
      id: 'completed-task-1',
      title: 'Prepare report',
      completed: false,
    }
    const tasks = [task]

    task.completed = true
    const renamed = updateTitle(tasks, task.id, 'Submit report')

    expect(renamed).toEqual({
      id: 'completed-task-1',
      title: 'Submit report',
      completed: true,
    })
  })

  it('GENERATED_TEST_CASE: subtask-5-2-2 | preserves false completion status when renaming an incomplete task', () => {
    const task: Task = {
      id: 'incomplete-task-2',
      title: 'Buy groceries',
      completed: false,
    }

    const renamed = updateTitle([task], task.id, 'Buy groceries and fruit')

    expect(renamed.title).toBe('Buy groceries and fruit')
    expect(renamed.completed).toBe(false)
  })

  it('GENERATED_TEST_CASE: subtask-5-2-3 | fails for an unknown ID without changing existing tasks', () => {
    const knownTask: Task = {
      id: 'known-task-3',
      title: 'Existing task',
      completed: true,
    }
    const tasks = [knownTask]
    const originalTask = { ...knownTask }

    expect(() => updateTitle(tasks, 'missing-task-3', 'Replacement title')).toThrow(
      'Task not found: missing-task-3',
    )
    expect(tasks).toEqual([originalTask])
  })

  it('GENERATED_TEST_CASE: subtask-5-2-4 | rejects whitespace-only titles without changing the task', () => {
    const task: Task = {
      id: 'task-4',
      title: 'Keep original title',
      completed: true,
    }
    const tasks = [task]
    const originalTask = { ...task }

    expect(() => updateTitle(tasks, task.id, ' \t ')).toThrow('Task title must not be blank')
    expect(tasks).toEqual([originalTask])
  })
})
