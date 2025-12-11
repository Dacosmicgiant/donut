// frontend/src/components/EntryForm.js
// Form to either check off the bad habit OR log what you did instead

import React, { useState } from 'react';
import { X } from 'lucide-react';

function EntryForm({ habit, onSubmit, onClose }) {
  const [entryType, setEntryType] = useState('did_alternative'); // 'did_habit' or 'did_alternative'
  const [activity, setActivity] = useState('');
  const [classification, setClassification] = useState('good');
  const [notes, setNotes] = useState('');
  const [timeOfDay, setTimeOfDay] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // If they did the alternative, activity is required
    if (entryType === 'did_alternative' && !activity.trim()) {
      return;
    }

    // Send entry data
    onSubmit({
      habitId: habit._id,
      entryType,
      activity: activity.trim(),
      classification: entryType === 'did_alternative' ? classification : '',
      notes: notes.trim(),
      timeOfDay
    });

    // Close form
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Track: {habit.name}</h3>
          <button className="btn-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="entry-form">
          {/* Choose what happened */}
          <div className="form-group">
            <label>What happened?</label>
            <div className="entry-type-buttons">
              <button
                type="button"
                className={`entry-type-btn success ${entryType === 'did_alternative' ? 'active' : ''}`}
                onClick={() => setEntryType('did_alternative')}
              >
                I did something else instead
              </button>
              <button
                type="button"
                className={`entry-type-btn failure ${entryType === 'did_habit' ? 'active' : ''}`}
                onClick={() => setEntryType('did_habit')}
              >
                I did the bad habit
              </button>
            </div>
          </div>

          {/* If they did alternative, ask what they did */}
          {entryType === 'did_alternative' && (
            <>
              <div className="form-group">
                <label>What did you do instead?</label>
                <input
                  type="text"
                  placeholder="e.g., Went for a walk, Called a friend, Read a book"
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  className="input-field"
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label>How do you classify this activity?</label>
                <div className="classification-buttons">
                  <button
                    type="button"
                    className={`classification-btn good ${classification === 'good' ? 'active' : ''}`}
                    onClick={() => setClassification('good')}
                  >
                    Good Habit
                  </button>
                  <button
                    type="button"
                    className={`classification-btn neutral ${classification === 'neutral' ? 'active' : ''}`}
                    onClick={() => setClassification('neutral')}
                  >
                    Neutral
                  </button>
                  <button
                    type="button"
                    className={`classification-btn bad ${classification === 'bad' ? 'active' : ''}`}
                    onClick={() => setClassification('bad')}
                  >
                    Bad Habit
                  </button>
                </div>
              </div>
            </>
          )}

          {/* If they did the habit */}
          {entryType === 'did_habit' && (
            <div className="habit-slip-message">
              <p>That's okay! Every slip is a learning opportunity. Track what happened so you can learn from it.</p>
            </div>
          )}

          <div className="form-group">
            <label>Time of day</label>
            <select 
              value={timeOfDay}
              onChange={(e) => setTimeOfDay(e.target.value)}
              className="select-field"
            >
              <option value="">Select time</option>
              <option value="morning">Morning</option>
              <option value="afternoon">Afternoon</option>
              <option value="evening">Evening</option>
              <option value="night">Night</option>
            </select>
          </div>

          <div className="form-group">
            <label>Notes (optional)</label>
            <textarea
              placeholder="How did you feel? What triggered this? Any insights?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="textarea-field"
              rows="3"
            />
          </div>

          <button type="submit" className="btn-primary btn-full">
            Save Entry
          </button>
        </form>
      </div>
    </div>
  );
}

export default EntryForm;