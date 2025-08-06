import React, { useState } from 'react';
import axios from 'axios';

const App = () => {
  const [data, setData] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');

  // ✅ Update mode state
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  const fetchStudent = async () => {
    try {
      const response = await axios.get('http://localhost:5000/getAllStudent');
      setData(response.data.result);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const Student = { name, email, course };

    try {
      if (editMode) {
        // ✅ Update student if in edit mode
        await axios.put(`http://localhost:5000/updateStudent/${editId}`, Student);
        setEditMode(false);
        setEditId(null);
      } else {
        // ✅ Create student
        await axios.post('http://localhost:5000/CreateStudent', Student);
      }

      // Clear inputs
      setName('');
      setEmail('');
      setCourse('');

      // Refresh data
      fetchStudent();

    } catch (error) {
      console.error("Error in submit:", error);
    }
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/deleteStudent/${id}`);
    fetchStudent();
  };

  // ✅ Fill form for update
  const handleEdit = (student) => {
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
    setEditMode(true);
    setEditId(student.id);
  };

  return (
    <div className="container p-4">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <label className="form-label">Email</label>
          <input
            type="text"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label className="form-label">Course</label>
          <input
            type="text"
            className="form-control"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          {editMode ? 'Update Student' : 'Add'}
        </button>
      </form>

      <h2 className="mt-4">Students Data</h2>

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Update</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {data.map((elem) => (
              <tr key={elem.id}>
                <td>{elem.id}</td>
                <td>{elem.name}</td>
                <td>{elem.email}</td>
                <td>{elem.course}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() => handleEdit(elem)}
                  >
                    Update
                  </button>
                </td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(elem.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center">No Data Available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
