import { afterEach, describe, expect, it, vi } from 'vitest'
import { createTask } from './taskService'

describe('createTask (subtask-2-1)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  // GENERATED_TEST_CASE: subtask-2-1-TC-01 | Create a task with a normal title using a deterministic crypto.randomUUID mock
  it('subtask-2-1-TC-01 creates a task with its generated id and supplied title', () => {
    vi.spyOn(crypto, 'randomUUID').mockReturnValue('00000000-0000-4000-8000-000000000001')

    const task = createTask('Buy groceries')

    expect(task).toEqual({
      id: '00000000-0000-4000-8000-000000000001',
      title: 'Buy groceries',
      completed: false,
    })
  })

  // GENERATED_TEST_CASE: subtask-2-1-TC-02 | Create multiple tasks with sequential mocked UUID values
  it('subtask-2-1-TC-02 gives each created task its distinct sequential generated id', () => {
    vi.spyOn(crypto, 'randomUUID')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000002')
      .mockReturnValueOnce('00000000-0000-4000-8000-000000000003')

    const firstTask = createTask('First task')
    const secondTask = createTask('Second task')

    expect(firstTask).toEqual({
      id: '00000000-0000-4000-8000-000000000002',
      title: 'First task',
      completed: false,
    })
    expect(secondTask).toEqual({
      id: '00000000-0000-4000-8000-000000000003',
      title: 'Second task',
      completed: false,
    })
    expect(firstTask.id).not.toBe(secondTask.id)
  })

  // GENERATED_TEST_CASE: subtask-2-1-TC-03 | Attempt creation with blank title values
  it('subtask-2-1-TC-03 rejects empty and whitespace-only titles', () => {
    const randomUUID = vi.spyOn(crypto, 'randomUUID')

    expect(() => createTask('')).toThrow()
    expect(() => createTask('   ')).toThrow()
    expect(randomUUID).not.toHaveBeenCalled()
  })
})
