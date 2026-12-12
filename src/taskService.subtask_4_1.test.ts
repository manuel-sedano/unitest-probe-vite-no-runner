import { describe, expect, test } from 'vitest'
import * as taskService from './taskService'

type Task = {
  id: string
  title: string
  completed: boolean
}

type CompletionOperation = (id: string) => Task

function completionOperation(): CompletionOperation {
  const api = taskService as Record<string, unknown>
  const operation = api.completeTask ?? api.toggleTask

  expect(typeof operation, 'an exported completeTask or toggleTask operation').toBe('function')
  return operation as CompletionOperation
}

function toggleOperation(): CompletionOperation {
  const operation = (taskService as Record<string, unknown>).toggleTask

  expect(typeof operation, 'an exported toggleTask operation').toBe('function')
  return operation as CompletionOperation
}

describe('task completion (subtask-4-1)', () => {
  test('GENERATED_TEST_CASE: subtask-4-1-T1 | completes only the task identified by ID', () => {
    const target = taskService.createTask('Finish documentation')
    const nonTarget = taskService.createTask('Keep this task open')
    const originalNonTarget = { ...nonTarget }

    const completed = completionOperation()(target.id)

    expect(completed).toEqual({
      id: target.id,
      title: target.title,
      completed: true,
    })
    expect(nonTarget).toEqual(originalNonTarget)
  })

  test('GENERATED_TEST_CASE: subtask-4-1-T2 | rejects an unknown task ID explicitly', () => {
    expect(() => completionOperation()('missing-task-id')).toThrow()
  })

  test.skipIf(!('toggleTask' in taskService))(
    'GENERATED_TEST_CASE: subtask-4-1-T3 | toggles an existing task back to incomplete on a second invocation',
    () => {
      const task = taskService.createTask('Toggle completion twice')
      const toggle = toggleOperation()

      const completed = toggle(task.id)
      const reopened = toggle(task.id)

      expect(completed).toEqual({ ...task, completed: true })
      expect(reopened).toEqual({ ...task, completed: false })
    },
  )
})
