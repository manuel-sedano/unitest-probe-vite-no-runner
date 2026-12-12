import { describe, expect, it } from 'vitest'
import { createTask } from './taskService'

describe('taskService', () => {
  it('GENERATED_TEST_CASE: task-10-2-01 | creates a task with the supplied title, a non-empty ID, and an incomplete default', () => {
    const firstTask = createTask('Buy groceries')
    const secondTask = createTask('Write tests')

    expect(firstTask).toMatchObject({ title: 'Buy groceries', completed: false })
    expect(firstTask.id).toEqual(expect.any(String))
    expect(firstTask.id.length).toBeGreaterThan(0)
    expect(secondTask.id).not.toBe(firstTask.id)
  })

  it('GENERATED_TEST_CASE: task-10-2-02 | rejects blank and whitespace-only task titles with an explicit failure', () => {
    for (const title of ['', '   ']) {
      expect(() => createTask(title)).toThrow()
    }
  })
})
