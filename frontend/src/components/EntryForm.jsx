// frontend/src/components/EntryForm.jsx
import React, { useState } from 'react';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

function EntryForm({ habit, onSubmit, onClose }) {
  const [entryType, setEntryType] = useState('did_alternative');
  const [activity, setActivity] = useState('');
  const [classification, setClassification] = useState('good');
  const [notes, setNotes] = useState('');
  const [time, setTime] = useState(() => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (entryType === 'did_alternative' && !activity.trim()) {
      return;
    }

    const entryData = {
      habitId: habit._id,
      entryType,
      activity: activity.trim(),
      classification: entryType === 'did_alternative' ? classification : '',
      notes: notes.trim(),
      timeOfDay: time
    };

    onSubmit(entryData);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="entry-form-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">Track Activity</h3>
            <p className="entry-form-habit-name">{habit.name}</p>
          </div>
          <button onClick={onClose} className="modal-close-btn">
            <X size={24} color="#6b7280" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="entry-form-content">
          <div className="form-group">
            <label className="form-label">What happened?</label>
            <div className="entry-type-buttons">
              <button
                type="button"
                onClick={() => setEntryType('did_alternative')}
                className={`entry-type-btn ${entryType === 'did_alternative' ? 'entry-type-btn-active-success' : ''}`}
              >
                <CheckCircle size={20} />
                <div>
                  <div className="entry-type-btn-title">Did Something Else</div>
                  <div className="entry-type-btn-desc">Found an alternative</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setEntryType('did_habit')}
                className={`entry-type-btn ${entryType === 'did_habit' ? 'entry-type-btn-active-slip' : ''}`}
              >
                <AlertCircle size={20} />
                <div>
                  <div className="entry-type-btn-title">Did the Habit</div>
                  <div className="entry-type-btn-desc">Learning moment</div>
                </div>
              </button>
            </div>
          </div>

          {entryType === 'did_alternative' ? (
            <>
              <div className="form-group">
                <label className="form-label">What did you do instead?</label>
                <input
                  type="text"
                  placeholder="e.g., Went for a walk, Called a friend, Read a book"
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  className="input-field"
                  autoFocus
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">How do you classify this?</label>
                <div className="classification-buttons">
                  <button
                    type="button"
                    onClick={() => setClassification('good')}
                    className={`classification-btn ${classification === 'good' ? 'classification-btn-good' : ''}`}
                  >
                    Good Habit
                  </button>
                  <button
                    type="button"
                    onClick={() => setClassification('neutral')}
                    className={`classification-btn ${classification === 'neutral' ? 'classification-btn-neutral' : ''}`}
                  >
                    Neutral
                  </button>
                  <button
                    type="button"
                    onClick={() => setClassification('bad')}
                    className={`classification-btn ${classification === 'bad' ? 'classification-btn-bad' : ''}`}
                  >
                    Bad Habit
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="slip-message">
              <AlertCircle size={18} color="#d97706" />
              <p className="slip-message-text">
                That's okay! Every slip is a learning opportunity. 
                Track what happened so you can learn from it.
              </p>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Time</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="input-field"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Notes (optional)</label>
            <textarea
              placeholder="How did you feel? What triggered this? Any insights?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="textarea-field"
              rows="4"
            />
          </div>

          <button type="submit" className="entry-form-submit-btn">
            Save Entry
          </button>
        </form>
      </div>
    </div>
  );
}

export default EntryForm;