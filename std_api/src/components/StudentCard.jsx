import { useState } from 'react';

function StudentCard({ student, onDeleted }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    first_name: student.first_name,
    last_name: student.last_name,
    date_of_birth: student.date_of_birth || '',
    gender: student.gender || 'Male',
    enroll_date: student.enroll_date || '',
    class_id: student.class_id || ''
  });

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return;
    }

    setIsDeleting(true);
    setError('');

    try {
      const response = await fetch(`http://localhost:3000/students/${student.id}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || 'Failed to delete student');
        setIsDeleting(false);
        return;
      }

      onDeleted();
    } catch (error) {
      setError(error.message || 'An error occurred');
      setIsDeleting(false);
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveEdit = async () => {
    setError('');

    try {
      const response = await fetch(`http://localhost:3000/students/${student.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(editData)
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || 'Failed to update student');
        return;
      }

      setIsEditing(false);
      onDeleted(); // Refresh the list
    } catch (error) {
      setError(error.message || 'An error occurred');
    }
  };

  if (isEditing) {
    return (
      <div className="student-card editing">
        <h3>Edit Student</h3>
        {error && <div className="error-message">{error}</div>}
        
        <div className="edit-form">
          <div className="form-row-short">
            <input
              type="text"
              name="first_name"
              value={editData.first_name}
              onChange={handleEditChange}
              placeholder="First Name"
            />
            <input
              type="text"
              name="last_name"
              value={editData.last_name}
              onChange={handleEditChange}
              placeholder="Last Name"
            />
          </div>

          <div className="form-row-short">
            <input
              type="date"
              name="date_of_birth"
              value={editData.date_of_birth}
              onChange={handleEditChange}
            />
            <select
              name="gender"
              value={editData.gender}
              onChange={handleEditChange}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-row-short">
            <input
              type="date"
              name="enroll_date"
              value={editData.enroll_date}
              onChange={handleEditChange}
            />
            <input
              type="number"
              name="class_id"
              value={editData.class_id}
              onChange={handleEditChange}
              placeholder="Class ID"
            />
          </div>

          <div className="edit-actions">
            <button onClick={handleSaveEdit} className="btn-save">Save</button>
            <button onClick={() => setIsEditing(false)} className="btn-cancel">Cancel</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`student-card ${error ? 'has-error' : ''}`}>
      {error && <div className="error-message">{error}</div>}
      
      <div className="student-info">
        <h3>
          {student.first_name} {student.last_name}
        </h3>
        <p className="student-id">ID: {student.id}</p>
        
        {student.date_of_birth && (
          <p><strong>DOB:</strong> {new Date(student.date_of_birth).toLocaleDateString()}</p>
        )}
        {student.gender && (
          <p><strong>Gender:</strong> {student.gender}</p>
        )}
        {student.enroll_date && (
          <p><strong>Enrolled:</strong> {new Date(student.enroll_date).toLocaleDateString()}</p>
        )}
        {student.class_id && (
          <p><strong>Class:</strong> {student.class_id}</p>
        )}
      </div>

      <div className="student-actions">
        <button 
          onClick={() => setIsEditing(true)}
          className="btn-edit"
        >
          Edit
        </button>
        <button 
          onClick={handleDelete}
          disabled={isDeleting}
          className="btn-delete"
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  );
}

export default StudentCard;
