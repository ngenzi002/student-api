const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const db = require("./db.js");
const authRoutes = require('./routes/auth.js');

const app = express();
const port = 3000;

const allowedOrigins = [
    "http://localhost:3000",
    "http://localhost:5173"
];

// Middleware
app.use(cors({
    origin: allowedOrigins,
    methods: ["GET","POST","PUT","DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Session middleware
app.use(session({
    secret: 'your-secret-key', // Change this to a strong random string
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: false, // Set to true if using HTTPS
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24 // 24 hours
    }
}));

// Auth routes
app.use('/auth', authRoutes);

// Middleware to check if user is authenticated
const isAuthenticated = (req, res, next) => {
    if (req.session.userId) {
        next();
    } else {
        res.status(401).json({ error: "Unauthorized" });
    }
};

// GET current user
app.get('/me', isAuthenticated, (req, res) => {
    db.query(
        'SELECT id, username, email FROM users WHERE id = ?',
        [req.session.userId],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (results.length === 0) {
                return res.status(404).json({ error: "User not found" });
            }
            res.json(results[0]);
        }
    );
});

let students = [
    { id: 1, name: "Cian" },
    { id: 2, name: "Mian" }
];

// CREATE student (saved to DB)
app.post('/student', isAuthenticated, (req, res) => {
    const { first_name, last_name, date_of_birth, gender, enroll_date, class_id } = req.body;

    db.query(
        'INSERT INTO students(first_name, last_name, date_of_birth, gender, enroll_date, class_id) VALUES (?,?,?,?,?,?)',
        [first_name, last_name, date_of_birth, gender, enroll_date, class_id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({ id: result.insertId, first_name, last_name, date_of_birth, gender, enroll_date, class_id});
        }
    );
});

// GET all students
app.get('/students', isAuthenticated, (req, res) => {
    db.query(
        'SELECT * FROM students',
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json(results);
        }
    );
});

// GET student by ID
app.get('/students/:id', isAuthenticated, (req, res) => {
    const { id } = req.params;
    
    db.query(
        'SELECT * FROM students WHERE id = ?',
        [id],
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (results.length === 0) {
                return res.status(404).json({ error: "Student not found" });
            }
            res.json(results[0]);
        }
    );
});

// UPDATE student
app.put('/students/:id', isAuthenticated, (req, res) => {
    const { id } = req.params;
    const { first_name, last_name, date_of_birth, gender, enroll_date, class_id } = req.body;

    db.query(
        'UPDATE students SET first_name=?, last_name=?, date_of_birth=?, gender=?, enroll_date=?, class_id=? WHERE id=?',
        [first_name, last_name, date_of_birth, gender, enroll_date, class_id, id],
        (err) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({ message: "Student updated successfully" });
        }
    );
});

// DELETE student
app.delete('/students/:id', isAuthenticated, (req, res) => {
    const { id } = req.params;
    
    db.query(
        'DELETE FROM students WHERE id = ?',
        [id],
        (err) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({ message: "Student deleted successfully" });
        }
    );
});

app.listen(port, () => {
    console.log('App listening on port ' + port);
});