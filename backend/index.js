const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET_KEY = "myKey";

const users = [{ id: 1, username: "admin", password: "1234" }];

let tasks = [
    { id: 1, title: "Learn Angular", completed: false },
];

/* Login */
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const user = users.find(
        (u) => u.username === username && u.password === password
    );

    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id }, SECRET_KEY, { expiresIn: "1h" });

    res.json({ token });
});

/* Middleware Auth */
function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) return res.status(401).json({ message: "No token" });

    const token = authHeader.split(" ")[1];

    try {
        jwt.verify(token, SECRET_KEY);
        next();
    } catch {
        res.status(401).json({ message: "Invalid token" });
    }
}

/* CRUD Tasks */
app.get("/tasks", authMiddleware, (req, res) => {
    res.json(tasks);
});

app.post("/tasks", authMiddleware, (req, res) => {
    const newTask = {
        id: tasks.length + 1,
        title: req.body.title,
        completed: false,
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.put("/tasks/:id", authMiddleware, (req, res) => {
    const task = tasks.find((t) => t.id == req.params.id);

    if (!task) return res.status(404).json({ message: "Task not found" });

    task.title = req.body.title ?? task.title;
    task.completed = req.body.completed ?? task.completed;

    res.json(task);
});

app.delete("/tasks/:id", authMiddleware, (req, res) => {
    tasks = tasks.filter((t) => t.id != req.params.id);
    res.json({ message: "Task deleted" });
});

app.listen(3000, () => console.log("Server running on port 3000"));
