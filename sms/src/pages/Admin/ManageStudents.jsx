import React, { useState, useEffect } from "react";
import Body from "../../components/Body";

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [ setSelectedStudent] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStudents([
      { id: 1, name: "John Doe", email: "john@mail.com", department: "CSE" },
      { id: 2, name: "Jane Smith", email: "jane@mail.com", department: "ECE" },
      { id: 3, name: "Mark Lee", email: "mark@mail.com", department: "ME" },
    ]);
  }, []);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <Body
      title="Manage Students"
      actions={
        <button onClick={() => setShowModal(true)}>Add Student</button>
      }
    >
      <input
        type="text"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.department}</td>
              <td>
                <button onClick={() => setSelectedStudent(student)}>
                  View
                </button>
                <button onClick={() => handleDelete(student.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="modal">
          <h3>Add New Student</h3>
          <form>
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <input type="text" placeholder="Department" />
            <button type="submit">Save</button>
          </form>
          <button onClick={() => setShowModal(false)}>Close</button>
        </div>
      )}
    </Body>
  );
};

export default ManageStudents;