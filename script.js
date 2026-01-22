// Data Storage Keys
const STORAGE_KEYS = {
    USERS: 'ssms_users',
    STUDENTS: 'ssms_students',
    TEACHERS: 'ssms_teachers',
    ATTENDANCE: 'ssms_attendance',
    CURRENT_USER: 'ssms_current_user',
    COURSES: 'ssms_courses',
    SETTINGS: 'ssms_settings'
};

// Initialize default admin user if not exists
function initializeDefaultAdmin() {
    const users = getFromStorage(STORAGE_KEYS.USERS) || [];
    const teachers = getFromStorage(STORAGE_KEYS.TEACHERS) || [];
    const courses = getFromStorage(STORAGE_KEYS.COURSES) || [];
    const adminExists = users.some(u => u.role === 'admin');
    
    if (!adminExists) {
        const defaultAdmin = {
            id: 'admin001',
            name: 'Administrator',
            email: 'admin@school.com',
            password: 'admin123',
            role: 'admin'
        };
        users.push(defaultAdmin);
        saveToStorage(STORAGE_KEYS.USERS, users);
    }

    // Initialize default courses if not exists
    if (courses.length === 0) {
        const defaultCourses = [
            // 1st Semester (Level 1, Term 1)
            { id: 'course001', code: 'CSIT 1100', title: 'Computer Fundamentals and Ethics', type: 'Theory', prerequisite: '', credits: 1.5, semester: '1' },
            { id: 'course002', code: 'CSIT 1101', title: 'Structured Programming', type: 'Theory', prerequisite: '', credits: 3, semester: '1' },
            { id: 'course003', code: 'CSIT 1102', title: 'Structured Programming Sessional', type: 'Lab', prerequisite: '', credits: 1.5, semester: '1' },
            { id: 'course004', code: 'MAT 1101', title: 'Calculus and Co-ordinate Geometry', type: 'Theory', prerequisite: '', credits: 3, semester: '1' },
            { id: 'course005', code: 'ECA 1101', title: 'Economics and Accounting', type: 'Theory', prerequisite: '', credits: 3, semester: '1' },
            { id: 'course006', code: 'BDS 1001', title: 'Bangladesh Studies', type: 'Theory', prerequisite: '', credits: 3, semester: '1' },
            { id: 'course007', code: 'PHY 1101', title: 'Physics', type: 'Theory', prerequisite: '', credits: 3, semester: '1' },
            { id: 'course008', code: 'PHY 1102', title: 'Physics Sessional', type: 'Lab', prerequisite: '', credits: 0.75, semester: '1' },
            // 2nd Semester (Level 1, Term 2)
            { id: 'course009', code: 'CSIT 1201', title: 'Data Structure', type: 'Theory', prerequisite: 'CSIT 1101', credits: 3, semester: '2' },
            { id: 'course010', code: 'CSIT 1202', title: 'Data Structure Sessional', type: 'Lab', prerequisite: 'CSIT 1102', credits: 1.5, semester: '2' },
            { id: 'course011', code: 'EEE 1201', title: 'Electrical Circuits', type: 'Theory', prerequisite: '', credits: 3, semester: '2' },
            { id: 'course012', code: 'EEE 1202', title: 'Electrical Circuits Sessional', type: 'Lab', prerequisite: '', credits: 0.75, semester: '2' },
            { id: 'course013', code: 'CSIT 1203', title: 'Object Oriented Programming', type: 'Theory', prerequisite: 'CSIT 1101', credits: 3, semester: '2' },
            { id: 'course014', code: 'CSIT 1204', title: 'Object Oriented Programming Sessional', type: 'Lab', prerequisite: 'CSIT 1102', credits: 1.5, semester: '2' },
            { id: 'course015', code: 'MAT 1203', title: 'Vector Analysis and Linear Algebra', type: 'Theory', prerequisite: '', credits: 3, semester: '2' },
            { id: 'course016', code: 'ECS 1203', title: 'English Communication Skills', type: 'Theory', prerequisite: '', credits: 2, semester: '2' },
            { id: 'course017', code: 'STA 1201', title: 'Statistics', type: 'Theory', prerequisite: '', credits: 3, semester: '2' }
        ];
        saveToStorage(STORAGE_KEYS.COURSES, defaultCourses);
    } else {
        // Check if 2nd semester courses exist, if not add them
        const has2ndSemester = courses.some(c => c.semester === '2');
        if (!has2ndSemester) {
            const semester2Courses = [
                { id: 'course009', code: 'CSIT 1201', title: 'Data Structure', type: 'Theory', prerequisite: 'CSIT 1101', credits: 3, semester: '2' },
                { id: 'course010', code: 'CSIT 1202', title: 'Data Structure Sessional', type: 'Lab', prerequisite: 'CSIT 1102', credits: 1.5, semester: '2' },
                { id: 'course011', code: 'EEE 1201', title: 'Electrical Circuits', type: 'Theory', prerequisite: '', credits: 3, semester: '2' },
                { id: 'course012', code: 'EEE 1202', title: 'Electrical Circuits Sessional', type: 'Lab', prerequisite: '', credits: 0.75, semester: '2' },
                { id: 'course013', code: 'CSIT 1203', title: 'Object Oriented Programming', type: 'Theory', prerequisite: 'CSIT 1101', credits: 3, semester: '2' },
                { id: 'course014', code: 'CSIT 1204', title: 'Object Oriented Programming Sessional', type: 'Lab', prerequisite: 'CSIT 1102', credits: 1.5, semester: '2' },
                { id: 'course015', code: 'MAT 1203', title: 'Vector Analysis and Linear Algebra', type: 'Theory', prerequisite: '', credits: 3, semester: '2' },
                { id: 'course016', code: 'ECS 1203', title: 'English Communication Skills', type: 'Theory', prerequisite: '', credits: 2, semester: '2' },
                { id: 'course017', code: 'STA 1201', title: 'Statistics', type: 'Theory', prerequisite: '', credits: 3, semester: '2' }
            ];
            courses.push(...semester2Courses);
            saveToStorage(STORAGE_KEYS.COURSES, courses);
        }
        // Check if 3rd semester courses exist, if not add them
        const has3rdSemester = courses.some(c => c.semester === '3');
        if (!has3rdSemester) {
            const semester3Courses = [
                { id: 'course018', code: 'CSIT 2100', title: 'Software Development Project', type: 'Theory', prerequisite: '', credits: 1.5, semester: '3' },
                { id: 'course019', code: 'CSIT 2104', title: 'Python Programming Language Sessional', type: 'Lab', prerequisite: 'CSIT 1204', credits: 1.5, semester: '3' },
                { id: 'course020', code: 'CSIT 2103', title: 'Discrete Mathematics', type: 'Theory', prerequisite: '', credits: 3, semester: '3' },
                { id: 'course021', code: 'CSIT 2101', title: 'Design and Analysis of Algorithms', type: 'Theory', prerequisite: 'CSIT 1201', credits: 3, semester: '3' },
                { id: 'course022', code: 'CSIT 2102', title: 'Design and Analysis of Algorithms Sessional', type: 'Lab', prerequisite: 'CSIT 1202', credits: 1.5, semester: '3' },
                { id: 'course023', code: 'EEE 2105', title: 'Electronic Devices and Circuits', type: 'Theory', prerequisite: '', credits: 3, semester: '3' },
                { id: 'course024', code: 'EEE 2106', title: 'Electronic Devices and Circuits Sessional', type: 'Lab', prerequisite: '', credits: 0.75, semester: '3' },
                { id: 'course025', code: 'MAT 2105', title: 'Complex Variable, Differential Equation and Harmonic Analysis', type: 'Theory', prerequisite: 'MAT 1101', credits: 3, semester: '3' }
            ];
            courses.push(...semester3Courses);
            saveToStorage(STORAGE_KEYS.COURSES, courses);
        }
        // Check if 4th semester courses exist, if not add them
        const has4thSemester = courses.some(c => c.semester === '4');
        if (!has4thSemester) {
            const semester4Courses = [
                { id: 'course026', code: 'CSIT 2200', title: 'Web (Front End) Development Project', type: 'Theory', prerequisite: '', credits: 1.5, semester: '4' },
                { id: 'course027', code: 'CSIT 2204', title: 'Artificial Intelligence', type: 'Lab', prerequisite: 'CSIT 2101', credits: 3, semester: '4' },
                { id: 'course028', code: 'EEE 2203', title: 'Digital Logic Design', type: 'Theory', prerequisite: '', credits: 3, semester: '4' },
                { id: 'course029', code: 'EEE 2204', title: 'Digital Logic Design Sessional', type: 'Lab', prerequisite: '', credits: 0.75, semester: '4' },
                { id: 'course030', code: 'MAT 2207', title: 'Numerical Methods', type: 'Theory', prerequisite: 'MAT 2105', credits: 3, semester: '4' },
                { id: 'course031', code: 'MAT 2208', title: 'Numerical Methods Sessional', type: 'Lab', prerequisite: '', credits: 0.75, semester: '4' },
                { id: 'course032', code: 'CSIT 2207', title: 'Database Management System', type: 'Theory', prerequisite: '', credits: 3, semester: '4' },
                { id: 'course033', code: 'CSIT 2208', title: 'Database Management System Sessional', type: 'Lab', prerequisite: '', credits: 0.75, semester: '4' },
                { id: 'course034', code: 'BCC 2201', title: 'Biology and Chemistry in Computation', type: 'Theory', prerequisite: '', credits: 3, semester: '4' }
            ];
            courses.push(...semester4Courses);
            saveToStorage(STORAGE_KEYS.COURSES, courses);
        }
    }

    // Initialize default teacher for testing
    const teacherExists = users.some(u => u.role === 'teacher' && u.email === 'teacher@school.com');
    if (!teacherExists) {
        const defaultTeacher = {
            id: 'teacher001',
            name: 'Md.Abdullah Ibn Noor Teacher',
            email: 'teacher@school.com',
            password: 'teacher123',
            role: 'teacher'
        };
        users.push(defaultTeacher);
        
        const defaultTeacherData = {
            id: 'teacher001',
            name: 'Md.Abdullah Ibn Noor Teacher',
            email: 'teacher@school.com',
            subject: 'WEB DEVELOPMENT',
            classes: [
                { name: 'Class A', subject: 'WEB DEVELOPMENT' },
                { name: 'Class B', subject: 'SOFTWARE DEVELOPMENT' }
            ]
        };
        teachers.push(defaultTeacherData);
        
        saveToStorage(STORAGE_KEYS.USERS, users);
        saveToStorage(STORAGE_KEYS.TEACHERS, teachers);
    } else {
        // Update existing teacher's classes with proper subjects if needed
        const existingTeacher = teachers.find(t => t.id === 'teacher001');
        if (existingTeacher && (!existingTeacher.classes || existingTeacher.classes.length === 0 || typeof existingTeacher.classes[0] === 'string')) {
            // Convert old format to new format
            existingTeacher.classes = [
                { name: 'Class A', subject: 'WEB DEVELOPMENT' },
                { name: 'Class B', subject: 'SOFTWARE DEVELOPMENT' }
            ];
            existingTeacher.subject = 'WEB DEVELOPMENT'; // Default subject
            saveToStorage(STORAGE_KEYS.TEACHERS, teachers);
        }
    }
}

// LocalStorage Helper Functions
function saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getFromStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeDefaultAdmin();
    checkCurrentUser();
    setupEventListeners();
    setTodayDate();
});

// Set today's date in date inputs
function setTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        if (!input.value) {
            input.value = today;
        }
    });
}

// Check if user is already logged in
function checkCurrentUser() {
    const currentUser = getFromStorage(STORAGE_KEYS.CURRENT_USER);
    if (currentUser) {
        showDashboard(currentUser.role);
        loadDashboardData(currentUser);
    } else {
        showPage('loginPage');
    }
}

// Show specific page
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Show dashboard based on role
function showDashboard(role) {
    showPage(role + 'Dashboard');
    const currentUser = getFromStorage(STORAGE_KEYS.CURRENT_USER);
    if (currentUser) {
        loadDashboardData(currentUser);
    }
}

// Setup all event listeners
function setupEventListeners() {
    // Login form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('showRegister').addEventListener('click', () => showPage('registerPage'));
    document.getElementById('showLogin').addEventListener('click', () => showPage('loginPage'));

    // Registration form
    document.getElementById('registerForm').addEventListener('submit', handleRegistration);

    // Admin dashboard
    setupAdminListeners();

    // Teacher dashboard
    setupTeacherListeners();

    // Student dashboard
    setupStudentListeners();

    // Modal close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').classList.remove('active');
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.classList.remove('active');
        }
    });
}

// Admin event listeners
function setupAdminListeners() {
    document.getElementById('adminLogout').addEventListener('click', handleLogout);
    
    // Navigation
    document.querySelectorAll('#adminDashboard .nav-menu a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            switchAdminSection(section);
        });
    });

    // Add student
    document.getElementById('addStudentBtn').addEventListener('click', () => {
        document.getElementById('addStudentModal').classList.add('active');
    });
    document.getElementById('addStudentForm').addEventListener('submit', handleAddStudent);

    // Add teacher
    document.getElementById('addTeacherBtn').addEventListener('click', () => {
        document.getElementById('addTeacherModal').classList.add('active');
    });
    document.getElementById('addTeacherForm').addEventListener('submit', handleAddTeacher);

    // Add course
    if (document.getElementById('addCourseBtn')) {
        document.getElementById('addCourseBtn').addEventListener('click', () => {
            document.getElementById('addCourseModal').classList.add('active');
        });
    }
    if (document.getElementById('addCourseForm')) {
        document.getElementById('addCourseForm').addEventListener('submit', handleAddCourse);
    }
    if (document.getElementById('editCourseForm')) {
        document.getElementById('editCourseForm').addEventListener('submit', handleEditCourse);
    }

    // Semester filter
    if (document.getElementById('semesterFilter')) {
        document.getElementById('semesterFilter').addEventListener('change', function() {
            loadCoursesTable(this.value);
        });
    }

    // Student filters
    if (document.getElementById('studentClassFilter')) {
        document.getElementById('studentClassFilter').addEventListener('change', applyStudentFilters);
    }
    if (document.getElementById('studentSectionFilter')) {
        document.getElementById('studentSectionFilter').addEventListener('change', applyStudentFilters);
    }
    if (document.getElementById('studentSemesterFilter')) {
        document.getElementById('studentSemesterFilter').addEventListener('change', applyStudentFilters);
    }

    // Teacher filters
    if (document.getElementById('teacherSubjectFilter')) {
        document.getElementById('teacherSubjectFilter').addEventListener('change', applyTeacherFilters);
    }

    // View attendance
    document.getElementById('viewAttendanceBtn').addEventListener('click', loadAdminAttendance);

    // Settings forms
    if (document.getElementById('institutionSettingsForm')) {
        document.getElementById('institutionSettingsForm').addEventListener('submit', handleInstitutionSettings);
    }
    if (document.getElementById('semesterSettingsForm')) {
        document.getElementById('semesterSettingsForm').addEventListener('submit', handleSemesterSettings);
    }
    if (document.getElementById('resetDataBtn')) {
        document.getElementById('resetDataBtn').addEventListener('click', resetAllData);
    }
    if (document.getElementById('exportDataBtn')) {
        document.getElementById('exportDataBtn').addEventListener('click', exportData);
    }
}

// Teacher event listeners
function setupTeacherListeners() {
    document.getElementById('teacherLogout').addEventListener('click', handleLogout);
    
    // Navigation
    document.querySelectorAll('#teacherDashboard .nav-menu a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            switchTeacherSection(section, this);
        });
    });

    // Load students for attendance
    document.getElementById('loadStudentsBtn').addEventListener('click', loadStudentsForAttendance);
    document.getElementById('viewAttendanceBtnTeacher').addEventListener('click', loadTeacherAttendance);
}

// Student event listeners
function setupStudentListeners() {
    document.getElementById('studentLogout').addEventListener('click', handleLogout);
    
    // Navigation
    document.querySelectorAll('#studentDashboard .nav-menu a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            switchStudentSection(section);
        });
    });

    document.getElementById('viewMyAttendanceBtn').addEventListener('click', loadStudentAttendance);
}

// Switch admin sections
function switchAdminSection(section) {
    document.querySelectorAll('#adminDashboard .content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.querySelectorAll('#adminDashboard .nav-menu a').forEach(link => {
        link.classList.remove('active');
    });

    const sectionMap = {
        'overview': 'overviewSection',
        'students': 'studentsSection',
        'teachers': 'teachersSection',
        'courses': 'coursesSection',
        'attendance': 'attendanceSection',
        'adminStats': 'adminStatsSection',
        'settings': 'settingsSection'
    };

    document.getElementById(sectionMap[section]).classList.add('active');
    const navLink = document.querySelector(`#adminDashboard .nav-menu a[data-section="${section}"]`);
    if (navLink) navLink.classList.add('active');

    // Load section data
    if (section === 'overview') {
        loadOverviewData();
    } else if (section === 'students') {
        loadStudentsTable();
    } else if (section === 'teachers') {
        loadTeachersTable();
    } else if (section === 'courses') {
        loadCoursesTable();
    } else if (section === 'adminStats') {
        loadAdminStats();
        loadChartData();
    } else if (section === 'settings') {
        loadSettings();
    }
}

// Switch teacher sections
function switchTeacherSection(section, clickedElement) {
    document.querySelectorAll('#teacherDashboard .content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.querySelectorAll('#teacherDashboard .nav-menu a').forEach(link => {
        link.classList.remove('active');
    });

    const sectionMap = {
        'myClasses': 'myClassesSection',
        'markAttendance': 'markAttendanceSection',
        'viewAttendance': 'viewAttendanceSection'
    };

    if (sectionMap[section]) {
        document.getElementById(sectionMap[section]).classList.add('active');
    }
    
    if (clickedElement) {
        clickedElement.classList.add('active');
    }

    if (section === 'myClasses') {
        loadTeacherClasses();
    } else if (section === 'markAttendance') {
        populateTeacherClassSelects();
    } else if (section === 'viewAttendance') {
        populateTeacherClassSelects();
    }
}

// Switch student sections
function switchStudentSection(section) {
    document.querySelectorAll('#studentDashboard .content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.querySelectorAll('#studentDashboard .nav-menu a').forEach(link => {
        link.classList.remove('active');
    });

    const sectionMap = {
        'myProfile': 'myProfileSection',
        'myAttendance': 'myAttendanceSection'
    };

    document.getElementById(sectionMap[section]).classList.add('active');
    event.target.classList.add('active');
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const role = document.getElementById('loginRole').value;

    const users = getFromStorage(STORAGE_KEYS.USERS) || [];
    const user = users.find(u => u.email === email && u.password === password && u.role === role);

    if (user) {
        saveToStorage(STORAGE_KEYS.CURRENT_USER, user);
        showDashboard(role);
        loadDashboardData(user);
    } else {
        alert('Invalid credentials. Please try again.');
    }
}

// Handle registration
function handleRegistration(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const studentId = document.getElementById('regStudentId').value;
    const studentClass = document.getElementById('regClass').value;
    const studentSection = document.getElementById('regSection').value;
    const studentSemester = document.getElementById('regSemester').value;

    const users = getFromStorage(STORAGE_KEYS.USERS) || [];
    const students = getFromStorage(STORAGE_KEYS.STUDENTS) || [];

    // Check if email already exists
    if (users.some(u => u.email === email)) {
        alert('Email already registered. Please use a different email.');
        return;
    }

    // Check if student ID already exists
    if (students.some(s => s.id === studentId)) {
        alert('Student ID already exists. Please use a different ID.');
        return;
    }

    const newUser = {
        id: studentId,
        name: name,
        email: email,
        password: password,
        role: 'student'
    };

    const newStudent = {
        id: studentId,
        name: name,
        email: email,
        class: studentClass,
        section: studentSection,
        semester: studentSemester
    };

    users.push(newUser);
    students.push(newStudent);

    saveToStorage(STORAGE_KEYS.USERS, users);
    saveToStorage(STORAGE_KEYS.STUDENTS, students);

    alert('Registration successful! Please login.');
    showPage('loginPage');
    document.getElementById('registerForm').reset();
}

// Handle logout
function handleLogout() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    showPage('loginPage');
    document.getElementById('loginForm').reset();
}

// Load dashboard data
function loadDashboardData(user) {
    if (user.role === 'admin') {
        document.getElementById('adminUserName').textContent = user.name;
        loadOverviewData();
        loadStudentsTable();
        loadTeachersTable();
        loadCoursesTable();
        loadAdminStats();
        populateClassFilter();
    } else if (user.role === 'teacher') {
        document.getElementById('teacherUserName').textContent = user.name;
        // Activate first section
        document.querySelectorAll('#teacherDashboard .content-section').forEach(sec => {
            sec.classList.remove('active');
        });
        document.getElementById('myClassesSection').classList.add('active');
        // Activate first nav link
        document.querySelectorAll('#teacherDashboard .nav-menu a').forEach(link => {
            link.classList.remove('active');
        });
        const firstNavLink = document.querySelector('#teacherDashboard .nav-menu a[data-section="myClasses"]');
        if (firstNavLink) {
            firstNavLink.classList.add('active');
        }
        loadTeacherClasses();
        populateTeacherClassSelects();
    } else if (user.role === 'student') {
        document.getElementById('studentUserName').textContent = user.name;
        loadStudentProfile(user);
    }
}

// Load students table
function loadStudentsTable(classFilter = '', sectionFilter = '', semesterFilter = '') {
    const students = getFromStorage(STORAGE_KEYS.STUDENTS) || [];
    const tbody = document.getElementById('studentsTableBody');
    tbody.innerHTML = '';

    // Populate class filter dropdown
    populateStudentClassFilter();

    // Apply filters
    let filteredStudents = students;
    if (classFilter) {
        filteredStudents = filteredStudents.filter(s => s.class === classFilter);
    }
    if (sectionFilter) {
        filteredStudents = filteredStudents.filter(s => s.section === sectionFilter);
    }
    if (semesterFilter) {
        filteredStudents = filteredStudents.filter(s => s.semester === semesterFilter);
    }

    filteredStudents.forEach(student => {
        const semesterNames = { '1': '1st', '2': '2nd', '3': '3rd', '4': '4th' };
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.class}</td>
            <td>${student.section || 'N/A'}</td>
            <td>${semesterNames[student.semester] || student.semester || 'N/A'}</td>
            <td>
                <button class="btn btn-danger" onclick="deleteStudent('${student.id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Populate student class filter
function populateStudentClassFilter() {
    const students = getFromStorage(STORAGE_KEYS.STUDENTS) || [];
    const classes = [...new Set(students.map(s => s.class).filter(c => c))];
    const filter = document.getElementById('studentClassFilter');
    
    if (filter) {
        const currentValue = filter.value;
        filter.innerHTML = '<option value="">All Classes</option>';
        classes.forEach(cls => {
            const option = document.createElement('option');
            option.value = cls;
            option.textContent = cls;
            filter.appendChild(option);
        });
        filter.value = currentValue;
    }
}

// Load teachers table
function loadTeachersTable(subjectFilter = '') {
    const teachers = getFromStorage(STORAGE_KEYS.TEACHERS) || [];
    const tbody = document.getElementById('teachersTableBody');
    tbody.innerHTML = '';

    // Populate subject filter dropdown
    populateTeacherSubjectFilter();

    // Apply filters
    let filteredTeachers = teachers;
    if (subjectFilter) {
        filteredTeachers = filteredTeachers.filter(t => t.subject === subjectFilter);
    }

    filteredTeachers.forEach(teacher => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${teacher.id}</td>
            <td>${teacher.name}</td>
            <td>${teacher.email}</td>
            <td>${teacher.subject}</td>
            <td>
                <button class="btn btn-danger" onclick="deleteTeacher('${teacher.id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Populate teacher subject filter
function populateTeacherSubjectFilter() {
    const teachers = getFromStorage(STORAGE_KEYS.TEACHERS) || [];
    const subjects = [...new Set(teachers.map(t => t.subject).filter(s => s))];
    const filter = document.getElementById('teacherSubjectFilter');
    
    if (filter) {
        const currentValue = filter.value;
        filter.innerHTML = '<option value="">All Subjects</option>';
        subjects.forEach(subject => {
            const option = document.createElement('option');
            option.value = subject;
            option.textContent = subject;
            filter.appendChild(option);
        });
        filter.value = currentValue;
    }
}

// Apply student filters
function applyStudentFilters() {
    const classFilter = document.getElementById('studentClassFilter')?.value || '';
    const sectionFilter = document.getElementById('studentSectionFilter')?.value || '';
    const semesterFilter = document.getElementById('studentSemesterFilter')?.value || '';
    loadStudentsTable(classFilter, sectionFilter, semesterFilter);
}

// Apply teacher filters
function applyTeacherFilters() {
    const subjectFilter = document.getElementById('teacherSubjectFilter')?.value || '';
    loadTeachersTable(subjectFilter);
}

// Add student
function handleAddStudent(e) {
    e.preventDefault();
    const name = document.getElementById('studentName').value;
    const email = document.getElementById('studentEmail').value;
    const password = document.getElementById('studentPassword').value;
    const studentId = document.getElementById('studentId').value;
    const studentClass = document.getElementById('studentClass').value;
    const studentSection = document.getElementById('studentSection').value;
    const studentSemester = document.getElementById('studentSemester').value;

    const users = getFromStorage(STORAGE_KEYS.USERS) || [];
    const students = getFromStorage(STORAGE_KEYS.STUDENTS) || [];

    if (users.some(u => u.email === email) || students.some(s => s.id === studentId)) {
        alert('Email or Student ID already exists.');
        return;
    }

    const newUser = {
        id: studentId,
        name: name,
        email: email,
        password: password,
        role: 'student'
    };

    const newStudent = {
        id: studentId,
        name: name,
        email: email,
        class: studentClass,
        section: studentSection,
        semester: studentSemester
    };

    users.push(newUser);
    students.push(newStudent);

    saveToStorage(STORAGE_KEYS.USERS, users);
    saveToStorage(STORAGE_KEYS.STUDENTS, students);

    document.getElementById('addStudentModal').classList.remove('active');
    document.getElementById('addStudentForm').reset();
    loadStudentsTable();
    loadAdminStats();
    alert('Student added successfully!');
}

// Add teacher
function handleAddTeacher(e) {
    e.preventDefault();
    const name = document.getElementById('teacherName').value;
    const email = document.getElementById('teacherEmail').value;
    const password = document.getElementById('teacherPassword').value;
    const teacherId = document.getElementById('teacherId').value;
    const subject = document.getElementById('teacherSubject').value;
    const classesInput = document.getElementById('teacherClasses').value;
    
    // Parse classes - support format: "Class A: Subject1, Class B: Subject2" or "Class A, Class B" (uses default subject)
    const classes = classesInput.split(',').map(c => {
        const trimmed = c.trim();
        if (trimmed.includes(':')) {
            const [className, classSubject] = trimmed.split(':').map(s => s.trim());
            return { name: className, subject: classSubject || subject };
        } else {
            return { name: trimmed, subject: subject };
        }
    }).filter(c => c.name);

    const users = getFromStorage(STORAGE_KEYS.USERS) || [];
    const teachers = getFromStorage(STORAGE_KEYS.TEACHERS) || [];

    if (users.some(u => u.email === email) || teachers.some(t => t.id === teacherId)) {
        alert('Email or Teacher ID already exists.');
        return;
    }

    const newUser = {
        id: teacherId,
        name: name,
        email: email,
        password: password,
        role: 'teacher'
    };

    const newTeacher = {
        id: teacherId,
        name: name,
        email: email,
        subject: subject, // Default subject
        classes: classes
    };

    users.push(newUser);
    teachers.push(newTeacher);

    saveToStorage(STORAGE_KEYS.USERS, users);
    saveToStorage(STORAGE_KEYS.TEACHERS, teachers);

    document.getElementById('addTeacherModal').classList.remove('active');
    document.getElementById('addTeacherForm').reset();
    loadTeachersTable();
    loadAdminStats();
    alert('Teacher added successfully!');
}

// Delete student
function deleteStudent(studentId) {
    if (confirm('Are you sure you want to delete this student?')) {
        let users = getFromStorage(STORAGE_KEYS.USERS) || [];
        let students = getFromStorage(STORAGE_KEYS.STUDENTS) || [];

        users = users.filter(u => u.id !== studentId);
        students = students.filter(s => s.id !== studentId);

        saveToStorage(STORAGE_KEYS.USERS, users);
        saveToStorage(STORAGE_KEYS.STUDENTS, students);

        loadStudentsTable();
        loadAdminStats();
    }
}

// Delete teacher
function deleteTeacher(teacherId) {
    if (confirm('Are you sure you want to delete this teacher?')) {
        let users = getFromStorage(STORAGE_KEYS.USERS) || [];
        let teachers = getFromStorage(STORAGE_KEYS.TEACHERS) || [];

        users = users.filter(u => u.id !== teacherId);
        teachers = teachers.filter(t => t.id !== teacherId);

        saveToStorage(STORAGE_KEYS.USERS, users);
        saveToStorage(STORAGE_KEYS.TEACHERS, teachers);

        loadTeachersTable();
        loadAdminStats();
    }
}

// Load admin stats
function loadAdminStats() {
    const students = getFromStorage(STORAGE_KEYS.STUDENTS) || [];
    const teachers = getFromStorage(STORAGE_KEYS.TEACHERS) || [];
    const attendance = getFromStorage(STORAGE_KEYS.ATTENDANCE) || [];
    const courses = getFromStorage(STORAGE_KEYS.COURSES) || [];

    document.getElementById('totalStudents').textContent = students.length;
    document.getElementById('totalTeachers').textContent = teachers.length;

    // Calculate total credits
    const totalCredits = courses.reduce((sum, course) => sum + parseFloat(course.credits || 0), 0);
    if (document.getElementById('totalCourses')) {
        document.getElementById('totalCourses').textContent = courses.length;
    }
    if (document.getElementById('totalCreditsStats')) {
        document.getElementById('totalCreditsStats').textContent = totalCredits.toFixed(2);
    }

    const today = new Date().toISOString().split('T')[0];
    const todayAttendance = attendance.filter(a => a.date === today);
    const totalStudents = students.length;
    const presentToday = todayAttendance.filter(a => a.status === 'Present').length;
    const percentage = totalStudents > 0 ? Math.round((presentToday / totalStudents) * 100) : 0;
    document.getElementById('todayAttendance').textContent = percentage + '%';

    // Calculate average attendance
    if (document.getElementById('avgAttendance')) {
        const totalPresent = attendance.filter(a => a.status === 'Present').length;
        const avgPercentage = attendance.length > 0 ? Math.round((totalPresent / attendance.length) * 100) : 0;
        document.getElementById('avgAttendance').textContent = avgPercentage + '%';
    }
}

// Populate class filter
function populateClassFilter() {
    const students = getFromStorage(STORAGE_KEYS.STUDENTS) || [];
    const classes = [...new Set(students.map(s => s.class))];
    const filter = document.getElementById('attendanceClassFilter');
    
    filter.innerHTML = '<option value="">All Classes</option>';
    classes.forEach(cls => {
        const option = document.createElement('option');
        option.value = cls;
        option.textContent = cls;
        filter.appendChild(option);
    });
}

// Load admin attendance
function loadAdminAttendance() {
    const classFilter = document.getElementById('attendanceClassFilter').value;
    const sectionFilter = document.getElementById('attendanceSectionFilter') ? document.getElementById('attendanceSectionFilter').value : '';
    const dateFilter = document.getElementById('attendanceDateFilter').value;
    const attendance = getFromStorage(STORAGE_KEYS.ATTENDANCE) || [];
    const students = getFromStorage(STORAGE_KEYS.STUDENTS) || [];

    let filteredAttendance = attendance;
    if (classFilter) {
        filteredAttendance = filteredAttendance.filter(a => {
            const student = students.find(s => s.id === a.studentId);
            return student && student.class === classFilter;
        });
    }
    if (sectionFilter) {
        filteredAttendance = filteredAttendance.filter(a => {
            const student = students.find(s => s.id === a.studentId);
            return student && student.section === sectionFilter;
        });
    }
    if (dateFilter) {
        filteredAttendance = filteredAttendance.filter(a => a.date === dateFilter);
    }

    const tbody = document.getElementById('attendanceTableBody');
    tbody.innerHTML = '';

    filteredAttendance.forEach(record => {
        const student = students.find(s => s.id === record.studentId);
        if (student) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${record.studentId}</td>
                <td>${student.name}</td>
                <td>${student.class}</td>
                <td>${student.section || 'N/A'}</td>
                <td>${record.date}</td>
                <td><span class="status-badge ${record.status.toLowerCase()}">${record.status}</span></td>
            `;
            tbody.appendChild(row);
        }
    });
}

// Load teacher classes
function loadTeacherClasses() {
    const currentUser = getFromStorage(STORAGE_KEYS.CURRENT_USER);
    if (!currentUser) return;
    
    const teachers = getFromStorage(STORAGE_KEYS.TEACHERS) || [];
    const teacher = teachers.find(t => t.id === currentUser.id);

    const container = document.getElementById('teacherClassesList');
    if (!container) return;
    
    container.innerHTML = '';

    if (teacher && teacher.classes && teacher.classes.length > 0) {
        teacher.classes.forEach(cls => {
            const card = document.createElement('div');
            card.className = 'class-card';
            // Support both old format (string) and new format (object)
            if (typeof cls === 'string') {
                card.innerHTML = `<h3>${cls}</h3><p>Subject: ${teacher.subject || 'Not specified'}</p>`;
            } else {
                card.innerHTML = `<h3>${cls.name}</h3><p>Subject: ${cls.subject || teacher.subject || 'Not specified'}</p>`;
            }
            container.appendChild(card);
        });
    } else {
        container.innerHTML = '<p>No classes assigned yet. Please contact administrator.</p>';
    }
}

// Populate teacher class selects
function populateTeacherClassSelects() {
    const currentUser = getFromStorage(STORAGE_KEYS.CURRENT_USER);
    if (!currentUser) return;
    
    const teachers = getFromStorage(STORAGE_KEYS.TEACHERS) || [];
    const teacher = teachers.find(t => t.id === currentUser.id);

    const selects = [document.getElementById('teacherClassSelect'), document.getElementById('viewClassSelect')];
    
    selects.forEach(select => {
        if (!select) return;
        select.innerHTML = '<option value="">Select Class</option>';
        if (teacher && teacher.classes && teacher.classes.length > 0) {
            teacher.classes.forEach(cls => {
                const option = document.createElement('option');
                // Support both old format (string) and new format (object)
                const className = typeof cls === 'string' ? cls : cls.name;
                option.value = className;
                option.textContent = className;
                select.appendChild(option);
            });
        } else {
            const option = document.createElement('option');
            option.value = '';
            option.textContent = 'No classes assigned';
            option.disabled = true;
            select.appendChild(option);
        }
    });
}

// Load students for attendance marking
function loadStudentsForAttendance() {
    const selectedClass = document.getElementById('teacherClassSelect').value;
    const date = document.getElementById('attendanceDate').value;

    if (!selectedClass || !date) {
        alert('Please select a class and date.');
        return;
    }

    const students = getFromStorage(STORAGE_KEYS.STUDENTS) || [];
    const classStudents = students.filter(s => s.class === selectedClass);
    const attendance = getFromStorage(STORAGE_KEYS.ATTENDANCE) || [];

    const container = document.getElementById('attendanceMarkingArea');
    if (!container) {
        alert('Error: Attendance marking area not found.');
        return;
    }
    
    if (classStudents.length === 0) {
        container.innerHTML = '<p style="padding: 20px; color: #666;">No students found in this class.</p>';
        return;
    }

    container.innerHTML = '<h3>Mark Attendance for ' + selectedClass + ' - ' + date + '</h3>';

    classStudents.forEach(student => {
        const existingRecord = attendance.find(a => 
            a.studentId === student.id && a.date === date
        );

        const item = document.createElement('div');
        item.className = 'student-attendance-item';
        item.innerHTML = `
            <div>
                <strong>${student.name}</strong> (${student.id})
            </div>
            <div class="attendance-buttons">
                <button class="attendance-btn present ${existingRecord && existingRecord.status === 'Present' ? 'active' : ''}" 
                        onclick="markAttendance('${student.id}', '${date}', 'Present', this)">
                    Present
                </button>
                <button class="attendance-btn absent ${existingRecord && existingRecord.status === 'Absent' ? 'active' : ''}" 
                        onclick="markAttendance('${student.id}', '${date}', 'Absent', this)">
                    Absent
                </button>
            </div>
        `;
        container.appendChild(item);
    });
}

// Mark attendance
function markAttendance(studentId, date, status, buttonElement) {
    let attendance = getFromStorage(STORAGE_KEYS.ATTENDANCE) || [];
    
    // Remove existing record for this student and date
    attendance = attendance.filter(a => !(a.studentId === studentId && a.date === date));
    
    // Add new record
    attendance.push({
        studentId: studentId,
        date: date,
        status: status
    });

    saveToStorage(STORAGE_KEYS.ATTENDANCE, attendance);

    // Update button states
    const item = buttonElement.closest('.student-attendance-item');
    const buttons = item.querySelectorAll('.attendance-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    buttonElement.classList.add('active');
}

// Load teacher attendance view
function loadTeacherAttendance() {
    const selectedClass = document.getElementById('viewClassSelect').value;
    const date = document.getElementById('viewDateSelect').value;

    if (!selectedClass || !date) {
        alert('Please select a class and date.');
        return;
    }

    const students = getFromStorage(STORAGE_KEYS.STUDENTS) || [];
    const classStudents = students.filter(s => s.class === selectedClass);
    const attendance = getFromStorage(STORAGE_KEYS.ATTENDANCE) || [];

    const tbody = document.getElementById('teacherAttendanceTableBody');
    tbody.innerHTML = '';

    classStudents.forEach(student => {
        const record = attendance.find(a => 
            a.studentId === student.id && a.date === date
        );

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>
                ${record ? 
                    `<span class="status-badge ${record.status.toLowerCase()}">${record.status}</span>` : 
                    '<span class="status-badge absent">Not Marked</span>'
                }
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Load student profile
function loadStudentProfile(user) {
    const students = getFromStorage(STORAGE_KEYS.STUDENTS) || [];
    const student = students.find(s => s.id === user.id);

    if (student) {
        const semesterNames = { '1': '1st Semester', '2': '2nd Semester', '3': '3rd Semester', '4': '4th Semester' };
        document.getElementById('profileStudentId').textContent = student.id;
        document.getElementById('profileName').textContent = student.name;
        document.getElementById('profileEmail').textContent = student.email;
        document.getElementById('profileClass').textContent = student.class + (student.section ? ' - Section ' + student.section : '');
        if (document.getElementById('profileSemester')) {
            document.getElementById('profileSemester').textContent = semesterNames[student.semester] || student.semester || 'N/A';
        }
    }
}

// Load student attendance
function loadStudentAttendance() {
    const currentUser = getFromStorage(STORAGE_KEYS.CURRENT_USER);
    const monthFilter = document.getElementById('studentMonthFilter').value;

    if (!monthFilter) {
        alert('Please select a month.');
        return;
    }

    const attendance = getFromStorage(STORAGE_KEYS.ATTENDANCE) || [];
    const monthAttendance = attendance.filter(a => 
        a.studentId === currentUser.id && a.date.startsWith(monthFilter)
    );

    const tbody = document.getElementById('studentAttendanceTableBody');
    tbody.innerHTML = '';

    monthAttendance.forEach(record => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${record.date}</td>
            <td><span class="status-badge ${record.status.toLowerCase()}">${record.status}</span></td>
        `;
        tbody.appendChild(row);
    });

    // Calculate summary
    const present = monthAttendance.filter(a => a.status === 'Present').length;
    const absent = monthAttendance.filter(a => a.status === 'Absent').length;
    const total = monthAttendance.length;
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

    document.getElementById('totalPresent').textContent = present;
    document.getElementById('totalAbsent').textContent = absent;
    document.getElementById('attendancePercentage').textContent = percentage + '%';
}

// ==================== COURSE MANAGEMENT ====================

// Load courses table
function loadCoursesTable(semesterFilter = '') {
    const courses = getFromStorage(STORAGE_KEYS.COURSES) || [];
    const tbody = document.getElementById('coursesTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';

    let filteredCourses = courses;
    if (semesterFilter) {
        filteredCourses = courses.filter(c => c.semester === semesterFilter);
    }

    // Update semester info
    const semesterNames = {
        '1': '1ST SEMESTER (LEVEL 1, TERM 1)',
        '2': '2ND SEMESTER (LEVEL 1, TERM 2)',
        '3': '3RD SEMESTER (LEVEL 2, TERM 1)',
        '4': '4TH SEMESTER (LEVEL 2, TERM 2)'
    };

    const semesterInfo = document.getElementById('semesterInfo');
    if (semesterInfo) {
        const selectedSemester = semesterFilter || '1';
        const semesterTitle = semesterInfo.querySelector('h3');
        if (semesterTitle) {
            semesterTitle.textContent = semesterNames[selectedSemester] || 'ALL SEMESTERS';
        }
    }

    // Calculate total credits for filtered courses
    const totalCredits = filteredCourses.reduce((sum, course) => sum + parseFloat(course.credits || 0), 0);
    const creditsSpan = document.getElementById('totalCredits');
    if (creditsSpan) {
        creditsSpan.textContent = totalCredits.toFixed(2);
    }

    filteredCourses.forEach(course => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${course.code}</strong></td>
            <td>${course.title}</td>
            <td><span class="type-badge ${course.type.toLowerCase()}">${course.type}</span></td>
            <td>${course.prerequisite || '-'}</td>
            <td>${course.credits}</td>
            <td>
                <button class="btn btn-secondary" onclick="editCourse('${course.id}')" style="margin-right: 5px;">Edit</button>
                <button class="btn btn-danger" onclick="deleteCourse('${course.id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Add course
function handleAddCourse(e) {
    e.preventDefault();
    const code = document.getElementById('courseCode').value;
    const title = document.getElementById('courseTitle').value;
    const type = document.getElementById('courseType').value;
    const prerequisite = document.getElementById('coursePrerequisite').value;
    const credits = parseFloat(document.getElementById('courseCredits').value);
    const semester = document.getElementById('courseSemester').value;

    const courses = getFromStorage(STORAGE_KEYS.COURSES) || [];

    // Check if course code already exists
    if (courses.some(c => c.code.toLowerCase() === code.toLowerCase())) {
        alert('Course code already exists. Please use a different code.');
        return;
    }

    const newCourse = {
        id: 'course' + Date.now(),
        code: code,
        title: title,
        type: type,
        prerequisite: prerequisite,
        credits: credits,
        semester: semester
    };

    courses.push(newCourse);
    saveToStorage(STORAGE_KEYS.COURSES, courses);

    document.getElementById('addCourseModal').classList.remove('active');
    document.getElementById('addCourseForm').reset();
    loadCoursesTable(document.getElementById('semesterFilter').value);
    addActivity('📚 New course added: ' + code);
    alert('Course added successfully!');
}

// Edit course
function editCourse(courseId) {
    const courses = getFromStorage(STORAGE_KEYS.COURSES) || [];
    const course = courses.find(c => c.id === courseId);

    if (course) {
        document.getElementById('editCourseId').value = course.id;
        document.getElementById('editCourseCode').value = course.code;
        document.getElementById('editCourseTitle').value = course.title;
        document.getElementById('editCourseType').value = course.type;
        document.getElementById('editCoursePrerequisite').value = course.prerequisite || '';
        document.getElementById('editCourseCredits').value = course.credits;
        document.getElementById('editCourseSemester').value = course.semester;
        document.getElementById('editCourseModal').classList.add('active');
    }
}

// Handle edit course form
function handleEditCourse(e) {
    e.preventDefault();
    const courseId = document.getElementById('editCourseId').value;
    const code = document.getElementById('editCourseCode').value;
    const title = document.getElementById('editCourseTitle').value;
    const type = document.getElementById('editCourseType').value;
    const prerequisite = document.getElementById('editCoursePrerequisite').value;
    const credits = parseFloat(document.getElementById('editCourseCredits').value);
    const semester = document.getElementById('editCourseSemester').value;

    let courses = getFromStorage(STORAGE_KEYS.COURSES) || [];
    const courseIndex = courses.findIndex(c => c.id === courseId);

    if (courseIndex !== -1) {
        courses[courseIndex] = {
            ...courses[courseIndex],
            code: code,
            title: title,
            type: type,
            prerequisite: prerequisite,
            credits: credits,
            semester: semester
        };

        saveToStorage(STORAGE_KEYS.COURSES, courses);
        document.getElementById('editCourseModal').classList.remove('active');
        loadCoursesTable(document.getElementById('semesterFilter').value);
        addActivity('✏️ Course updated: ' + code);
        alert('Course updated successfully!');
    }
}

// Delete course
function deleteCourse(courseId) {
    if (confirm('Are you sure you want to delete this course?')) {
        let courses = getFromStorage(STORAGE_KEYS.COURSES) || [];
        const course = courses.find(c => c.id === courseId);
        courses = courses.filter(c => c.id !== courseId);
        saveToStorage(STORAGE_KEYS.COURSES, courses);
        loadCoursesTable(document.getElementById('semesterFilter').value);
        if (course) addActivity('🗑️ Course deleted: ' + course.code);
    }
}

// ==================== OVERVIEW & DASHBOARD ====================

// Load overview data
function loadOverviewData() {
    const students = getFromStorage(STORAGE_KEYS.STUDENTS) || [];
    const teachers = getFromStorage(STORAGE_KEYS.TEACHERS) || [];
    const courses = getFromStorage(STORAGE_KEYS.COURSES) || [];
    const attendance = getFromStorage(STORAGE_KEYS.ATTENDANCE) || [];

    // Update overview cards
    if (document.getElementById('overviewStudents')) {
        document.getElementById('overviewStudents').textContent = students.length;
    }
    if (document.getElementById('overviewTeachers')) {
        document.getElementById('overviewTeachers').textContent = teachers.length;
    }
    if (document.getElementById('overviewCourses')) {
        document.getElementById('overviewCourses').textContent = courses.length;
    }

    // Calculate today's attendance
    const today = new Date().toISOString().split('T')[0];
    const todayAttendance = attendance.filter(a => a.date === today);
    const presentToday = todayAttendance.filter(a => a.status === 'Present').length;
    const percentage = students.length > 0 ? Math.round((presentToday / students.length) * 100) : 0;
    
    if (document.getElementById('overviewAttendance')) {
        document.getElementById('overviewAttendance').textContent = percentage + '%';
    }
}

// Add activity to recent activity list
function addActivity(text) {
    const activityList = document.getElementById('recentActivityList');
    if (!activityList) return;

    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

    const activityItem = document.createElement('div');
    activityItem.className = 'activity-item';
    activityItem.innerHTML = `
        <span class="activity-icon">🔔</span>
        <span class="activity-text">${text}</span>
        <span class="activity-time">${timeString}</span>
    `;

    // Insert at the beginning
    activityList.insertBefore(activityItem, activityList.firstChild);

    // Keep only last 10 activities
    while (activityList.children.length > 10) {
        activityList.removeChild(activityList.lastChild);
    }
}

// ==================== CHARTS ====================

// Load chart data
function loadChartData() {
    const courses = getFromStorage(STORAGE_KEYS.COURSES) || [];
    const attendance = getFromStorage(STORAGE_KEYS.ATTENDANCE) || [];

    // Course type distribution
    const theoryCourses = courses.filter(c => c.type === 'Theory').length;
    const labCourses = courses.filter(c => c.type === 'Lab').length;
    const totalCourses = courses.length;

    if (document.getElementById('theoryBar')) {
        const theoryPercent = totalCourses > 0 ? (theoryCourses / totalCourses) * 100 : 0;
        document.getElementById('theoryBar').style.width = theoryPercent + '%';
        document.getElementById('theoryCount').textContent = theoryCourses;
    }

    if (document.getElementById('labBar')) {
        const labPercent = totalCourses > 0 ? (labCourses / totalCourses) * 100 : 0;
        document.getElementById('labBar').style.width = labPercent + '%';
        document.getElementById('labCount').textContent = labCourses;
    }

    // Attendance chart
    const totalPresent = attendance.filter(a => a.status === 'Present').length;
    const totalAbsent = attendance.filter(a => a.status === 'Absent').length;
    const totalRecords = attendance.length;
    const presentPercentage = totalRecords > 0 ? Math.round((totalPresent / totalRecords) * 100) : 0;

    if (document.getElementById('attendanceChartValue')) {
        document.getElementById('attendanceChartValue').textContent = presentPercentage + '%';
    }

    // Update donut chart
    const donutChart = document.querySelector('.donut-chart');
    if (donutChart) {
        const presentDegrees = (presentPercentage / 100) * 360;
        donutChart.style.background = `conic-gradient(#28a745 0deg, #28a745 ${presentDegrees}deg, #dc3545 ${presentDegrees}deg, #dc3545 360deg)`;
    }
}

// ==================== SETTINGS ====================

// Load settings
function loadSettings() {
    const settings = getFromStorage(STORAGE_KEYS.SETTINGS) || {
        schoolName: 'Smart School Management System',
        schoolEmail: 'admin@school.com',
        academicYear: '2025-2026',
        currentSemester: '1',
        emailNotifications: true,
        attendanceAlerts: true,
        systemUpdates: true
    };

    if (document.getElementById('schoolName')) {
        document.getElementById('schoolName').value = settings.schoolName || 'Smart School Management System';
    }
    if (document.getElementById('schoolEmail')) {
        document.getElementById('schoolEmail').value = settings.schoolEmail || 'admin@school.com';
    }
    if (document.getElementById('academicYear')) {
        document.getElementById('academicYear').value = settings.academicYear || '2025-2026';
    }
    if (document.getElementById('currentSemester')) {
        document.getElementById('currentSemester').value = settings.currentSemester || '1';
    }
    if (document.getElementById('emailNotifications')) {
        document.getElementById('emailNotifications').checked = settings.emailNotifications !== false;
    }
    if (document.getElementById('attendanceAlerts')) {
        document.getElementById('attendanceAlerts').checked = settings.attendanceAlerts !== false;
    }
    if (document.getElementById('systemUpdates')) {
        document.getElementById('systemUpdates').checked = settings.systemUpdates !== false;
    }
}

// Handle institution settings save
function handleInstitutionSettings(e) {
    e.preventDefault();
    const settings = getFromStorage(STORAGE_KEYS.SETTINGS) || {};
    
    settings.schoolName = document.getElementById('schoolName').value;
    settings.schoolEmail = document.getElementById('schoolEmail').value;
    settings.academicYear = document.getElementById('academicYear').value;
    
    saveToStorage(STORAGE_KEYS.SETTINGS, settings);
    addActivity('⚙️ Institution settings updated');
    alert('Institution settings saved successfully!');
}

// Handle semester settings save
function handleSemesterSettings(e) {
    e.preventDefault();
    const settings = getFromStorage(STORAGE_KEYS.SETTINGS) || {};
    
    settings.currentSemester = document.getElementById('currentSemester').value;
    settings.semesterStart = document.getElementById('semesterStart').value;
    settings.semesterEnd = document.getElementById('semesterEnd').value;
    
    saveToStorage(STORAGE_KEYS.SETTINGS, settings);
    addActivity('📅 Semester settings updated');
    alert('Semester settings saved successfully!');
}

// Reset all data
function resetAllData() {
    if (confirm('⚠️ WARNING: This will delete ALL data including students, teachers, courses, and attendance records. This action cannot be undone. Are you sure you want to continue?')) {
        if (confirm('This is your final warning. All data will be permanently deleted. Continue?')) {
            localStorage.removeItem(STORAGE_KEYS.STUDENTS);
            localStorage.removeItem(STORAGE_KEYS.TEACHERS);
            localStorage.removeItem(STORAGE_KEYS.ATTENDANCE);
            localStorage.removeItem(STORAGE_KEYS.COURSES);
            // Re-initialize default data
            initializeDefaultAdmin();
            loadOverviewData();
            addActivity('🗑️ All data has been reset');
            alert('All data has been reset successfully!');
        }
    }
}

// Export data
function exportData() {
    const data = {
        students: getFromStorage(STORAGE_KEYS.STUDENTS) || [],
        teachers: getFromStorage(STORAGE_KEYS.TEACHERS) || [],
        attendance: getFromStorage(STORAGE_KEYS.ATTENDANCE) || [],
        courses: getFromStorage(STORAGE_KEYS.COURSES) || [],
        settings: getFromStorage(STORAGE_KEYS.SETTINGS) || {},
        exportDate: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'school_data_' + new Date().toISOString().split('T')[0] + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    addActivity('📥 Data exported successfully');
    alert('Data exported successfully!');
}

