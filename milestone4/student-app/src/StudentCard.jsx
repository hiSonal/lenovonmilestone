function StudentCard({ student, onDelete }) {
  return (
    <div className="student-card">
      <div className="student-info">
        <h3>{student.name}</h3>
        <p>Age: {student.age}</p>
        <p>Course: {student.course}</p>
      </div>
      <button className="delete-btn" onClick={() => onDelete(student.id)}>
        Delete
      </button>
    </div>
  );
}

export default StudentCard;