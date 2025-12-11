// frontend/src/components/HabitList.jsx
import React from 'react';
import { Trash2, CheckCircle, Flame } from 'lucide-react';

function HabitList({ habits, onSelect, onDelete }) {
  
  if (habits.length === 0) {
    return (
      <div className="empty-state">
        <p>No habits tracked yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="habit-list">
      <h2 className="habit-list-title">Habits I'm Avoiding</h2>
      
      {habits.map(habit => (
        <div key={habit._id} className="habit-item">
          <div className="habit-main">
            <div className="habit-content">
              <h3 className="habit-name">{habit.name}</h3>
              {habit.description && (
                <p className="habit-description">{habit.description}</p>
              )}
            </div>
            
            <div className="habit-actions">
              <div className="habit-streak">
                <Flame size={16} />
                <span>{habit.streakDays} days</span>
              </div>
              
              <button 
                className="btn-log"
                onClick={() => onSelect(habit)}
              >
                <CheckCircle size={16} />
                Log
              </button>
              
              <button 
                className="btn-delete"
                onClick={() => onDelete(habit._id)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default HabitList;