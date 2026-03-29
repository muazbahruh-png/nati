const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Built-in body parsing

// Mock Database with Schema structure
let tasks = [
    { id: 1, title: "Database Schema Design", category: "Backend", status: "In Progress", priority: "High" },
    { id: 2, title: "Responsive Dashboard", category: "Frontend", status: "Todo", priority: "Medium" }
];

/**
 * @route   GET /api/tasks
 * @desc    Get all active tasks
 */
app.get('/api/tasks', (req, res) => {
    try {
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error });
    }
});

/**
 * @route   POST /api/tasks
 * @desc    Create a new task with validation
 */
app.post('/api/tasks', (req, res) => {
    const { title, category } = req.body;

    // Basic Validation (Security Best Practice)
    if (!title || !category) {
        return res.status(400).json({ message: "Title and Category are required" });
    }

    const newTask = {
        id: Date.now(),
        title: title.trim(),
        category,
        status: "Todo",
        priority: req.body.priority || "Medium",
        createdAt: new Date()
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`🚀 Production API ready at http://localhost:${PORT}`));