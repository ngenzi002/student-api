# Student Management System with Session-Based Authentication

A full-stack application for managing students with session-based authentication using Node.js/Express backend and React frontend.

## Features

- **Session-Based Authentication**
  - User registration with password validation
  - Secure login with hashed passwords (bcryptjs)
  - Session management with express-session
  - Automatic session expiration (24 hours)
  - Logout functionality

- **Student Management**
  - Create new students
  - View all students
  - Update student information
  - Delete students
  - Search and filter students
  - Sort by name or ID

## Project Structure

```
Student-api/
├── package.json              # Backend dependencies
├── index.js                  # Express server & main routes
├── db.js                     # MySQL database connection
├── migration.sql             # Database schema
├── routes/
│   └── auth.js              # Authentication routes
└── std_api/
    ├── package.json         # Frontend dependencies
    ├── vite.config.js       
    ├── src/
    │   ├── App.jsx          # Main app component
    │   ├── App.css          # Styles
    │   ├── main.jsx         # Entry point
    │   ├── pages/
    │   │   ├── Login.jsx    # Login page
    │   │   ├── Register.jsx # Register page
    │   │   └── Dashboard.jsx# Main dashboard
    │   └── components/
    │       ├── StudentForm.jsx
    │       ├── StudentList.jsx
    │       └── StudentCard.jsx
```

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Installation

### 1. Backend Setup

```bash
cd Student-api
npm install
```

### 2. Database Setup

1. Open MySQL and create a database:
```sql
CREATE DATABASE school_management;
```

2. Run the migration:
```sql
-- Open migration.sql file and execute it in MySQL
-- Or run from command line:
mysql -u root school_management < migration.sql
```

### 3. Update Database Credentials

Edit `db.js` and update your MySQL credentials:
```javascript
const db = mysql.createConnection({
    host: "localhost",
    user: 'your_username',    // Change this
    password: 'your_password', // Change this
    database: 'school_management'
});
```

### 4. Frontend Setup

```bash
cd std_api
npm install
```

## Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd Student-api
npm run dev
```
Backend runs on: `http://localhost:3000`

**Terminal 2 - Frontend:**
```bash
cd Student-api/std_api
npm run dev
```
Frontend runs on: `http://localhost:5173`

### Production Mode

**Backend:**
```bash
npm start
```

**Frontend:**
```bash
npm run build
npm run preview
```

## API Endpoints

### Authentication Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login user |
| POST | `/auth/logout` | Logout user |
| GET | `/auth/check` | Check authentication status |

### Student Routes (Protected - Requires Authentication)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get student by ID |
| POST | `/student` | Create new student |
| PUT | `/students/:id` | Update student |
| DELETE | `/students/:id` | Delete student |
| GET | `/me` | Get current user info |

## API Request Examples

### Register
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Student
```bash
curl -X POST http://localhost:3000/student \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "date_of_birth": "2005-01-15",
    "gender": "Male",
    "enroll_date": "2023-09-01",
    "class_id": 101
  }'
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Students Table
```sql
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    date_of_birth DATE,
    gender VARCHAR(20),
    enroll_date DATE,
    class_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Security Features

- **Password Hashing**: Uses bcryptjs with salt rounds for secure password storage
- **Session Security**: 
  - HttpOnly cookies to prevent XSS attacks
  - 24-hour session expiration
  - Session destruction on logout
- **CORS**: Configured with specific allowed origins
- **Protected Routes**: All student endpoints require authentication

## Configuration

### Session Configuration (index.js)
```javascript
app.use(session({
    secret: 'your-secret-key', // Change in production
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: false,      // Set to true for HTTPS
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24 // 24 hours
    }
}));
```

## Troubleshooting

### Connection Refused
- Ensure MySQL server is running
- Check database credentials in `db.js`

### CORS Errors
- Verify frontend URL is in `allowedOrigins` array
- Ensure `credentials: 'include'` is set in fetch requests

### Session Not Persisting
- Check that cookies are being sent with `credentials: 'include'`
- Verify session secret is the same on all connections

### Port Already in Use
- Backend: `lsof -i :3000` then `kill -9 <PID>`
- Frontend: `lsof -i :5173` then `kill -9 <PID>`

## Performance Considerations

- Database queries use parameterized queries to prevent SQL injection
- SESSION_STORE can be replaced with Redis for production
- Consider adding pagination for large student lists

## Future Enhancements

- [ ] Implement pagination
- [ ] Add role-based access control (Admin/Teacher/Student)
- [ ] Email verification on registration
- [ ] Password reset functionality
- [ ] Student attendance tracking
- [ ] Grade management system
- [ ] Export data to CSV/PDF
- [ ] Dark mode support

## License

ISC

## Support

For issues or questions, please check the troubleshooting section or create an issue in the repository.
