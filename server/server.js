const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3000;

const path = require('path');

app.use(cors());
app.use(bodyParser.json());
// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// --- API Routes ---

// GET all tasks
app.get('/api/tasks', (req, res) => {
    const sql = "SELECT * FROM tasks ORDER BY position ASC";
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": rows
        });
    });
});

// POST (Create) a task
app.post('/api/tasks', (req, res) => {
    const { id, content, column, createdAt, position } = req.body;
    const sql = 'INSERT INTO tasks (id, content, column, createdAt, position) VALUES (?,?,?,?,?)';
    const params = [id, content, column, createdAt, position || 0];

    db.run(sql, params, function (err) {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": req.body
        });
    });
});

// PUT (Update) a task (Move, Edit)
app.put('/api/tasks/:id', (req, res) => {
    const { content, column, position } = req.body;
    const sql = `UPDATE tasks SET 
                 content = COALESCE(?, content), 
                 column = COALESCE(?, column), 
                 position = COALESCE(?, position) 
                 WHERE id = ?`;
    const params = [content, column, position, req.params.id];

    db.run(sql, params, function (err) {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "changes": this.changes
        });
    });
});

// DELETE a task
app.delete('/api/tasks/:id', (req, res) => {
    const sql = 'DELETE FROM tasks WHERE id = ?';
    db.run(sql, req.params.id, function (err) {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({ "message": "deleted", changes: this.changes });
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
