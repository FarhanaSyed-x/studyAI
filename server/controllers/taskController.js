const db = require("../data/database");

// GET /api/tasks
const getAllTasks = (req, res, next) => {
    try {
        const { status, priority, sortBy, order = "asc" } = req.query;

        let tasks = db.getAllTasks({ status, priority });

        if (sortBy === "date" || sortBy === "dueDate") {
            tasks = [...tasks].sort((a, b) => {
                const dateA = new Date(a.dueDate).getTime();
                const dateB = new Date(b.dueDate).getTime();

                const aTime = Number.isNaN(dateA) ? Infinity : dateA;
                const bTime = Number.isNaN(dateB) ? Infinity : dateB;

                return order === "desc"
                    ? bTime - aTime
                    : aTime - bTime;
            });
        }

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/tasks/:id
const getTaskById = (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const task = db.getTask(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// POST /api/tasks
const createTask = (req, res, next) => {
    try {
        const { title, subject, priority, status, dueDate } = req.body;

        const existingTasks = db.getAllTasks();

        const newId =
            Math.max(0, ...existingTasks.map(task => Number(task.id) || 0)) + 1;

        const newTask = {
            id: newId,
            title: title.trim(),
            subject: subject.trim(),
            priority: priority || "medium",
            status: status || "pending",
            dueDate: dueDate || null
        };

        const createdTask = db.addTask(newTask);

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: createdTask
        });
    } catch (error) {
        next(error);
    }
};

// PUT /api/tasks/:id
const updateTask = (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const task = db.getTask(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        const allowedFields = [
            "title",
            "subject",
            "priority",
            "status",
            "dueDate"
        ];

        const updates = {};

        allowedFields.forEach(field => {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        });

        if (updates.title) updates.title = updates.title.trim();
        if (updates.subject) updates.subject = updates.subject.trim();

        const updatedTask = db.updateTask(id, updates);

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: updatedTask
        });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/tasks/:id
const deleteTask = (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const task = db.getTask(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        db.deleteTask(id);

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};