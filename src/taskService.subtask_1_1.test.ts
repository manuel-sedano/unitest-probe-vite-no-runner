import { describe, expect, it } from 'vitest'

import { createTask, type Task } from './taskService'

describe('task model (subtask-1-1)', () => {
  it('subtask-1-1-TC-01 creates a record with its title, identity, and incomplete default', () => {
    // GENERATED_TEST_CASE: subtask-1-1-TC-01 | Create a task with a representative title through createTask
    const task = createTask('Buy groceries')

    expect(task.title).toBe('Buy groceries')
    expect(task.id).toEqual(expect.any(String))
    expect(task.id).not.toHaveLength(0)
    expect(task.completed).toBe(false)
  })

  it('subtask-1-1-TC-02 gives each created task the complete independent Task shape', () => {
    // GENERATED_TEST_CASE: subtask-1-1-TC-02 | Create multiple tasks with distinct titles
    const firstTask = createTask('Plan trip')
    const secondTask = createTask('Book hotel')
    const tasks: Task[] = [firstTask, secondTask]

    expect(firstTask).not.toBe(secondTask)
    expect(firstTask.id).not.toBe(secondTask.id)

    for (const task of tasks) {
      expect(Object.keys(task).sort()).toEqual(['completed', 'id', 'title'])
      expect(task.id).toEqual(expect.any(String))
      expect(task.id).not.toHaveLength(0)
      expect(task.completed).toBe(false)
    }

    expect(tasks.map((task) => task.title)).toEqual(['Plan trip', 'Book hotel'])
  })
})
