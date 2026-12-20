const express = require("express");

const router = express.Router();

const {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

const validateTask = require("../middleware/validateTask");

const protect = require("../middleware/auth");

// Protect every task route
router.use(protect);

router.get("/", getAllTasks);

router.get("/:id", getTaskById);

router.post("/", validateTask, createTask);

router.put("/:id", validateTask, updateTask);

router.delete("/:id", deleteTask);

module.exports = router;