const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const taskRoutes = require("./routes/taskRoutes");

const logger = require("./middleware/logger");

const {
    notFound,
    errorHandler
} = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// Health check from Day 10
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "StudyAI Backend Running"
    });
});

// Task API routes
app.use("/api/tasks", taskRoutes);

// 404 handler
app.use(notFound);

// Global error handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});