import React, { useState, useEffect } from 'react';
import './login.css';
import { assets } from '../../assets/assets'; 
import axiosInstance from '../../utils/axiosInstance';


const Login = ({ setIsLoggedIn }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // Checking already logged or not 
    if (localStorage.getItem('convatecAuth') === 'true') {
      setIsLoggedIn(true);
    }
  }, [setIsLoggedIn]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === 'admin' && password === 'admin123') {
      setIsLoggedIn(true);
      setError('');
      localStorage.setItem('congent-token','xyz987')
      localStorage.setItem('convatecAuth', 'true');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <img src={assets.convatec} alt="Logo" className="login-logo" />
        <p className="login-subtext">Please sign in to continue</p>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Enter your username"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="login-button">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
