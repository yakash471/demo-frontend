const API = import.meta.env.VITE_API_URL;

// GET all users
export const getUsers = async () => {
  const res = await fetch(`${API}/users`);
  return res.json();
};

// CREATE user
export const createUser = async (data) => {
  const res = await fetch(`${API}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

// UPDATE user
export const updateUser = async (id, data) => {
  const res = await fetch(`${API}/users/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

// DELETE user
export const deleteUser = async (id) => {
  const res = await fetch(`${API}/users/${id}`, {
    method: "DELETE",
  });

  return res.json();
};