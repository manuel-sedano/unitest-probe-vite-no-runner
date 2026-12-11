import { describe, expect, it } from 'vitest'
import * as taskService from './taskService'
import type { Task } from './taskService'

type CompletionOperation = (id: string) => Task

type ExportedOperations = Record<string, unknown>

const exportedOperations = taskService as ExportedOperations
const completionOperationNames = [
  'toggleTaskById',
  'toggleTask',
  'completeTaskById',
  'completeTask',
] as const
const toggleOperationNames = ['toggleTaskById', 'toggleTask'] as const

function getCompletionOperation(): CompletionOperation {
  for (const name of completionOperationNames) {
    const operation = exportedOperations[name]
    if (typeof operation === 'function') {
      return operation as CompletionOperation
    }
  }

  throw new Error(
    'taskService must export a complete- or toggle-by-id operation (for example, toggleTask or completeTask)',
  )
}

function getToggleOperation(): CompletionOperation | undefined {
  for (const name of toggleOperationNames) {
    const operation = exportedOperations[name]
    if (typeof operation === 'function') {
      return operation as CompletionOperation
    }
  }

  return undefined
}

describe('taskService completion (subtask-4-1)', () => {
  it('subtask-4-1-01: completes an existing task without changing its id or title', () => {
    const task = taskService.createTask('Pay rent')
    const completeOrToggleById = getCompletionOperation()

    expect(task.completed).toBe(false)

    const updatedTask = completeOrToggleById(task.id)

    expect(updatedTask).toEqual({
      id: task.id,
      title: 'Pay rent',
      completed: true,
    })
  })

  it.skipIf(getToggleOperation() === undefined)(
    'subtask-4-1-02: toggles an already completed task back to incomplete',
    () => {
      const task = taskService.createTask('Review pull request')
      const toggleTaskById = getToggleOperation()

      if (toggleTaskById === undefined) {
        throw new Error('A toggle operation is required when this test is not skipped')
      }

      const completedTask = toggleTaskById(task.id)
      const incompleteTask = toggleTaskById(task.id)

      expect(completedTask).toEqual({
        id: task.id,
        title: 'Review pull request',
        completed: true,
      })
      expect(incompleteTask).toEqual({
        id: task.id,
        title: 'Review pull request',
        completed: false,
      })
    },
  )

  it('subtask-4-1-03: rejects an unknown task id without altering an existing task', () => {
    const existingTask = taskService.createTask('Keep unchanged')
    const completeOrToggleById = getCompletionOperation()

    expect(() => completeOrToggleById('missing-task-id')).toThrow()
    expect(existingTask).toEqual({
      id: existingTask.id,
      title: 'Keep unchanged',
      completed: false,
    })
  })
})
