import { describe, expect, it } from 'vitest'
import * as taskService from './taskService'
import type { Task } from './taskService'

type UpdateTitle = (tasks: Task[], id: string, title: string) => Task

// updateTitle is the public update-by-id contract introduced by this subtask.
const updateTitle = (taskService as typeof taskService & { updateTitle: UpdateTitle }).updateTitle

describe('updateTitle (subtask-5-1)', () => {
  it('GENERATED_TEST_CASE: subtask-5-1-T1 | renames an existing task without changing its ID', () => {
    const task: Task = { id: 'task-123', title: 'Original title', completed: false }

    const updated = updateTitle([task], task.id, 'Renamed task')

    expect(updated.title).toBe('Renamed task')
    expect(updated.id).toBe('task-123')
    expect(updated.id).not.toBe('')
  })

  it('GENERATED_TEST_CASE: subtask-5-1-T2 | preserves completion and identity when renaming a completed task', () => {
    const task: Task = { id: 'completed-456', title: 'Finished task', completed: true }

    const updated = updateTitle([task], task.id, 'Renamed finished task')

    expect(updated).toEqual({
      id: 'completed-456',
      title: 'Renamed finished task',
      completed: true,
    })
  })

  it('GENERATED_TEST_CASE: subtask-5-1-T3 | explicitly rejects blank titles without mutating the task', () => {
    const task: Task = { id: 'task-blank', title: 'Keep this title', completed: true }
    const tasks = [task]
    const original = { ...task }

    for (const invalidTitle of ['', '   ']) {
      expect(() => updateTitle(tasks, task.id, invalidTitle)).toThrow()
      expect(task).toEqual(original)
    }
  })

  it('GENERATED_TEST_CASE: subtask-5-1-T4 | explicitly fails for an unknown ID without altering known tasks', () => {
    const knownTask: Task = { id: 'known-task', title: 'Known title', completed: false }
    const tasks = [knownTask]
    const original = { ...knownTask }

    expect(() => updateTitle(tasks, 'unknown-task', 'New title')).toThrow()
    expect(knownTask).toEqual(original)
  })
})
