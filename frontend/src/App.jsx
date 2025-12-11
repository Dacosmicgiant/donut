// frontend/src/App.jsx - Updated with Landing Page
import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext, AuthProvider } from './context/AuthContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import HabitList from './components/HabitList';
import AddHabit from './components/AddHabit';
import EntryForm from './components/EntryForm';
import EntriesView from './components/EntriesView';
import Calendar from './components/Calendar';
import Analytics from './components/Analytics';
import DateEntriesModal from './components/DateEntriesModal';
import { LogOut, BarChart3, CalendarDays, List, Home } from 'lucide-react';
import DonutIcon from './components/DonutIcon';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function MainApp() {
  const { user, loading, logout } = useContext(AuthContext);
  
  const [habits, setHabits] = useState([]);
  const [entries, setEntries] = useState([]);
  const [allEntries, setAllEntries] = useState([]);
  const [selectedHabit, setSelectedHabit] = useState(null);
  const [view, setView] = useState('home');
  const [authView, setAuthView] = useState('landing'); // Default to landing
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalEntries: 0
  });
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDateEntries, setSelectedDateEntries] = useState([]);
  const [error, setError] = useState(null);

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
      setError(null);
    } catch (error) {
      console.error('Error loading habits:', error);
      setError('Failed to load habits. Please try again.');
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
      setError(null);
    } catch (error) {
      console.error('Error loading entries:', error);
      setError('Failed to load entries. Please try again.');
    }
  };

  const loadAllEntriesForStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/entries?limit=1000`);
      setAllEntries(response.data.entries);
      setError(null);
    } catch (error) {
      console.error('Error loading all entries:', error);
    }
  };

  const addHabit = async (habitData) => {
    try {
      const response = await axios.post(`${API_URL}/habits`, habitData);
      setHabits([response.data, ...habits]);
      setError(null);
    } catch (error) {
      console.error('Error adding habit:', error);
      setError('Failed to add habit. Please try again.');
    }
  };

  const addEntry = async (entryData) => {
    try {
      const response = await axios.post(`${API_URL}/entries`, entryData);
      setEntries([response.data, ...entries]);
      setAllEntries([response.data, ...allEntries]);
      loadHabits();
      loadEntries(1);
      loadAllEntriesForStats();
      setError(null);
    } catch (error) {
      console.error('Error adding entry:', error);
      setError('Failed to add entry. Please try again.');
    }
  };

  const deleteHabit = async (id) => {
    if (!window.confirm('Are you sure you want to archive this habit?')) {
      return;
    }
    
    try {
      await axios.delete(`${API_URL}/habits/${id}`);
      loadHabits();
      setError(null);
    } catch (error) {
      console.error('Error deleting habit:', error);
      setError('Failed to delete habit. Please try again.');
    }
  };

  const handlePageChange = (newPage) => {
    loadEntries(newPage);
  };

  const handleDateSelect = (date, dayEntries) => {
    setSelectedDate(date);
    setSelectedDateEntries(dayEntries);
  };

  const closeModal = () => {
    setSelectedDate(null);
    setSelectedDateEntries([]);
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  // Show auth views for unauthenticated users
  if (!user) {
    if (authView === 'landing') {
      return (
        <Landing 
          onLogin={() => setAuthView('login')} 
          onRegister={() => setAuthView('register')} 
        />
      );
    }
    if (authView === 'login') {
      return (
        <Login 
          onSwitchToRegister={() => setAuthView('register')}
          onBack={() => setAuthView('landing')}
        />
      );
    }
    return (
      <Register 
        onSwitchToLogin={() => setAuthView('login')}
        onBack={() => setAuthView('landing')}
      />
    );
  }

  // Main app for authenticated users
  return (
    <div className="app">
      {error && (
        <div className="error-banner" onClick={() => setError(null)}>
          <span>{error}</span>
          <button>×</button>
        </div>
      )}

      <header className="header">
        <div className="header-left">
          <div className="header-brand">
            <DonutIcon size={40} />
            <div>
              <h1 className="app-title">Donut</h1>
              <p className="app-subtitle">Transform habits, track progress</p>
            </div>
          </div>
        </div>
        <div className="header-right">
          <span className="user-greeting">Hi, {user.name}!</span>
          <button onClick={logout} className="logout-btn">
            <LogOut size={18} />
            <span className="logout-text">Logout</span>
          </button>
        </div>
      </header>

      <nav className="navigation">
        <button 
          className={`nav-btn ${view === 'home' ? 'active' : ''}`}
          onClick={() => setView('home')}
        >
          <Home size={20} />
          <span>Dashboard</span>
        </button>
        <button 
          className={`nav-btn ${view === 'calendar' ? 'active' : ''}`}
          onClick={() => setView('calendar')}
        >
          <CalendarDays size={20} />
          <span>Calendar</span>
        </button>
        <button 
          className={`nav-btn ${view === 'entries' ? 'active' : ''}`}
          onClick={() => setView('entries')}
        >
          <List size={20} />
          <span>Activity Log</span>
        </button>
        <button 
          className={`nav-btn ${view === 'analytics' ? 'active' : ''}`}
          onClick={() => setView('analytics')}
        >
          <BarChart3 size={20} />
          <span>Analytics</span>
        </button>
      </nav>

      <main className="main-content">
        {view === 'home' && (
          <div className="home-view">
            <AddHabit onAdd={addHabit} />
            <HabitList 
              habits={habits}
              onSelect={setSelectedHabit}
              onDelete={deleteHabit}
            />
          </div>
        )}

        {view === 'calendar' && (
          <div className="calendar-view">
            <h2 className="view-title">Calendar View</h2>
            <Calendar 
              entries={allEntries}
              onDateSelect={handleDateSelect}
            />
          </div>
        )}

        {view === 'entries' && (
          <EntriesView 
            entries={entries}
            allEntries={allEntries}
            pagination={pagination}
            onPageChange={handlePageChange}
          />
        )}

        {view === 'analytics' && (
          <Analytics habits={habits} entries={allEntries} />
        )}
      </main>

      {selectedHabit && (
        <EntryForm 
          habit={selectedHabit}
          onSubmit={addEntry}
          onClose={() => setSelectedHabit(null)}
        />
      )}

      {selectedDate && (
        <DateEntriesModal
          date={selectedDate}
          entries={selectedDateEntries}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;