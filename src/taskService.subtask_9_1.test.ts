import { expect, test } from 'vitest'
import * as taskServiceModule from './taskService'

type Task = {
  id: string
  title: string
  completed: boolean
}

/**
 * The stateful service API is intentionally accessed through the module
 * namespace so this specification can type-check before the API is added.
 */
type StatefulTaskService = {
  addTask(title: string): Task
  listTasks(): Task[]
  completeTask(id: string): void
  renameTask(id: string, title: string): void
  deleteTask(id: string): void
}

const taskService = taskServiceModule as unknown as StatefulTaskService

test('GENERATED_TEST_CASE: subtask-9-1-chain-1 | chains add, complete, rename, and delete for one task', () => {
  const created = taskService.addTask('Draft release notes')

  expect(created.id).not.toBe('')
  expect(created.completed).toBe(false)

  taskService.completeTask(created.id)

  expect(taskService.listTasks()).toContainEqual({
    id: created.id,
    title: 'Draft release notes',
    completed: true,
  })

  taskService.renameTask(created.id, 'Publish release notes')

  expect(taskService.listTasks()).toContainEqual({
    id: created.id,
    title: 'Publish release notes',
    completed: true,
  })

  taskService.deleteTask(created.id)

  expect(taskService.listTasks()).not.toContainEqual(
    expect.objectContaining({ id: created.id }),
  )
})

test('GENERATED_TEST_CASE: subtask-9-1-chain-2 | rejects a mutation for a task deleted by the chain', () => {
  const created = taskService.addTask('Remove this task')
  taskService.deleteTask(created.id)

  expect(() => taskService.completeTask(created.id)).toThrow()
})
