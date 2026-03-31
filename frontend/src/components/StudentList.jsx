function StudentList({ students, onEdit, onDelete }) {
  return (
    <div>
      <h2>Students</h2>

      {students.map((s) => (
        <div key={s._id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <p>{s.name} - {s.email}</p>
          <p>{s.course} | Age: {s.age}</p>

          <button onClick={() => onEdit(s)}>Edit</button>
          <button onClick={() => onDelete(s._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;