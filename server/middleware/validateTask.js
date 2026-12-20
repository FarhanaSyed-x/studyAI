const validStatuses = [
    "pending",
    "completed",
    "in progress",
    "in-progress"
];

const validPriorities = [
    "high",
    "medium",
    "low"
];

const validateTask = (req, res, next) => {
    const { title, subject, priority, status, dueDate } = req.body;

    // Require title and subject when creating a task.
    if (req.method === "POST") {
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        if (typeof subject !== "string" || !subject.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task subject is required"
            });
        }
    }

    // Validate supplied fields on both create and update.
    if (
        title !== undefined &&
        (typeof title !== "string" || !title.trim())
    ) {
        return res.status(400).json({
            success: false,
            message: "Title must be a non-empty string"
        });
    }

    if (
        subject !== undefined &&
        (typeof subject !== "string" || !subject.trim())
    ) {
        return res.status(400).json({
            success: false,
            message: "Subject must be a non-empty string"
        });
    }

    if (
        priority !== undefined &&
        !validPriorities.includes(priority)
    ) {
        return res.status(400).json({
            success: false,
            message: "Priority must be high, medium, or low"
        });
    }

    if (
        status !== undefined &&
        !validStatuses.includes(status)
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid task status"
        });
    }

    if (dueDate !== undefined && dueDate !== null) {
        const validFormat =
            typeof dueDate === "string" &&
            /^\d{4}-\d{2}-\d{2}$/.test(dueDate);

        const date = validFormat ? new Date(`${dueDate}T00:00:00Z`) : null;

        if (
            !validFormat ||
            Number.isNaN(date.getTime()) ||
            date.toISOString().slice(0, 10) !== dueDate
        ) {
            return res.status(400).json({
                success: false,
                message: "dueDate must be a valid YYYY-MM-DD date"
            });
        }
    }

    next();
};

module.exports = validateTask;