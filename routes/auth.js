const express = require('express');
const bcryptjs = require('bcryptjs');
const db = require('../db.js');

const router = express.Router();

// Register endpoint
router.post('/register', async (req, res) => {
    const { username, email, password, confirmPassword } = req.body;

    // Validation
    if (!username || !email || !password || !confirmPassword) {
        return res.status(400).json({ error: "All fields are required" });
    }

    if (password !== confirmPassword) {
        return res.status(400).json({ error: "Passwords do not match" });
    }

    if (password.length < 6) {
        return res.status(400).json({ error: "Password must be at least 6 characters" });
    }

    try {
        // Check if user already exists
        db.query('SELECT email FROM users WHERE email = ?', [email], async (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (results.length > 0) {
                return res.status(409).json({ error: "Email is already in use" });
            }

            // Hash password
            const hashedPassword = await bcryptjs.hash(password, 8);

            // Insert user into database
            db.query('INSERT INTO users SET ?', { username, email, password: hashedPassword }, (err, results) => {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }

                // Create session
                req.session.userId = results.insertId;
                req.session.username = username;

                return res.status(201).json({ 
                    message: "User created and logged in successfully",
                    user: {
                        id: results.insertId,
                        username,
                        email
                    }
                });
            });
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

// Login endpoint
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
    }

    try {
        db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (results.length === 0 || !(await bcryptjs.compare(password, results[0].password))) {
                return res.status(401).json({ error: "Email or password is incorrect" });
            }

            const user = results[0];

            // Create session
            req.session.userId = user.id;
            req.session.username = user.username;

            return res.status(200).json({
                message: "Logged in successfully",
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email
                }
            });
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

// Logout endpoint
router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: "Failed to logout" });
        }

        res.clearCookie('connect.sid');
        return res.status(200).json({ message: "Logged out successfully" });
    });
});

// Check if user is logged in
router.get('/check', (req, res) => {
    if (req.session.userId) {
        db.query('SELECT id, username, email FROM users WHERE id = ?', [req.session.userId], (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (results.length === 0) {
                return res.status(404).json({ isAuthenticated: false });
            }
            return res.status(200).json({ 
                isAuthenticated: true, 
                user: results[0] 
            });
        });
    } else {
        return res.status(200).json({ isAuthenticated: false });
    }
});

module.exports = router;
