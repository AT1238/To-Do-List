const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Connect to SQLite database (creates file if not exists)
// Use process.execPath to ensure DB is created next to the executable, not inside snapshot
const isPkg = typeof process.pkg !== 'undefined';
const dbFolder = isPkg ? path.dirname(process.execPath) : __dirname;
const dbPath = path.resolve(dbFolder, 'kanban.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database ' + dbPath + ': ' + err.message);
    } else {
        console.log('Connected to the SQLite database.');
    }
});

// Initialize Schema
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY,
        content TEXT,
        column TEXT,
        createdAt TEXT,
        position INTEGER
    )`, (err) => {
        if (err) {
            console.error("Error creating table:", err.message);
        } else {
            console.log("Tasks table ready.");
        }
    });
});

module.exports = db;
