import { expect, test } from 'vitest'

import { createTask } from './taskService.ts'

test('subtask-2-1-TC-01: creates a task with a normal title', () => {
  // GENERATED_TEST_CASE: subtask-2-1-TC-01 | Create a task with a normal title
  const task = createTask('Buy milk')

  expect(task).toMatchObject({
    title: 'Buy milk',
    completed: false,
  })
  expect(task.id).toEqual(expect.any(String))
  expect(task.id).not.toHaveLength(0)
})

test('subtask-2-1-TC-02: creates multiple tasks with unique IDs', () => {
  // GENERATED_TEST_CASE: subtask-2-1-TC-02 | Create multiple tasks
  const firstTask = createTask('Buy milk')
  const secondTask = createTask('Walk the dog')

  expect(firstTask).toMatchObject({ title: 'Buy milk', completed: false })
  expect(secondTask).toMatchObject({ title: 'Walk the dog', completed: false })
  expect(firstTask.id).toEqual(expect.any(String))
  expect(secondTask.id).toEqual(expect.any(String))
  expect(firstTask.id).not.toHaveLength(0)
  expect(secondTask.id).not.toHaveLength(0)
  expect(firstTask.id).not.toBe(secondTask.id)
})

test('subtask-2-1-TC-03: rejects empty and whitespace-only titles', () => {
  // GENERATED_TEST_CASE: subtask-2-1-TC-03 | Reject invalid blank creation titles
  expect(() => createTask('')).toThrow()
  expect(() => createTask('   ')).toThrow()
})
