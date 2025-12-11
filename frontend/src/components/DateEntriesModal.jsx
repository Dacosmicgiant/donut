// frontend/src/components/DateEntriesModal.jsx
import React from 'react';
import { X, CheckCircle, XCircle } from 'lucide-react';

function DateEntriesModal({ date, entries, onClose }) {
  const formatDate = (dateString) => {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    const d = new Date(dateString);
    return d.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{formatDate(date)}</h3>
            <p className="modal-subtitle">{entries.length} {entries.length === 1 ? 'entry' : 'entries'}</p>
          </div>
          <button onClick={onClose} className="modal-close-btn">
            <X size={24} color="#6b7280" />
          </button>
        </div>

        <div className="modal-entries-list">
          {entries.map(entry => (
            <div
              key={entry._id}
              className={`modal-entry-card ${entry.entryType === 'did_habit' ? 'modal-entry-slip' : 'modal-entry-alternative'}`}
            >
              <div className="modal-entry-header">
                {entry.entryType === 'did_habit' ? (
                  <XCircle size={20} color="#f87171" />
                ) : (
                  <CheckCircle size={20} color="#4ade80" />
                )}
                <div className="modal-entry-info">
                  <h4 className="modal-entry-title">
                    {entry.entryType === 'did_habit' 
                      ? `Slip: ${entry.habitId?.name || 'Unknown habit'}`
                      : entry.activity
                    }
                  </h4>
                  <p className="modal-entry-meta">
                    {entry.entryType === 'did_alternative' && (
                      <>Instead of: {entry.habitId?.name || 'Unknown habit'} • </>
                    )}
                    {formatTime(entry.date)}
                  </p>
                </div>
              </div>
              
              {entry.notes && (
                <p className="modal-entry-notes">{entry.notes}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DateEntriesModal;