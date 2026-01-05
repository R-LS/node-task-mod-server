import * as taskService from '../services/taskService.js';

// Wrapper for async route handlers to catch errors
const asyncHandler = fn => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

export const getTasks = asyncHandler(async (req, res) => {
    const { complete } = req.query;
    let query = {};
    if (complete !== undefined) {
        query.complete = complete === 'true';
    }
    const tasks = await taskService.getAllTasks(query);
    res.json(tasks);
});

export const getTask = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const task = await taskService.getTaskById(id);
    if (!task) {
        return res.status(404).json({ error: `Task with ID ${id} not found` });
    }
    res.json(task);
});

export const createTask = asyncHandler(async (req, res) => {
    const { title, description, complete } = req.body;
    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }
    const newTask = await taskService.createTask({ title, description, complete });
    res.status(201).json(newTask);
});

export const updateTask = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { title, description, complete } = req.body;
    const updatedTask = await taskService.updateTask(id, { title, description, complete });
    if (!updatedTask) {
        return res.status(404).json({ error: `Task with ID ${id} not found` });
    }
    res.json(updatedTask);
});

export const deleteTask = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const wasDeleted = await taskService.deleteTask(id);
    if (!wasDeleted) {
        return res.status(404).json({ error: `Task with ID ${id} not found` });
    }
    res.json({ message: 'Task deleted successfully' });
});
