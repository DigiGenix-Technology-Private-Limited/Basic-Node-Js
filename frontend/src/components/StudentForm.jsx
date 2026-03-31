import { useState, useEffect } from "react";

function StudentForm({ onSubmit, selectedStudent }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    age: "",
  });

  useEffect(() => {
    if (selectedStudent) {
      setForm(selectedStudent);
    }
  }, [selectedStudent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ name: "", email: "", course: "", age: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="course" placeholder="Course" value={form.course} onChange={handleChange} />
      <input name="age" placeholder="Age" value={form.age} onChange={handleChange} />
      <button type="submit">
        {selectedStudent ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default StudentForm;