import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      // API call register karne ke liye
      await axios.post('http://localhost:5000/api/auth/register', formData);
      alert("Registration successful! Ab login karo.");
      navigate('/'); // Signup ke baad Login page par bhej dega
    } catch (err) {
      alert("Signup fail: " + (err.response?.data?.message || "Error check karo"));
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
      <form onSubmit={handleSignup}>
        <h2>Sign Up</h2>
        <input 
          type="text" 
          placeholder="Apna Naam" 
          style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
          onChange={(e) => setFormData({...formData, name: e.target.value})} 
          required 
        />
        <input 
          type="email" 
          placeholder="Email Address" 
          style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
          onChange={(e) => setFormData({...formData, email: e.target.value})} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '8px' }}
          onChange={(e) => setFormData({...formData, password: e.target.value})} 
          required 
        />
        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none' }}>
          Register
        </button>
        <p onClick={() => navigate('/')} style={{ cursor: 'pointer', color: 'blue', marginTop: '10px', textAlign: 'center' }}>
          Pehle se account hai? Login karo
        </p>
      </form>
    </div>
  );
};

export default Signup;