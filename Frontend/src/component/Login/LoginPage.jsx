import React, { useState, useEffect } from 'react';
import './LoginPage.css'; // Import the CSS file

const LoginPage = () => {
  // State to manage form inputs
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent page reload
    if (userId && password) {
      alert(`Login functionality would be implemented here.\nUser ID: ${userId}`);
      // Add your login logic here (e.g., API call)
    } else {
      alert('Please fill in all fields.');
    }
  };

  // Handle "Forgot Password" click
  const handleForgotPassword = () => {
    alert('Forgot password functionality would redirect to a password recovery page.');
  };

  // Effect for entry animation
  useEffect(() => {
    const loginCard = document.querySelector('.login-card');
    if (loginCard) {
      loginCard.style.opacity = '0';
      loginCard.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
        loginCard.style.transition = 'all 0.6s ease';
        loginCard.style.opacity = '1';
        loginCard.style.transform = 'translateY(0)';
      }, 100);
    }
  }, []); // Empty dependency array ensures this runs only once when the component mounts

  return (
    <>
      <header className="header">
        <div className="header-content">
          <div className="header-logo"></div>
          <div className="header-text">
            <h1>National Institute Of Technology</h1>
            <p>Jamshedpur</p>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="login-card">
          <div className="welcome-section">
            <h2 className="welcome-title">Welcome Back</h2>
            <p className="welcome-subtitle">Please sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="userId">User ID</label>
              <input
                type="text"
                id="userId"
                name="userId"
                className="form-input"
                placeholder="Enter your User ID"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className="form-input"
                placeholder="Enter your Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-btn">
              Sign In
            </button>

            <div className="forgot-password">
              <a href="#" onClick={handleForgotPassword}>
                Forgot Password?
              </a>
            </div>
          </form>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-content">
          <h3>National Institute Of Technology Jamshedpur</h3>
          <p>Excellence in Technical Education & Research</p>
          <p>Adityapur-1, Jamshedpur - 831014, Jharkhand, India</p>
          <div className="footer-links">
            © 2025 NIT Jamshedpur. All rights reserved. | Privacy Policy | Terms of Service
          </div>
        </div>
      </footer>
    </>
  );
};

export default LoginPage;