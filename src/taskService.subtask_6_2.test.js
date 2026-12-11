import { beforeEach, describe, expect, it, vi } from 'vitest';
describe('taskService deletion (subtask-6-2)', () => {
    let service;
    beforeEach(async () => {
        vi.resetModules();
        service = await import('./taskService');
    });
    it('GENERATED_TEST_CASE: subtask-6-2-1 | removes a known task and shrinks the collection by exactly one', () => {
        const taskToDelete = service.createTask('Delete this task');
        const retainedTask = service.createTask('Keep this task');
        const countBeforeDeletion = service.listTasks().length;
        service.deleteTask(taskToDelete.id);
        const tasksAfterDeletion = service.listTasks();
        expect(tasksAfterDeletion).toHaveLength(countBeforeDeletion - 1);
        expect(tasksAfterDeletion.some((task) => task.id === taskToDelete.id)).toBe(false);
        expect(tasksAfterDeletion).toContainEqual(retainedTask);
    });
    it('GENERATED_TEST_CASE: subtask-6-2-2 | throws synchronously for an unknown ID without changing the collection', () => {
        service.createTask('Existing task');
        const countBeforeDeletion = service.listTasks().length;
        expect(() => service.deleteTask('unknown-task-id')).toThrow(/not found/i);
        expect(service.listTasks()).toHaveLength(countBeforeDeletion);
    });
});
