import Task from '../models/taskSchema.js'

// Create a new task
export const createTask = async (req, res) => {
    try {
        const { title, description } = req.body;
        const task = await Task.create({
            userId: req.userId,  // comes from middleware
            title,
            description
        });
        res.status(201).json(task);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get all tasks for logged-in user
export const getTask = async (req, res) => {
    try {
        const tasks = await Task.find({ userId: req.userId });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update a task
export const updateTask = async (req, res) => {
    try {
        const { title, description, isDone } = req.body;
        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, userId: req.userId },
            { title, description, isDone },
            { new: true }
        );
        if (!task) return res.status(404).json({ message: "Task not found" });
        res.json(task);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete a task
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.userId });
        if (!task) return res.status(404).json({ message: "Task not found" });
        res.json({ message: "Task deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
