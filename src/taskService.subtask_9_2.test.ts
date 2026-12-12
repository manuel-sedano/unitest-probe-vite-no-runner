import { expect, test } from 'vitest'
import {
  addTask,
  completeTask,
  deleteTask,
  listTasks,
  renameTask,
} from './taskService'

test('GENERATED_TEST_CASE: subtask-9-2-01 | preserves task identity through the chained lifecycle and removes it on deletion', () => {
  const created = addTask('Draft project plan')

  expect(created.id).not.toBe('')
  expect(created.completed).toBe(false)
  expect(listTasks()).toContainEqual(created)

  renameTask(created.id, 'Publish project plan')
  completeTask(created.id)

  expect(listTasks()).toContainEqual({
    id: created.id,
    title: 'Publish project plan',
    completed: true,
  })

  deleteTask(created.id)

  expect(listTasks()).not.toContainEqual(expect.objectContaining({ id: created.id }))
})

test('GENERATED_TEST_CASE: subtask-9-2-02 | leaves existing tasks unchanged after an unknown-ID mutation fails', () => {
  const first = addTask('Confirm venue')
  const second = addTask('Invite speakers')
  completeTask(first.id)

  expect(() => completeTask('unknown-task-id-for-integrity-check')).toThrow(
    'Unknown task id: unknown-task-id-for-integrity-check',
  )

  const tasksAfterFailure = listTasks()
  expect(tasksAfterFailure).toContainEqual({
    id: first.id,
    title: 'Confirm venue',
    completed: true,
  })
  expect(tasksAfterFailure).toContainEqual({
    id: second.id,
    title: 'Invite speakers',
    completed: false,
  })

  deleteTask(first.id)
  deleteTask(second.id)
})

test('GENERATED_TEST_CASE: subtask-9-2-03 | rejects blank creation and rename without changing the collection', () => {
  const task = addTask('Prepare budget')
  const collectionSizeBeforeFailures = listTasks().length

  expect(() => addTask('   ')).toThrow('Task title must not be blank')
  expect(() => renameTask(task.id, '\t')).toThrow('Task title must not be blank')

  const tasksAfterFailures = listTasks()
  expect(tasksAfterFailures).toHaveLength(collectionSizeBeforeFailures)
  expect(tasksAfterFailures).toContainEqual({
    id: task.id,
    title: 'Prepare budget',
    completed: false,
  })

  deleteTask(task.id)
})
