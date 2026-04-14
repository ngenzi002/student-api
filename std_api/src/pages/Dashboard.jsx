import { useState, useEffect } from 'react';
import StudentForm from '../components/StudentForm';
import StudentList from '../components/StudentList';

function Dashboard({ user, setUser }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  // Fetch students
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3000/students', {
        credentials: 'include'
      });

      if (!response.ok) {
        if (response.status === 401) {
          setUser(null);
          return;
        }
        throw new Error('Failed to fetch students');
      }

      const data = await response.json();
      setStudents(data);
      setError('');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:3000/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleStudentAdded = () => {
    setShowForm(false);
    fetchStudents();
  };

  const handleStudentDeleted = () => {
    fetchStudents();
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>Student Management System</h1>
          <p className="welcome-text">Welcome, {user.username}!</p>
        </div>
        <button onClick={handleLogout} className="btn-logout">
          Logout
        </button>
      </header>

      <main className="dashboard-main">
        <div className="actions-bar">
          <button 
            onClick={() => setShowForm(!showForm)}
            className={`btn-add ${showForm ? 'btn-cancel' : ''}`}
          >
            {showForm ? 'Cancel' : '+ Add Student'}
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {showForm && (
          <StudentForm onStudentAdded={handleStudentAdded} />
        )}

        {loading ? (
          <p className="loading">Loading students...</p>
        ) : students.length === 0 ? (
          <p className="no-data">No students found. Add one to get started!</p>
        ) : (
          <StudentList 
            students={students} 
            onStudentDeleted={handleStudentDeleted}
            onRefresh={fetchStudents}
          />
        )}
      </main>
    </div>
  );
}

export default Dashboard;
