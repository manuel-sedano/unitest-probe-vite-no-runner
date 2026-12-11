import { describe, expect, it } from 'vitest';
import { createTask } from './taskService.ts';
describe('taskService createTask (subtask-10-2)', () => {
    it('task-10-2-01: creates a task with its supplied title and default completion state', () => {
        const title = 'Buy groceries';
        const task = createTask(title);
        expect(task).toEqual({
            id: expect.any(String),
            title,
            completed: false,
        });
        expect(task.id).not.toHaveLength(0);
    });
    it('task-10-2-02: rejects empty and whitespace-only titles explicitly', () => {
        expect(() => createTask('')).toThrow();
        expect(() => createTask('   ')).toThrow();
    });
});
