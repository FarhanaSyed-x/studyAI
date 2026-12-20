const db = require("../data/database");

const getUserTasks = (userId) => {
    return db.getAllTasks().filter(
        task => task.userId === userId
    );
};

const findOwnedTask = (id, userId) => {
    return db.getTask(id);
};

const getOwnedTask = (id, userId) => {
    const task = findOwnedTask(id, userId);

    return task && task.userId === userId
        ? task
        : undefined;
};

const parseTaskId = (value) => {
    const id = Number(value);

    return Number.isSafeInteger(id) && id > 0
        ? id
        : null;
};

// GET ALL TASKS
const getAllTasks = (req, res, next) => {
    try {
        const {
            status,
            priority,
            sortBy,
            order = "asc"
        } = req.query;

        let tasks = getUserTasks(req.user.id);

        if (status) {
            tasks = tasks.filter(
                task => task.status === status
            );
        }

        if (priority) {
            tasks = tasks.filter(
                task => task.priority === priority
            );
        }

        if (sortBy === "date" || sortBy === "dueDate") {
            tasks = [...tasks].sort((a, b) => {
                const aTime = a.dueDate
                    ? new Date(a.dueDate).getTime()
                    : Infinity;

                const bTime = b.dueDate
                    ? new Date(b.dueDate).getTime()
                    : Infinity;

                const first = Number.isNaN(aTime)
                    ? Infinity
                    : aTime;

                const second = Number.isNaN(bTime)
                    ? Infinity
                    : bTime;

                return first - second;
            });

            if (order === "desc") {
                tasks.reverse();
            }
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

// GET ONE TASK
const getTaskById = (req, res, next) => {
    try {
        const id = parseTaskId(req.params.id);

        const task = id === null
            ? undefined
            : getOwnedTask(id, req.user.id);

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

// CREATE TASK
const createTask = (req, res, next) => {
    try {
        const {
            title,
            subject,
            priority,
            status,
            dueDate
        } = req.body;

        const allTasks = db.getAllTasks();

        const newId = Math.max(
            0,
            ...allTasks.map(task => Number(task.id) || 0)
        ) + 1;

        const task = {
            id: newId,
            userId: req.user.id,
            title: title.trim(),
            subject: subject.trim(),
            priority: priority || "medium",
            status: status || "pending",
            dueDate: dueDate || null
        };

        const createdTask = db.addTask(task);

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: createdTask
        });

    } catch (error) {
        next(error);
    }
};

// UPDATE TASK
const updateTask = (req, res, next) => {
    try {
        const id = parseTaskId(req.params.id);

        const task = id === null
            ? undefined
            : getOwnedTask(id, req.user.id);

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
            if (
                Object.prototype.hasOwnProperty.call(
                    req.body,
                    field
                )
            ) {
                updates[field] = req.body[field];
            }
        });

        if (updates.title) {
            updates.title = updates.title.trim();
        }

        if (updates.subject) {
            updates.subject = updates.subject.trim();
        }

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

// DELETE TASK
const deleteTask = (req, res, next) => {
    try {
        const id = parseTaskId(req.params.id);

        const task = id === null
            ? undefined
            : getOwnedTask(id, req.user.id);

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