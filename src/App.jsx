import { useEffect, useState } from "react";
import {
  getUsers,
  createUser,
  deleteUser,
  updateUser, // 👈 add this in your API file
} from "./api/userApi";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null); // 👈 track editing user

  const fetchUsers = async () => {
    const res = await getUsers();
    setUsers(res.data || []);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      // ✏️ UPDATE
      await updateUser(editId, { name, email });
      setEditId(null);
    } else {
      // ➕ CREATE
      await createUser({ name, email });
    }

    setName("");
    setEmail("");
    fetchUsers();
  };

  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditId(user.id);
  };

  const handleDelete = async (id) => {
    await deleteUser(id);
    fetchUsers();
  };

  const handleCancel = () => {
    setEditId(null);
    setName("");
    setEmail("");
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: "center", color: "#333" }}>
        User CRUD App
      </h1>

      {/* Form */}
      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <button type="submit" style={submitBtn}>
          {editId ? "Update User" : "Add User"}
        </button>

        {editId && (
          <button
            type="button"
            onClick={handleCancel}
            style={cancelBtn}
          >
            Cancel
          </button>
        )}
      </form>

      {/* List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {users.map((user) => (
          <li key={user.id} style={cardStyle}>
            <span>
              {user.name} - {user.email}
            </span>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => handleEdit(user)}
                style={editBtn}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(user.id)}
                style={deleteBtn}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* 🎨 Styles */
const containerStyle = {
  maxWidth: "500px",
  margin: "40px auto",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  fontFamily: "Arial",
  backgroundColor: "#f9f9f9",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  marginBottom: "20px",
};

const inputStyle = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const submitBtn = {
  padding: "10px",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "#4CAF50",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold",
};

const cancelBtn = {
  padding: "10px",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "#999",
  color: "white",
  cursor: "pointer",
};

const editBtn = {
  padding: "6px 10px",
  borderRadius: "5px",
  border: "none",
  backgroundColor: "#ffa500",
  color: "white",
  cursor: "pointer",
};

const deleteBtn = {
  padding: "6px 10px",
  borderRadius: "5px",
  border: "none",
  backgroundColor: "#ff4d4d",
  color: "white",
  cursor: "pointer",
};

const cardStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px",
  marginBottom: "10px",
  backgroundColor: "white",
  borderRadius: "6px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
};

export default App;