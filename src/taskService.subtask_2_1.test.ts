import { afterEach, describe, expect, it, vi } from 'vitest'
import { createTask } from './taskService'

describe('createTask (subtask-2-1)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('subtask-2-1-01: returns a created task with the generated ID, supplied title, and incomplete status', () => {
    vi.spyOn(globalThis.crypto, 'randomUUID').mockReturnValue('11111111-1111-4111-8111-111111111111')

    const task = createTask('Buy groceries')

    expect(task).toEqual({
      id: '11111111-1111-4111-8111-111111111111',
      title: 'Buy groceries',
      completed: false,
    })
  })

  it('subtask-2-1-02: gives separately created tasks distinct non-empty generated IDs and their own titles', () => {
    vi.spyOn(globalThis.crypto, 'randomUUID')
      .mockReturnValueOnce('22222222-2222-4222-8222-222222222222')
      .mockReturnValueOnce('33333333-3333-4333-8333-333333333333')

    const firstTask = createTask('First task')
    const secondTask = createTask('Second task')

    expect(firstTask.id).not.toBe('')
    expect(secondTask.id).not.toBe('')
    expect(firstTask.id).not.toBe(secondTask.id)
    expect(firstTask.title).toBe('First task')
    expect(secondTask.title).toBe('Second task')
  })

  it('subtask-2-1-03: rejects empty and whitespace-only titles', () => {
    expect(() => createTask('')).toThrow()
    expect(() => createTask('   \t\n')).toThrow()
  })
})
