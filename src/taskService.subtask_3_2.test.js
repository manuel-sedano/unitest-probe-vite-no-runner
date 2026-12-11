import { describe, expect, it, vi } from 'vitest';
async function initializeTaskService() {
    vi.resetModules();
    return import('./taskService');
}
describe('taskService listing (subtask-3-2)', () => {
    it('GENERATED_TEST_CASE: subtask-3-2-01 | returns an empty list before tasks are added', async () => {
        const taskService = await initializeTaskService();
        expect(taskService.listTasks()).toEqual([]);
    });
    it('GENERATED_TEST_CASE: subtask-3-2-02 | lists exactly every added task with creation defaults', async () => {
        const taskService = await initializeTaskService();
        const titles = ['Write outline', 'Buy groceries', 'Call dentist'];
        titles.forEach((title) => taskService.createTask(title));
        const tasks = taskService.listTasks();
        expect(tasks).toHaveLength(titles.length);
        expect(tasks).toEqual(titles.map((title) => ({
            id: expect.any(String),
            title,
            completed: false,
        })));
        tasks.forEach((task) => expect(task.id).not.toHaveLength(0));
    });
    it('GENERATED_TEST_CASE: subtask-3-2-03 | preserves deliberately non-alphabetical insertion order', async () => {
        const taskService = await initializeTaskService();
        const firstTask = taskService.createTask('Zebra task');
        const secondTask = taskService.createTask('Apple task');
        const thirdTask = taskService.createTask('Middle task');
        expect(taskService.listTasks().map(({ id, title }) => ({ id, title }))).toEqual([
            { id: firstTask.id, title: 'Zebra task' },
            { id: secondTask.id, title: 'Apple task' },
            { id: thirdTask.id, title: 'Middle task' },
        ]);
    });
});
