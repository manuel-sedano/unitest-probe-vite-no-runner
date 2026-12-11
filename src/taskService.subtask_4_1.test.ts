import { describe, expect, it } from 'vitest'
import * as taskService from './taskService'

type CompletionOperation = (tasks: taskService.Task[], id: string) => unknown

/**
 * Completion is intentionally resolved by its public, ID-oriented name so the
 * service may expose either the one-way complete contract or toggle contract.
 */
function completionOperation(): { operation: CompletionOperation; isToggle: boolean } {
  const api = taskService as Record<string, unknown>
  const toggle = api.toggleTaskById ?? api.toggleById
  const complete = api.completeTaskById ?? api.completeById
  const operation = toggle ?? complete

  expect(operation, 'taskService must export an ID-based completion operation').toBeTypeOf('function')

  return {
    operation: operation as CompletionOperation,
    isToggle: typeof toggle === 'function',
  }
}

function taskAfterCompletion(tasks: taskService.Task[], result: unknown): taskService.Task {
  if (Array.isArray(result)) {
    return result.find((task): task is taskService.Task =>
      typeof task === 'object' && task !== null && 'id' in task && task.id === tasks[0].id,
    ) ?? tasks[0]
  }

  if (typeof result === 'object' && result !== null && 'id' in result) {
    return result as taskService.Task
  }

  return tasks[0]
}

describe('task completion by ID (subtask-4-1)', () => {
  it('GENERATED_TEST_CASE: subtask-4-1-01 | completes an incomplete task without changing other records', () => {
    const tasks: taskService.Task[] = [
      { id: 'task-to-complete', title: 'Write tests', completed: false },
      { id: 'unrelated-task', title: 'Keep unchanged', completed: false },
    ]
    const unrelatedBefore = { ...tasks[1] }
    const { operation } = completionOperation()

    const result = operation(tasks, 'task-to-complete')
    const updated = taskAfterCompletion(tasks, result)

    expect(updated).toMatchObject({ id: 'task-to-complete', title: 'Write tests', completed: true })
    expect(tasks[1]).toEqual(unrelatedBefore)
  })

  it('GENERATED_TEST_CASE: subtask-4-1-02 | toggles a completed task off or keeps it complete for a one-way operation', () => {
    const tasks: taskService.Task[] = [
      { id: 'completed-task', title: 'Already done', completed: true },
    ]
    const { operation, isToggle } = completionOperation()

    const result = operation(tasks, 'completed-task')
    const updated = taskAfterCompletion(tasks, result)

    expect(updated.id).toBe('completed-task')
    expect(updated.title).toBe('Already done')
    expect(updated.completed).toBe(isToggle ? false : true)
  })

  it('GENERATED_TEST_CASE: subtask-4-1-03 | explicitly rejects an unknown ID without mutating tasks', () => {
    const tasks: taskService.Task[] = [
      { id: 'known-task', title: 'Untouched', completed: false },
    ]
    const before = structuredClone(tasks)
    const { operation } = completionOperation()

    let thrown: unknown
    let result: unknown
    try {
      result = operation(tasks, 'missing-task')
    } catch (error) {
      thrown = error
    }

    expect(thrown !== undefined || result === undefined || result === null || result === false).toBe(true)
    expect(tasks).toEqual(before)
  })

  it('GENERATED_TEST_CASE: subtask-4-1-04 | retains create defaults and completes the created task by its ID', () => {
    const created = taskService.createTask('Created task')
    const tasks = [created]
    const { operation } = completionOperation()

    expect(created.id).not.toBe('')
    expect(created.completed).toBe(false)

    const result = operation(tasks, created.id)
    const updated = taskAfterCompletion(tasks, result)

    expect(updated).toMatchObject({ id: created.id, title: 'Created task', completed: true })
  })
})
