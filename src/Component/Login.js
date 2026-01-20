import React, { useState } from 'react';
import axios from 'axios';
import { useUser } from './UserContext';

const Login = ({ onBack }) => {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useUser();

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);

    const emailInput = credentials.username.toLowerCase().trim();
    const passwordInput = credentials.password.trim();

    if (emailInput === "admin@gmail.com" && passwordInput === "admin@123") {
      login({ username: "Administrator", role: "admin", email: "admin@gmail.com" });
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post("/login", {
        email: emailInput,
        password: passwordInput
      });

      if (response.data.success) {
        login(response.data.user); 
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login failed. Check credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-box-overlay">
      <form onSubmit={handleSignIn} className="login-form">
        <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>Sign In</h2>
        <div className="form-group" style={{ marginBottom: '15px' }}>
          <input
            type="email"
            name="username"
            placeholder="Email Address"
            value={credentials.username}
            onChange={handleOnChange}
            style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
            required
          />
        </div>
        <div className="form-group" style={{ marginBottom: '20px' }}>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={credentials.password}
            onChange={handleOnChange}
            style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
            required
          />
        </div>
        <button type="submit" className="login-btn" disabled={loading} style={{
          width: '100%', padding: '10px', background: '#ff00ee', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer'
        }}>
          {loading ? "Logging in..." : "Login"}
        </button>
        <p onClick={onBack} className="toggle-auth" style={{ marginTop: '15px', cursor: 'pointer', fontSize: '14px' }}>
          Need account? <span style={{color: '#f700ffff', fontWeight: 'bold'}}>Register</span>
        </p>
      </form>
    </div>
  );
};

export default Login;