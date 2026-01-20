import React, { useState } from 'react';
import axios from 'axios';
import { MdClose } from "react-icons/md";
import { useUser } from './UserContext';

const Register = ({ onBack }) => {
  const { login } = useUser();
  const [regData, setRegData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setRegData(prev => ({ ...prev, [name]: value }));
  };

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (regData.password !== regData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await axios.post("/register", {
          username: regData.username,
          email: regData.email,
          password: regData.password
      });

      if (response.data.success) {
        login({ username: regData.username });

        alert("Registration Successful!");
        onBack();
      }
    } catch (error) {
      console.error("Backend Error:", error);
      alert("Registration failed. Try a different username or check server.");
    }
  };

  return (
    <div className="addContainer">
      <form onSubmit={handleSignUp}>
        <div className="close-btn" onClick={onBack}><MdClose/></div>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Create Account</h2>

        <label>Username:</label>
        <input type="text" name="username" onChange={handleOnChange} value={regData.username} required />

        <label>Email:</label>
        <input type="email" name="email" onChange={handleOnChange} value={regData.email} required />

        <label>Password:</label>
        <input type="password" name="password" onChange={handleOnChange} value={regData.password} required />

        <label>Confirm Password:</label>
        <input type="password" name="confirmPassword" onChange={handleOnChange} value={regData.confirmPassword} required />

        <button type="submit" className="btn" style={{ backgroundColor: '#ff00eeff', color: 'white' }}>
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default Register;