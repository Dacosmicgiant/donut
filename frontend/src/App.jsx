// frontend/src/App.js
// Main app component with authentication

import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import './App.css';
import { AuthContext, AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import HabitList from './components/HabitList';
import AddHabit from './components/AddHabit';
import EntryForm from './components/EntryForm';
import EntriesView from './components/EntriesView';
import Stats from './components/Stats';
import { LogOut } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

function MainApp() {
  const { user, loading, logout } = useContext(AuthContext);
  
  // State management
  const [habits, setHabits] = useState([]);
  const [entries, setEntries] = useState([]);
  const [allEntries, setAllEntries] = useState([]);
  const [selectedHabit, setSelectedHabit] = useState(null);
  const [view, setView] = useState('habits');
  const [authView, setAuthView] = useState('login');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalEntries: 0
  });

  useEffect(() => {
    if (user) {
      loadHabits();
      loadEntries(1);
      loadAllEntriesForStats();
    }
  }, [user]);

  const loadHabits = async () => {
    try {
      const response = await axios.get(`${API_URL}/habits`);
      setHabits(response.data);
    } catch (error) {
      console.error('Error loading habits:', error);
    }
  };

  const loadEntries = async (page = 1) => {
    try {
      const response = await axios.get(`${API_URL}/entries?page=${page}&limit=10`);
      setEntries(response.data.entries);
      setPagination({
        currentPage: response.data.currentPage,
        totalPages: response.data.totalPages,
        totalEntries: response.data.totalEntries
      });
    } catch (error) {
      console.error('Error loading entries:', error);
    }
  };

  const loadAllEntriesForStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/entries?limit=1000`);
      setAllEntries(response.data.entries);
    } catch (error) {
      console.error('Error loading all entries:', error);
    }
  };

  const addHabit = async (habitData) => {
    try {
      const response = await axios.post(`${API_URL}/habits`, habitData);
      setHabits([response.data, ...habits]);
    } catch (error) {
      console.error('Error adding habit:', error);
    }
  };

  const addEntry = async (entryData) => {
    try {
      const response = await axios.post(`${API_URL}/entries`, entryData);
      setEntries([response.data, ...entries]);
      setAllEntries([response.data, ...allEntries]);
      loadHabits();
      loadEntries(1);
    } catch (error) {
      console.error('Error adding entry:', error);
    }
  };

  const deleteHabit = async (id) => {
    try {
      await axios.delete(`${API_URL}/habits/${id}`);
      loadHabits();
    } catch (error) {
      console.error('Error deleting habit:', error);
    }
  };

  const handlePageChange = (newPage) => {
    loadEntries(newPage);
  };

  // Show loading spinner
  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  // Show login/register if not authenticated
  if (!user) {
    if (authView === 'login') {
      return <Login onSwitchToRegister={() => setAuthView('register')} />;
    }
    return <Register onSwitchToLogin={() => setAuthView('login')} />;
  }

  // Main app (user is logged in)
  return (
    <div className="App">
      <header className="app-header">
        <div>
          <h1>HabitShift</h1>
          <p className="tagline">Transform bad habits into good ones</p>
        </div>
        <div className="header-user">
          <span className="user-name">Hi, {user.name}!</span>
          <button onClick={logout} className="btn-logout">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      <nav className="nav-tabs">
        <button 
          className={view === 'habits' ? 'active' : ''}
          onClick={() => setView('habits')}
        >
          My Habits
        </button>
        <button 
          className={view === 'entries' ? 'active' : ''}
          onClick={() => setView('entries')}
        >
          Activity Log
        </button>
        <button 
          className={view === 'stats' ? 'active' : ''}
          onClick={() => setView('stats')}
        >
          Progress
        </button>
      </nav>

      <main className="main-content">
        {view === 'habits' && (
          <>
            <AddHabit onAdd={addHabit} />
            <HabitList 
              habits={habits}
              onSelect={setSelectedHabit}
              onDelete={deleteHabit}
            />
            {selectedHabit && (
              <EntryForm 
                habit={selectedHabit}
                onSubmit={addEntry}
                onClose={() => setSelectedHabit(null)}
              />
            )}
          </>
        )}

        {view === 'entries' && (
          <EntriesView 
            entries={entries}
            allEntries={allEntries}
            pagination={pagination}
            onPageChange={handlePageChange}
          />
        )}

        {view === 'stats' && (
          <Stats habits={habits} entries={allEntries} />
        )}
      </main>
    </div>
  );
}

// Wrap with AuthProvider
function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;