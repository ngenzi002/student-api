import { useState } from 'react';
import StudentCard from './StudentCard';

function StudentList({ students, onStudentDeleted, onRefresh }) {
  const [filter, setFilter] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const filteredStudents = students.filter(student =>
    student.first_name.toLowerCase().includes(filter.toLowerCase()) ||
    student.last_name.toLowerCase().includes(filter.toLowerCase())
  );

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === 'name') {
      return (a.first_name + ' ' + a.last_name).localeCompare(
        b.first_name + ' ' + b.last_name
      );
    }
    if (sortBy === 'id') {
      return a.id - b.id;
    }
    return 0;
  });

  return (
    <div className="student-list-container">
      <div className="filters">
        <input
          type="text"
          placeholder="Search by name..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="search-input"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="name">Sort by Name</option>
          <option value="id">Sort by ID</option>
        </select>
        <button onClick={onRefresh} className="btn-refresh">
          Refresh
        </button>
      </div>

      <div className="students-grid">
        {sortedStudents.map(student => (
          <StudentCard
            key={student.id}
            student={student}
            onDeleted={onStudentDeleted}
          />
        ))}
      </div>

      {sortedStudents.length === 0 && filter && (
        <p className="no-results">No students match your search.</p>
      )}
    </div>
  );
}

export default StudentList;
