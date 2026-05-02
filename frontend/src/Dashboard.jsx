import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  // Page khulne par check karo ki user login hai ya nahi
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    } else {
      setUserName(user ? user.name : "User");
      fetchTasks(token);
    }
  }, [navigate]);

  // Database se tasks lekar aane wala function
  const fetchTasks = async (token) => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks', {
        headers: { Authorization: token }
      });
      setTasks(res.data);
    } catch (err) {
      console.log("Tasks load nahi ho paye");
    }
  };

  // Naya task save karne wala function
  const handleAddTask = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:5000/api/tasks', 
        { title, description },
        { headers: { Authorization: token } }
      );
      setTitle(''); // Box khali kar do
      setDescription('');
      fetchTasks(token); // List refresh karo
      alert("Mubarak ho! Task save ho gaya.");
    } catch (err) {
      alert("Error: Task save nahi hua. Check karo backend chal raha hai?");
    }
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Namaste, {userName}! 👋</h1>
        <button onClick={() => { localStorage.clear(); navigate('/login'); }} style={{ padding: '8px 15px', cursor: 'pointer' }}>Logout</button>
      </div>
      
      <hr />

      {/* Task Add karne ka Dibba (Box) */}
      <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', maxWidth: '500px', margin: '20px 0' }}>
        <h3>+ Naya Task Likhein</h3>
        <form onSubmit={handleAddTask}>
          <input 
            type="text" placeholder="Kya kaam karna hai?" value={title}
            onChange={(e) => setTitle(e.target.value)} required
            style={{ display: 'block', width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
          <textarea 
            placeholder="Details (Optional)" value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ display: 'block', width: '100%', padding: '12px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box', height: '80px' }}
          />
          <button type="submit" style={{ width: '100%', padding: '12px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>
            Save Task
          </button>
        </form>
      </div>

      {/* Purane Tasks yahan dikhenge */}
      <h3>Aapki List:</h3>
      <div style={{ display: 'grid', gap: '15px' }}>
        {tasks.length === 0 ? <p>Abhi koi task nahi hai. Upar se add karein!</p> : tasks.map((t) => (
          <div key={t._id} style={{ background: 'white', padding: '15px', borderRadius: '8px', borderLeft: '5px solid #007bff' }}>
            <h4 style={{ margin: '0 0 5px 0' }}>{t.title}</h4>
            <p style={{ margin: '0', color: '#666' }}>{t.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;