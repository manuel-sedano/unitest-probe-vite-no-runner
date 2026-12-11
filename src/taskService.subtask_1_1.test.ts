import { afterEach, describe, expect, it, vi } from 'vitest'
import { createTask } from './taskService'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('task model (subtask-1-1)', () => {
  it('subtask-1-1-T1: creates a task with its supplied title and generated UUID', () => {
    const generatedId = '123e4567-e89b-12d3-a456-426614174000'
    vi.spyOn(globalThis.crypto, 'randomUUID').mockReturnValue(generatedId)

    const task = createTask('Write unit tests')

    expect(task.title).toBe('Write unit tests')
    expect(task.id).toBe(generatedId)
    expect(task.id).not.toBe('')
  })

  it('subtask-1-1-T2: defaults a newly created task to incomplete', () => {
    vi.spyOn(globalThis.crypto, 'randomUUID').mockReturnValue('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa')

    const task = createTask('Review task model')

    expect(task.completed).toBe(false)
  })

  it('subtask-1-1-T3: uses each UUID generated for independently created tasks', () => {
    const firstGeneratedId = '11111111-1111-4111-8111-111111111111'
    const secondGeneratedId = '22222222-2222-4222-8222-222222222222'
    const randomUUID = vi
      .spyOn(globalThis.crypto, 'randomUUID')
      .mockReturnValueOnce(firstGeneratedId)
      .mockReturnValueOnce(secondGeneratedId)

    const firstTask = createTask('First task')
    const secondTask = createTask('Second task')

    expect(firstTask.id).toBe(firstGeneratedId)
    expect(firstTask.id).not.toBe('')
    expect(secondTask.id).toBe(secondGeneratedId)
    expect(secondTask.id).not.toBe('')
    expect(randomUUID).toHaveBeenCalledTimes(2)
  })
})
