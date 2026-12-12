import { describe, expect, it } from 'vitest'
import { createTask, renameTask } from './taskService'

describe('task title validation (subtask-7-2)', () => {
  // GENERATED_TEST_CASE: subtask-7-2-1 | Reject invalid titles during task creation
  it('subtask-7-2-1 rejects empty and whitespace-only titles synchronously during creation', () => {
    for (const invalidTitle of ['', '   ']) {
      expect(() => createTask(invalidTitle)).toThrow()
    }
  })

  // GENERATED_TEST_CASE: subtask-7-2-2 | Reject invalid titles during task rename
  it('subtask-7-2-2 rejects empty and whitespace-only titles without changing the stored task title', () => {
    const task = createTask('Keep this title')

    for (const invalidTitle of ['', '   ']) {
      expect(() => renameTask(task.id, invalidTitle)).toThrow()
      expect(task.title).toBe('Keep this title')
    }
  })
})
