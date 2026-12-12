import { describe, expect, it } from 'vitest'
import * as taskService from './taskService'
import type { Task } from './taskService'

type TaskServiceWithRename = typeof taskService & {
  renameTask(id: string, title: string): Task
}

const serviceWithRename = taskService as TaskServiceWithRename

function renameTaskById(id: string, title: string): Task {
  expect(serviceWithRename.renameTask).toBeTypeOf('function')
  return serviceWithRename.renameTask(id, title)
}

describe('task title validation (subtask-7-1)', () => {
  // GENERATED_TEST_CASE: subtask-7-1-create-empty | rejects an empty title when creating a task
  it('subtask-7-1-create-empty rejects an empty title synchronously', () => {
    expect(() => taskService.createTask('')).toThrow()
  })

  // GENERATED_TEST_CASE: subtask-7-1-create-whitespace | rejects whitespace-only titles when creating a task
  it('subtask-7-1-create-whitespace rejects spaces and tab/newline-only titles synchronously', () => {
    for (const blankTitle of ['   ', '\t\n']) {
      expect(() => taskService.createTask(blankTitle)).toThrow()
    }
  })

  // GENERATED_TEST_CASE: subtask-7-1-create-nonblank | preserves task defaults for a non-blank title
  it('subtask-7-1-create-nonblank creates an incomplete task with its supplied title', () => {
    const title = 'Plan release'

    const task = taskService.createTask(title)

    expect(task).toMatchObject({ title, completed: false })
    expect(task.id).not.toBe('')
  })

  // GENERATED_TEST_CASE: subtask-7-1-rename-empty | rejects an empty title without changing the task
  it('subtask-7-1-rename-empty rejects an empty title and preserves the existing title', () => {
    const task = taskService.createTask('Existing title')

    expect(() => renameTaskById(task.id, '')).toThrow()
    expect(task.title).toBe('Existing title')
  })

  // GENERATED_TEST_CASE: subtask-7-1-rename-whitespace | rejects whitespace-only titles without changing the task
  it('subtask-7-1-rename-whitespace rejects blank titles and preserves the existing title', () => {
    const task = taskService.createTask('Existing title')

    for (const blankTitle of ['   ', '\t\n']) {
      expect(() => renameTaskById(task.id, blankTitle)).toThrow()
      expect(task.title).toBe('Existing title')
    }
  })
})
