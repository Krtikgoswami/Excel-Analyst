import React, { useState, useEffect } from 'react';
import AuthForm from './Components/AuthForm';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UploadHistory from './Components/UploadHistory';

import axios from 'axios';
import './App.css';

const App = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (storedUser) setUserData(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setUserData(null);
    setShowForm(false);
  };
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthForm />} />
        {/* <Route path="/user-dashboard" element={<UserDashboard />} /> */}
        {/* <Route path="/admin-dashboard" element={<AdminDashboard />} /> */}
        {/* Aur bhi routes add karo agar chahiye */}
      </Routes>
    </Router>
  );
}

  const handleAuth = async (formData) => {
    try {
      const endpoint = isLogin
        ? 'http://localhost:5000/api/auth/login'
        : 'http://localhost:5000/api/auth/signup';

      const response = await axios.post(endpoint, formData);
      const user = isLogin ? response.data.user : { name: formData.name, role: 'user' };

      localStorage.setItem('loggedInUser', JSON.stringify(user));
      setUserData(user);
      setShowForm(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Auth failed');
      console.error('Auth error:', err);
    }
  };

  const renderDashboard = () => {
    if (!userData) return null;

    const isAdmin = userData.role === 'admin';

    return (
      <div className="dashboard">
        <h2>Welcome, {userData.name} ({userData.role})</h2>
        <button onClick={handleLogout}>Logout</button>

        <UploadHistory />

        {isAdmin && <AdminPanel />}
      </div>
    );
  };

  return (
    <div className="App">
      <div className="navbar">
        <button onClick={() => { setIsLogin(true); setShowForm(true); }}>Login</button>
        <button onClick={() => { setIsLogin(false); setShowForm(true); }}>SignUp</button>
      </div>

      {showForm && <AuthForm isLogin={isLogin} onAuth={handleAuth} />}

      {renderDashboard()}
    </div>
  );
};

const AdminPanel = () => {
  // Placeholder for real admin logic — you can fetch users from backend in future
  return (
    <div className="admin-panel">
      <h3>Admin Panel</h3>
      <p>Here you can add logic to promote users, etc.</p>
    </div>
  );
};

export default App;
