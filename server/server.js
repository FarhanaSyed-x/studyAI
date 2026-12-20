const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing from .env");
}

const taskRoutes = require("./routes/taskRoutes");

const authRoutes = require("./routes/authRoutes");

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

// Day 10 Health Check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "StudyAI Backend Running"
    });
});

// Day 12 Authentication Routes
app.use("/api/auth", authRoutes);

// Protected Task Routes
app.use("/api/tasks", taskRoutes);

// 404 Handler
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});