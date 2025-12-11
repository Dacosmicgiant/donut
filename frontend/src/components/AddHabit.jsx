// frontend/src/components/AddHabit.js
// Form to add a new bad habit to track

import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

function AddHabit({ onAdd }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Don't submit if name is empty
    if (!name.trim()) return;

    // Send data to parent component
    onAdd({
      name: name.trim(),
      description: description.trim()
    });

    // Clear form
    setName('');
    setDescription('');
    setShowForm(false);
  };

  return (
    <div className="add-habit-section">
      {!showForm ? (
        <button 
          className="btn-add-habit"
          onClick={() => setShowForm(true)}
        >
          <PlusCircle size={20} />
          Add Bad Habit to Avoid
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="habit-form">
          <h3>Add a Habit to Avoid</h3>
          
          <input
            type="text"
            placeholder="e.g., Smoking, Scrolling social media, Eating junk food"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-field"
            autoFocus
          />

          <textarea
            placeholder="Why do you want to avoid this? (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="textarea-field"
            rows="3"
          />

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Add Habit
            </button>
            <button 
              type="button" 
              className="btn-secondary"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default AddHabit;