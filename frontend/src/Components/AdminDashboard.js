// src/components/AdminDashboard.js
import React, { useEffect, useState } from 'react';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const currentUser = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetch('http://localhost:5000/api/users') // backend route
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const makeAdmin = (id) => {
    fetch(`http://localhost:5000/api/users/${id}/make-admin`, {
      method: 'PUT',
    })
      .then((res) => res.json())
      .then(() => {
        alert('User promoted to admin!');
        // reload users
        fetch('http://localhost:5000/api/users')
          .then((res) => res.json())
          .then((data) => setUsers(data));
      });
  };

  return (
    <div className="admin-dashboard">
      <h2>🛠 Admin Dashboard</h2>
      {currentUser?.role !== 'admin' ? (
        <p>❌ You are not authorized to view this page.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  {u.role !== 'admin' && (
                    <button onClick={() => makeAdmin(u._id)}>Make Admin</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminDashboard;
