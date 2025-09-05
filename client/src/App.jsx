import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./studentSlice";

function App() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((state) => state.students);

  const [form, setForm] = useState({ name: "", age: "", city: "" });
  const [editId, setEditId] = useState(null); 

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  // Submit form (add or update)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {

      dispatch(updateStudent({ id: editId, updatedData: form }));
      setEditId(null);
    } else {

      dispatch(addStudent(form));
    }


    setForm({ name: "", age: "", city: "" });
  };


  const handleEdit = (student) => {
    setForm({ name: student.name, age: student.age, city: student.city });
    setEditId(student._id); 
  };

  const handleDelete = (id) => {
    dispatch(deleteStudent(id));
  };

  return (
    <div>
      <h1>Students</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />
        <input
          placeholder="City"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />
        <button type="submit">{editId ? "Update Student" : "Add Student"}</button>
      </form>

      {status === "loading" && <p>Loading...</p>}
      {status === "failed" && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {list.map((s) => (
          <li key={s._id}>
            {s.name} ({s.age}) - {s.city}{" "}
            <button onClick={() => handleEdit(s)}>Edit</button>
            <button onClick={() => handleDelete(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
