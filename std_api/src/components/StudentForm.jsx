import { useState } from 'react';

function StudentForm({ onStudentAdded }) {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    date_of_birth: '',
    gender: 'Male',
    enroll_date: new Date().toISOString().split('T')[0],
    class_id: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (!formData.first_name || !formData.last_name) {
      setError('First name and last name are required');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/student', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to add student');
        setLoading(false);
        return;
      }

      // Reset form
      setFormData({
        first_name: '',
        last_name: '',
        date_of_birth: '',
        gender: 'Male',
        enroll_date: new Date().toISOString().split('T')[0],
        class_id: ''
      });

      onStudentAdded();
    } catch (error) {
      setError(error.message || 'An error occurred');
      setLoading(false);
    }
  };

  return (
    <div className="student-form-container">
      <h2>Add New Student</h2>
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit} className="student-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="first_name">First Name *</label>
            <input
              type="text"
              id="first_name"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              required
              placeholder="John"
            />
          </div>

          <div className="form-group">
            <label htmlFor="last_name">Last Name *</label>
            <input
              type="text"
              id="last_name"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              required
              placeholder="Doe"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date_of_birth">Date of Birth</label>
            <input
              type="date"
              id="date_of_birth"
              name="date_of_birth"
              value={formData.date_of_birth}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="enroll_date">Enrollment Date</label>
            <input
              type="date"
              id="enroll_date"
              name="enroll_date"
              value={formData.enroll_date}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="class_id">Class ID</label>
            <input
              type="number"
              id="class_id"
              name="class_id"
              value={formData.class_id}
              onChange={handleChange}
              placeholder="e.g., 101"
            />
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-submit">
          {loading ? 'Adding...' : 'Add Student'}
        </button>
      </form>
    </div>
  );
}

export default StudentForm;
