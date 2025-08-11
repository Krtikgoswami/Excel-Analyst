import React, { useState } from 'react';
import '../App.css';  // ek level upar jaake access karo

import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AuthForm = ({ isLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const endpoint = isLogin
        ? 'http://localhost:5000/api/auth/login'
        : 'http://localhost:5000/api/auth/signup';

      const response = await axios.post(endpoint, {
        username,
        password,
      });

      const { token, user } = response.data;

      // Save token + user to localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      // Redirect based on role
      if (user.role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Auth error:', error.response?.data || error.message);
      alert(error.response?.data?.error || 'Authentication failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h3>{isLogin ? 'Login' : 'Sign Up'}</h3>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      <button type="submit">{isLogin ? 'Login' : 'Sign Up'}</button>
    </form>
  );
};

export default AuthForm;
