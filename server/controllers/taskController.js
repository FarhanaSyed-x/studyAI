const mongoose = require("mongoose");

const Task = require("../models/Task");

const validId = (id) => mongoose.isValidObjectId(id);

const allowedFields = [
    "title",
    "subject",
    "status",
    "priority",
    "dueDate"
];

// GET ALL TASKS
const getAllTasks = async (req, res, next) => {
    try {
        const {
            status,
            priority,
            sortBy = "createdAt",
            order = "desc"
        } = req.query;

        const page = Number(req.query.page ?? 1);
        const limit = Number(req.query.limit ?? 10);

        if (
            !Number.isSafeInteger(page) ||
            !Number.isSafeInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Page must be positive and limit must be between 1 and 100"
            });
        }

        const query = {
            userId: req.user._id
        };

        if (status) {
            query.status = status;
        }

        if (priority) {
            query.priority = priority;
        }

        const sortFields = {
            date: "dueDate",
            dueDate: "dueDate",
            createdAt: "createdAt",
            title: "title",
            priority: "priority"
        };

        const sortField = sortFields[sortBy];

        if (!sortField || !["asc", "desc"].includes(order)) {
            return res.status(400).json({
                success: false,
                message: "Invalid sorting parameters"
            });
        }

        const skip = (page - 1) * limit;

        const [tasks, totalTasks] = await Promise.all([
            Task.find(query)
                .sort({
                    [sortField]: order === "asc" ? 1 : -1,
                    _id: 1
                })
                .skip(skip)
                .limit(limit),

            Task.countDocuments(query)
        ]);

        res.status(200).json({
            success: true,
            count: tasks.length,
            totalTasks,
            currentPage: page,
            totalPages: Math.ceil(totalTasks / limit),
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};

// GET TASK BY ID
const getTaskById = async (req, res, next) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            userId: req.user._id
        });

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
const createTask = async (req, res, next) => {
    try {
        const data = {};

        allowedFields.forEach(field => {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                data[field] = req.body[field];
            }
        });

        const task = await Task.create({
            ...data,
            userId: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// UPDATE TASK
const updateTask = async (req, res, next) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        const updates = {};

        allowedFields.forEach(field => {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        });

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user._id
            },
            {
                $set: updates
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// DELETE TASK
const deleteTask = async (req, res, next) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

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