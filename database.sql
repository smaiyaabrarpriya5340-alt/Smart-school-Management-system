-- =====================================================
-- Smart School Management System - MySQL Database Setup
-- =====================================================

-- Create Database
CREATE DATABASE IF NOT EXISTS school_management;
USE school_management;

-- =====================================================
-- USERS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'teacher', 'student') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- STUDENTS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS students (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    class VARCHAR(50) NOT NULL,
    section VARCHAR(10),
    semester VARCHAR(10) DEFAULT '1',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- TEACHERS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS teachers (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    subject VARCHAR(100) NOT NULL,
    classes JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id) REFERENCES users(id) ON DELETE CASCADE
);

-- =====================================================
-- COURSES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(20) UNIQUE NOT NULL,
    title VARCHAR(200) NOT NULL,
    type ENUM('Theory', 'Lab') NOT NULL,
    prerequisite VARCHAR(100) DEFAULT '',
    credits DECIMAL(4,2) NOT NULL,
    semester VARCHAR(10) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- ATTENDANCE TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(50) NOT NULL,
    date DATE NOT NULL,
    status ENUM('Present', 'Absent') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    UNIQUE KEY unique_attendance (student_id, date)
);

-- =====================================================
-- SETTINGS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    school_name VARCHAR(200) DEFAULT 'Smart School Management System',
    school_email VARCHAR(100) DEFAULT 'admin@school.com',
    academic_year VARCHAR(20) DEFAULT '2025-2026',
    current_semester VARCHAR(10) DEFAULT '1',
    semester_start DATE,
    semester_end DATE,
    email_notifications BOOLEAN DEFAULT TRUE,
    attendance_alerts BOOLEAN DEFAULT TRUE,
    system_updates BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- INSERT DEFAULT ADMIN USER
-- =====================================================
INSERT INTO users (id, name, email, password, role) VALUES
('admin001', 'Administrator', 'admin@school.com', 'admin123', 'admin')
ON DUPLICATE KEY UPDATE name = name;

-- =====================================================
-- INSERT DEFAULT TEACHER
-- =====================================================
INSERT INTO users (id, name, email, password, role) VALUES
('teacher001', 'Md.Abdullah Ibn Noor Teacher', 'teacher@school.com', 'teacher123', 'teacher')
ON DUPLICATE KEY UPDATE name = name;

INSERT INTO teachers (id, name, email, subject, classes) VALUES
('teacher001', 'Md.Abdullah Ibn Noor Teacher', 'teacher@school.com', 'WEB DEVELOPMENT', 
'[{"name": "Class A", "subject": "WEB DEVELOPMENT"}, {"name": "Class B", "subject": "SOFTWARE DEVELOPMENT"}]')
ON DUPLICATE KEY UPDATE name = name;

-- =====================================================
-- INSERT DEFAULT SETTINGS
-- =====================================================
INSERT INTO settings (school_name, school_email, academic_year, current_semester) VALUES
('Smart School Management System', 'admin@school.com', '2025-2026', '1')
ON DUPLICATE KEY UPDATE school_name = school_name;

-- =====================================================
-- INSERT 1ST SEMESTER COURSES (Level 1, Term 1)
-- Total Credits: 18.75
-- =====================================================
INSERT INTO courses (code, title, type, prerequisite, credits, semester) VALUES
('CSIT 1100', 'Computer Fundamentals and Ethics', 'Theory', '', 1.50, '1'),
('CSIT 1101', 'Structured Programming', 'Theory', '', 3.00, '1'),
('CSIT 1102', 'Structured Programming Sessional', 'Lab', '', 1.50, '1'),
('MAT 1101', 'Calculus and Co-ordinate Geometry', 'Theory', '', 3.00, '1'),
('ECA 1101', 'Economics and Accounting', 'Theory', '', 3.00, '1'),
('BDS 1001', 'Bangladesh Studies', 'Theory', '', 3.00, '1'),
('PHY 1101', 'Physics', 'Theory', '', 3.00, '1'),
('PHY 1102', 'Physics Sessional', 'Lab', '', 0.75, '1')
ON DUPLICATE KEY UPDATE title = title;

-- =====================================================
-- INSERT 2ND SEMESTER COURSES (Level 1, Term 2)
-- Total Credits: 20.75
-- =====================================================
INSERT INTO courses (code, title, type, prerequisite, credits, semester) VALUES
('CSIT 1201', 'Data Structure', 'Theory', 'CSIT 1101', 3.00, '2'),
('CSIT 1202', 'Data Structure Sessional', 'Lab', 'CSIT 1102', 1.50, '2'),
('EEE 1201', 'Electrical Circuits', 'Theory', '', 3.00, '2'),
('EEE 1202', 'Electrical Circuits Sessional', 'Lab', '', 0.75, '2'),
('CSIT 1203', 'Object Oriented Programming', 'Theory', 'CSIT 1101', 3.00, '2'),
('CSIT 1204', 'Object Oriented Programming Sessional', 'Lab', 'CSIT 1102', 1.50, '2'),
('MAT 1203', 'Vector Analysis and Linear Algebra', 'Theory', '', 3.00, '2'),
('ECS 1203', 'English Communication Skills', 'Theory', '', 2.00, '2'),
('STA 1201', 'Statistics', 'Theory', '', 3.00, '2')
ON DUPLICATE KEY UPDATE title = title;

-- =====================================================
-- INSERT 3RD SEMESTER COURSES (Level 2, Term 1)
-- Total Credits: 18
-- =====================================================
INSERT INTO courses (code, title, type, prerequisite, credits, semester) VALUES
('CSIT 2100', 'Software Development Project', 'Theory', '', 1.50, '3'),
('CSIT 2104', 'Python Programming Language Sessional', 'Lab', 'CSIT 1204', 1.50, '3'),
('CSIT 2103', 'Discrete Mathematics', 'Theory', '', 3.00, '3'),
('CSIT 2101', 'Design and Analysis of Algorithms', 'Theory', 'CSIT 1201', 3.00, '3'),
('CSIT 2102', 'Design and Analysis of Algorithms Sessional', 'Lab', 'CSIT 1202', 1.50, '3'),
('EEE 2105', 'Electronic Devices and Circuits', 'Theory', '', 3.00, '3'),
('EEE 2106', 'Electronic Devices and Circuits Sessional', 'Lab', '', 0.75, '3'),
('MAT 2105', 'Complex Variable, Differential Equation and Harmonic Analysis', 'Theory', 'MAT 1101', 3.00, '3')
ON DUPLICATE KEY UPDATE title = title;

-- =====================================================
-- INSERT 4TH SEMESTER COURSES (Level 2, Term 2)
-- Total Credits: 18.75
-- =====================================================
INSERT INTO courses (code, title, type, prerequisite, credits, semester) VALUES
('CSIT 2200', 'Web (Front End) Development Project', 'Theory', '', 1.50, '4'),
('CSIT 2204', 'Artificial Intelligence', 'Lab', 'CSIT 2101', 3.00, '4'),
('EEE 2203', 'Digital Logic Design', 'Theory', '', 3.00, '4'),
('EEE 2204', 'Digital Logic Design Sessional', 'Lab', '', 0.75, '4'),
('MAT 2207', 'Numerical Methods', 'Theory', 'MAT 2105', 3.00, '4'),
('MAT 2208', 'Numerical Methods Sessional', 'Lab', '', 0.75, '4'),
('CSIT 2207', 'Database Management System', 'Theory', '', 3.00, '4'),
('CSIT 2208', 'Database Management System Sessional', 'Lab', '', 0.75, '4'),
('BCC 2201', 'Biology and Chemistry in Computation', 'Theory', '', 3.00, '4')
ON DUPLICATE KEY UPDATE title = title;

-- =====================================================
-- USEFUL QUERIES
-- =====================================================

-- Get total credits per semester
-- SELECT semester, SUM(credits) as total_credits FROM courses GROUP BY semester ORDER BY semester;

-- Get course count by type
-- SELECT type, COUNT(*) as count FROM courses GROUP BY type;

-- Get attendance percentage for a student
-- SELECT student_id, 
--        COUNT(CASE WHEN status = 'Present' THEN 1 END) as present,
--        COUNT(CASE WHEN status = 'Absent' THEN 1 END) as absent,
--        ROUND(COUNT(CASE WHEN status = 'Present' THEN 1 END) * 100.0 / COUNT(*), 2) as percentage
-- FROM attendance 
-- GROUP BY student_id;

-- Get today's attendance summary
-- SELECT status, COUNT(*) as count 
-- FROM attendance 
-- WHERE date = CURDATE() 
-- GROUP BY status;
