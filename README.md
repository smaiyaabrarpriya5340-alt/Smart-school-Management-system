# Smart School Management System (SSMS)

A comprehensive web-based school management system built with HTML, CSS, and JavaScript, using LocalStorage for data persistence.

## Features

### 🎯 Key Features
- **Student Registration**: Easy student registration with email and password
- **Teacher Management**: Add and manage teachers with subject and class assignments
- **Attendance Tracking**: Mark and view attendance for students by class and date
- **Multi-User Dashboard**: Separate dashboards for Administrators, Teachers, and Students

### 👥 User Roles

#### Administrator
- View and manage all students
- Add and manage teachers
- View attendance records across all classes
- View system statistics

#### Teacher
- View assigned classes
- Mark attendance for students
- View attendance records for assigned classes

#### Student
- View personal profile
- View personal attendance records
- Check attendance percentage

## Getting Started

### Installation
1. Download or clone the project files
2. Open `index.html` in a modern web browser
3. No server or database setup required - everything runs in the browser!

### Default Login Credentials

**Administrator:**
- Email: `admin@school.com`
- Password: `admin123`
- Role: `Administrator`

**Teacher (for testing):**
- Email: `teacher@school.com`
- Password: `teacher123`
- Role: `Teacher`

## Usage Guide

### For Administrators

1. **Login** with admin credentials
2. **Add Students**: Click "Add New Student" button in the Students section
3. **Add Teachers**: Click "Add New Teacher" button in the Teachers section
   - Assign classes to teachers (comma-separated, e.g., "Class A, Class B")
4. **View Attendance**: Select class and date, then click "View Attendance"
5. **View Statistics**: Check the Statistics section for system overview

### For Teachers

1. **Login** with teacher credentials
2. **View Classes**: See all assigned classes in "My Classes"
3. **Mark Attendance**:
   - Select a class and date
   - Click "Load Students"
   - Mark each student as Present or Absent
4. **View Attendance**: Select class and date to view attendance records

### For Students

1. **Register**: Click "Register as Student" on the login page
   - Fill in all required information
   - Student ID must be unique
2. **Login** with registered credentials
3. **View Profile**: See personal information
4. **View Attendance**: Select a month to view attendance history and statistics

## Technical Details

### Technologies Used
- **HTML5**: Structure and semantic markup
- **CSS3**: Modern styling with gradients, flexbox, and grid
- **JavaScript (ES6+)**: Logic and interactivity
- **LocalStorage API**: Client-side data persistence

### Data Storage
All data is stored in the browser's LocalStorage:
- User accounts (students, teachers, admin)
- Student records
- Teacher records
- Attendance records

### Browser Compatibility
Works on all modern browsers:
- Chrome (recommended)
- Firefox
- Edge
- Safari

## Project Structure

```
sumiyya/
├── index.html      # Main HTML file with all pages
├── styles.css      # All styling and responsive design
├── script.js       # All JavaScript functionality
└── README.md       # This file
```

## Features in Detail

### Student Registration
- Full name, email, password
- Unique Student ID
- Class assignment
- Automatic account creation

### Teacher Management
- Full name, email, password
- Unique Teacher ID
- Subject assignment
- Multiple class assignments

### Attendance System
- Date-based attendance marking
- Class-wise filtering
- Present/Absent status
- Monthly attendance reports for students
- Attendance percentage calculation

## Responsive Design
The system is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## Security Notes
⚠️ **Important**: This is a client-side only application for demonstration purposes. For production use:
- Implement proper backend authentication
- Use secure password hashing
- Add server-side validation
- Implement proper database storage

## Future Enhancements
Potential features to add:
- Grade management
- Assignment submission
- Parent portal
- Notifications system
- Export attendance reports
- Email notifications

## Support
For issues or questions, please refer to the code comments or contact the development team.

---

**Note**: All data is stored locally in your browser. Clearing browser data will remove all records.

