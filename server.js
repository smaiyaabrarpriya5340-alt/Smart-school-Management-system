const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('.'));

// MySQL Connection Configuration
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Add your MySQL password here
    database: 'school_management'
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// ==================== USER ROUTES ====================

// Login
app.post('/api/login', (req, res) => {
    const { email, password, role } = req.body;
    const query = 'SELECT * FROM users WHERE email = ? AND password = ? AND role = ?';
    
    db.query(query, [email, password, role], (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (results.length > 0) {
            res.json({ success: true, user: results[0] });
        } else {
            res.json({ success: false, message: 'Invalid credentials' });
        }
    });
});

// Register Student
app.post('/api/register', (req, res) => {
    const { id, name, email, password, studentClass, section } = req.body;
    
    // Check if email or ID exists
    db.query('SELECT * FROM users WHERE email = ? OR id = ?', [email, id], (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (results.length > 0) {
            res.json({ success: false, message: 'Email or ID already exists' });
            return;
        }
        
        // Insert into users table
        db.query('INSERT INTO users (id, name, email, password, role) VALUES (?, ?, ?, ?, ?)',
            [id, name, email, password, 'student'], (err) => {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                
                // Insert into students table
                db.query('INSERT INTO students (id, name, email, class, section) VALUES (?, ?, ?, ?, ?)',
                    [id, name, email, studentClass, section], (err) => {
                        if (err) {
                            res.status(500).json({ error: err.message });
                            return;
                        }
                        res.json({ success: true, message: 'Registration successful' });
                    });
            });
    });
});

// ==================== STUDENTS ROUTES ====================

// Get all students
app.get('/api/students', (req, res) => {
    const { classFilter, sectionFilter, semesterFilter } = req.query;
    let query = 'SELECT * FROM students WHERE 1=1';
    const params = [];
    
    if (classFilter) {
        query += ' AND class = ?';
        params.push(classFilter);
    }
    if (sectionFilter) {
        query += ' AND section = ?';
        params.push(sectionFilter);
    }
    if (semesterFilter) {
        query += ' AND semester = ?';
        params.push(semesterFilter);
    }
    
    db.query(query, params, (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(results);
    });
});

// Add student
app.post('/api/students', (req, res) => {
    const { id, name, email, password, studentClass, section } = req.body;
    
    // Check if exists
    db.query('SELECT * FROM users WHERE email = ? OR id = ?', [email, id], (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (results.length > 0) {
            res.json({ success: false, message: 'Email or Student ID already exists' });
            return;
        }
        
        // Insert user
        db.query('INSERT INTO users (id, name, email, password, role) VALUES (?, ?, ?, ?, ?)',
            [id, name, email, password, 'student'], (err) => {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                
                // Insert student
                db.query('INSERT INTO students (id, name, email, class, section) VALUES (?, ?, ?, ?, ?)',
                    [id, name, email, studentClass, section], (err) => {
                        if (err) {
                            res.status(500).json({ error: err.message });
                            return;
                        }
                        res.json({ success: true, message: 'Student added successfully' });
                    });
            });
    });
});

// Delete student
app.delete('/api/students/:id', (req, res) => {
    const { id } = req.params;
    
    db.query('DELETE FROM students WHERE id = ?', [id], (err) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        db.query('DELETE FROM users WHERE id = ?', [id], (err) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ success: true, message: 'Student deleted successfully' });
        });
    });
});

// ==================== TEACHERS ROUTES ====================

// Get all teachers
app.get('/api/teachers', (req, res) => {
    const { subjectFilter } = req.query;
    let query = 'SELECT * FROM teachers WHERE 1=1';
    const params = [];
    
    if (subjectFilter) {
        query += ' AND subject = ?';
        params.push(subjectFilter);
    }
    
    db.query(query, params, (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(results);
    });
});

// Add teacher
app.post('/api/teachers', (req, res) => {
    const { id, name, email, password, subject, classes } = req.body;
    
    db.query('SELECT * FROM users WHERE email = ? OR id = ?', [email, id], (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (results.length > 0) {
            res.json({ success: false, message: 'Email or Teacher ID already exists' });
            return;
        }
        
        db.query('INSERT INTO users (id, name, email, password, role) VALUES (?, ?, ?, ?, ?)',
            [id, name, email, password, 'teacher'], (err) => {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                
                db.query('INSERT INTO teachers (id, name, email, subject, classes) VALUES (?, ?, ?, ?, ?)',
                    [id, name, email, subject, JSON.stringify(classes)], (err) => {
                        if (err) {
                            res.status(500).json({ error: err.message });
                            return;
                        }
                        res.json({ success: true, message: 'Teacher added successfully' });
                    });
            });
    });
});

// Delete teacher
app.delete('/api/teachers/:id', (req, res) => {
    const { id } = req.params;
    
    db.query('DELETE FROM teachers WHERE id = ?', [id], (err) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        db.query('DELETE FROM users WHERE id = ?', [id], (err) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ success: true, message: 'Teacher deleted successfully' });
        });
    });
});

// ==================== COURSES ROUTES ====================

// Get all courses
app.get('/api/courses', (req, res) => {
    const { semesterFilter } = req.query;
    let query = 'SELECT * FROM courses WHERE 1=1';
    const params = [];
    
    if (semesterFilter) {
        query += ' AND semester = ?';
        params.push(semesterFilter);
    }
    
    query += ' ORDER BY semester, code';
    
    db.query(query, params, (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(results);
    });
});

// Add course
app.post('/api/courses', (req, res) => {
    const { code, title, type, prerequisite, credits, semester } = req.body;
    
    db.query('SELECT * FROM courses WHERE code = ?', [code], (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (results.length > 0) {
            res.json({ success: false, message: 'Course code already exists' });
            return;
        }
        
        db.query('INSERT INTO courses (code, title, type, prerequisite, credits, semester) VALUES (?, ?, ?, ?, ?, ?)',
            [code, title, type, prerequisite || '', credits, semester], (err, result) => {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                res.json({ success: true, message: 'Course added successfully', id: result.insertId });
            });
    });
});

// Update course
app.put('/api/courses/:id', (req, res) => {
    const { id } = req.params;
    const { code, title, type, prerequisite, credits, semester } = req.body;
    
    db.query('UPDATE courses SET code = ?, title = ?, type = ?, prerequisite = ?, credits = ?, semester = ? WHERE id = ?',
        [code, title, type, prerequisite || '', credits, semester, id], (err) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ success: true, message: 'Course updated successfully' });
        });
});

// Delete course
app.delete('/api/courses/:id', (req, res) => {
    const { id } = req.params;
    
    db.query('DELETE FROM courses WHERE id = ?', [id], (err) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ success: true, message: 'Course deleted successfully' });
    });
});

// ==================== ATTENDANCE ROUTES ====================

// Get attendance
app.get('/api/attendance', (req, res) => {
    const { classFilter, sectionFilter, date, studentId } = req.query;
    let query = 'SELECT a.*, s.name, s.class, s.section FROM attendance a JOIN students s ON a.student_id = s.id WHERE 1=1';
    const params = [];
    
    if (classFilter) {
        query += ' AND s.class = ?';
        params.push(classFilter);
    }
    if (sectionFilter) {
        query += ' AND s.section = ?';
        params.push(sectionFilter);
    }
    if (date) {
        query += ' AND a.date = ?';
        params.push(date);
    }
    if (studentId) {
        query += ' AND a.student_id = ?';
        params.push(studentId);
    }
    
    db.query(query, params, (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(results);
    });
});

// Mark attendance
app.post('/api/attendance', (req, res) => {
    const { studentId, date, status } = req.body;
    
    // Check if record exists
    db.query('SELECT * FROM attendance WHERE student_id = ? AND date = ?', [studentId, date], (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        
        if (results.length > 0) {
            // Update existing
            db.query('UPDATE attendance SET status = ? WHERE student_id = ? AND date = ?',
                [status, studentId, date], (err) => {
                    if (err) {
                        res.status(500).json({ error: err.message });
                        return;
                    }
                    res.json({ success: true, message: 'Attendance updated' });
                });
        } else {
            // Insert new
            db.query('INSERT INTO attendance (student_id, date, status) VALUES (?, ?, ?)',
                [studentId, date, status], (err) => {
                    if (err) {
                        res.status(500).json({ error: err.message });
                        return;
                    }
                    res.json({ success: true, message: 'Attendance marked' });
                });
        }
    });
});

// ==================== STATISTICS ROUTES ====================

// Get dashboard stats
app.get('/api/stats', (req, res) => {
    const stats = {};
    
    db.query('SELECT COUNT(*) as count FROM students', (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        stats.totalStudents = results[0].count;
        
        db.query('SELECT COUNT(*) as count FROM teachers', (err, results) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            stats.totalTeachers = results[0].count;
            
            db.query('SELECT COUNT(*) as count, SUM(credits) as totalCredits FROM courses', (err, results) => {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                stats.totalCourses = results[0].count;
                stats.totalCredits = results[0].totalCredits || 0;
                
                // Today's attendance
                const today = new Date().toISOString().split('T')[0];
                db.query('SELECT COUNT(*) as present FROM attendance WHERE date = ? AND status = ?',
                    [today, 'Present'], (err, results) => {
                        if (err) {
                            res.status(500).json({ error: err.message });
                            return;
                        }
                        const presentToday = results[0].present;
                        stats.todayAttendance = stats.totalStudents > 0 
                            ? Math.round((presentToday / stats.totalStudents) * 100) 
                            : 0;
                        
                        res.json(stats);
                    });
            });
        });
    });
});

// ==================== SETTINGS ROUTES ====================

// Get settings
app.get('/api/settings', (req, res) => {
    db.query('SELECT * FROM settings LIMIT 1', (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(results[0] || {});
    });
});

// Update settings
app.put('/api/settings', (req, res) => {
    const { schoolName, schoolEmail, academicYear, currentSemester } = req.body;
    
    db.query('SELECT * FROM settings LIMIT 1', (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        
        if (results.length > 0) {
            db.query('UPDATE settings SET school_name = ?, school_email = ?, academic_year = ?, current_semester = ?',
                [schoolName, schoolEmail, academicYear, currentSemester], (err) => {
                    if (err) {
                        res.status(500).json({ error: err.message });
                        return;
                    }
                    res.json({ success: true, message: 'Settings updated' });
                });
        } else {
            db.query('INSERT INTO settings (school_name, school_email, academic_year, current_semester) VALUES (?, ?, ?, ?)',
                [schoolName, schoolEmail, academicYear, currentSemester], (err) => {
                    if (err) {
                        res.status(500).json({ error: err.message });
                        return;
                    }
                    res.json({ success: true, message: 'Settings created' });
                });
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
