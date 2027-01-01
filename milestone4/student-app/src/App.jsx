import { useState } from 'react';
import StudentCard from './StudentCard';
import './App.css';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Amit Sharma', age: 20, course: 'BCA' },
    { id: 2, name: 'Riya Patil', age: 21, course: 'BSc Computer Science' },
  ]);

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('');

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!name.trim() || !age.trim() || !course.trim()) return;

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      age: Number(age),
      course: course.trim(),
    };

    setStudents([...students, newStudent]);
    setName('');
    setAge('');
    setCourse('');
  };

  const handleDeleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div className="app-container">
      <h1>Student Management App</h1>

      <form className="student-form" onSubmit={handleAddStudent}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />
        <button type="submit">Add Student</button>
      </form>

      <div className="student-list">
        {students.length === 0 ? (
          <p className="empty-message">No students found. Add one above.</p>
        ) : (
          students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={handleDeleteStudent}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;