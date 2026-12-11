import { expect, test } from 'vitest';
import { createTask } from './taskService';
test('subtask-10-1-TC-01: resolves the colocated task service module', () => {
    const task = createTask('Module resolution check');
    expect(task.title).toBe('Module resolution check');
});
test('subtask-10-1-TC-02: creates a task with its required defaults', () => {
    const task = createTask('Buy groceries');
    expect(task).toMatchObject({
        title: 'Buy groceries',
        completed: false,
    });
    expect(task.id).toEqual(expect.any(String));
    expect(task.id.trim()).not.toBe('');
});
test('subtask-10-1-TC-03: rejects blank and whitespace-only task titles', () => {
    for (const title of ['', '   ', '\t\n']) {
        expect(() => createTask(title)).toThrow();
    }
});
