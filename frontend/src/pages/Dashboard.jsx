import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [title, setTitle] = useState('');
    const [tasks, setTasks] = useState([]);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const fetchTasks = async (authToken) => {
        try {
            // FIX: Yahan backticks (`) hain variable pass karne ke liye
            const res = await axios.get('http://localhost:5000/api/tasks', {
                headers: { Authorization: `Bearer ${authToken}` }
            });
            setTasks(res.data);
        } catch (err) {
            console.error("Fetch error:", err);
        }
    };

    useEffect(() => {
        if (!token) {
            navigate('/login');
        } else {
            fetchTasks(token);
        }
    }, [token, navigate]);

    const handleSaveTask = async (e) => {
        e.preventDefault();
        if (!title) return alert("Pehle kuch likho!");
        try {
            await axios.post('http://localhost:5000/api/tasks', 
                { title: title }, 
                { headers: { Authorization: `Bearer ${token}`c } }
            );
            alert("Task Save Ho Gaya!");
            setTitle('');
            fetchTasks(token);
        } catch (err) {
            alert("Backend connection error!");
        }
    };

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2>Dashboard</h2>
            <form onSubmit={handleSaveTask}>
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Naya task..." />
                <button type="submit">Save</button>
            </form>
            <div style={{ marginTop: '20px' }}>
                {tasks.map((t, i) => (
                    <div key={i} style={{ borderBottom: '1px solid #ccc', padding: '10px' }}>{t.title}</div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;