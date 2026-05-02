import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Aapke file structure ke hisaab se imports
import Login from './Login'; // Kyunki Login.jsx seedha src mein dikh raha hai
import Signup from './pages/Signup'; // Kyunki Signup pages folder mein hai
import Dashboard from './pages/Dashboard'; // Kyunki Dashboard pages folder mein hai

function App() {
  return (
    <Router>
      <Routes>
        {/* 1. Home path par Login page dikhega */}
        <Route path="/" element={<Login />} />
        
        {/* 2. Login page ka alag route */}
        <Route path="/login" element={<Login />} />
        
        {/* 3. Signup page ka route */}
        <Route path="/signup" element={<Signup />} />
        
        {/* 4. Dashboard ka route jahan login ke baad jana hai */}
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
