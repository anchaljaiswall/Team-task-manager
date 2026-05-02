import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // 1. Backend ko request bhejo
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      
      // 2. Token aur User data ko browser ki memory (localStorage) mein save karo
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      alert("Mubarak ho! Login successful.");
      
      // 3. Login ke baad seedha Dashboard par bhej do
      navigate('/dashboard'); 
    } catch (err) {
      alert("Login fail: " + (err.response?.data?.message || "Check email/password"));
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto', marginTop: '50px' }}>
      <form onSubmit={handleLogin} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
        <h2 style={{ textAlign: 'center' }}>Login</h2>
        
        <label>Email Address</label>
        <input 
          type="email" 
          placeholder="Email daalein" 
          style={{ display: 'block', width: '100%', marginBottom: '15px', padding: '10px', boxSizing: 'border-box' }}
          onChange={(e) => setFormData({...formData, email: e.target.value})} 
          required 
        />

        <label>Password</label>
        <input 
          type="password" 
          placeholder="Password daalein" 
          style={{ display: 'block', width: '100%', marginBottom: '15px', padding: '10px', boxSizing: 'border-box' }}
          onChange={(e) => setFormData({...formData, password: e.target.value})} 
          required 
        />

        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Login Karein
        </button>

        <p style={{ marginTop: '15px', textAlign: 'center' }}>
          Account nahi hai? <span onClick={() => navigate('/signup')} style={{ color: 'blue', cursor: 'pointer' }}>Signup karein</span>
        </p>
      </form>
    </div>
  );
};

export default Login;