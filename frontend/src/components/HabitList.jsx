// frontend/src/components/HabitList.js
// Displays all the bad habits user is tracking

import React from 'react';
import { Trash2, CheckCircle } from 'lucide-react';

function HabitList({ habits, onSelect, onDelete }) {
  
  // If no habits yet
  if (habits.length === 0) {
    return (
      <div className="empty-state">
        <p>No habits tracked yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="habit-list">
      <h2>Habits I'm Avoiding</h2>
      
      {habits.map(habit => (
        <div key={habit._id} className="habit-card">
          <div className="habit-header">
            <h3>{habit.name}</h3>
            <button 
              className="btn-icon"
              onClick={() => onDelete(habit._id)}
              title="Archive this habit"
            >
              <Trash2 size={18} />
            </button>
          </div>

          {habit.description && (
            <p className="habit-description">{habit.description}</p>
          )}

          <div className="habit-stats">
            <div className="stat">
              <span className="stat-label">Streak:</span>
              <span className="stat-value">{habit.streakDays} days</span>
            </div>
          </div>

          <button 
            className="btn-log-activity"
            onClick={() => onSelect(habit)}
          >
            <CheckCircle size={18} />
            Log What I Did Instead
          </button>
        </div>
      ))}
    </div>
  );
}

export default HabitList;