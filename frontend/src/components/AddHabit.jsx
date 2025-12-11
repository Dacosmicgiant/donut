// frontend/src/components/AddHabit.jsx
import React, { useState } from 'react';
import { PlusCircle, X } from 'lucide-react';

function AddHabit({ onAdd }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name.trim()) return;

    onAdd({
      name: name.trim(),
      description: description.trim()
    });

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
        <div className="habit-form">
          <div className="habit-form-header">
            <h3>Add a Habit to Avoid</h3>
            <button 
              className="btn-icon"
              onClick={() => setShowForm(false)}
            >
              <X size={20} />
            </button>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Habit name</label>
              <input
                type="text"
                placeholder="e.g., Smoking, Scrolling social media, Eating junk food"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
                autoFocus
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Why do you want to avoid this? (optional)</label>
              <textarea
                placeholder="Describe your motivation..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="textarea-field"
                rows="3"
              />
            </div>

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
        </div>
      )}
    </div>
  );
}

export default AddHabit;