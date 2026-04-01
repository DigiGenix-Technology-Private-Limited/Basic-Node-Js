import { useEffect, useState } from "react";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../api/studentApi";

function StudentPage() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const loadStudents = async () => {
    const data = await getStudents();
    console.log(data);
    setStudents(data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (form) => {
    if (selectedStudent) {
      await updateStudent(selectedStudent._id, form);
      setSelectedStudent(null);
    } else {
      await createStudent(form);
    }
    loadStudents();
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    loadStudents();
  };

  return (
    <div>
      <h1>Student Management</h1>

      <StudentForm onSubmit={handleSubmit} selectedStudent={selectedStudent} />

      <StudentList
        students={students}
        onEdit={setSelectedStudent}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default StudentPage;