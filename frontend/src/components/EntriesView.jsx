// frontend/src/components/EntriesView.js
// Shows all activities - both alternatives and habit slips with pagination

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function EntriesView({ entries, allEntries, pagination, onPageChange }) {
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (entries.length === 0 && pagination.currentPage === 1) {
    return (
      <div className="empty-state">
        <p>No activities logged yet. Start tracking your progress!</p>
      </div>
    );
  }

  // Use allEntries for summary stats (overall stats, not just current page)
  const allHabitSlips = allEntries.filter(e => e.entryType === 'did_habit');
  const allAlternatives = allEntries.filter(e => e.entryType === 'did_alternative');
  const allGoodEntries = allAlternatives.filter(e => e.classification === 'good');

  return (
    <div className="entries-view">
      <h2>Activity Log</h2>
      
      {/* Summary - Shows overall stats from all entries */}
      <div className="entries-summary">
        <div className="summary-card success">
          <span className="summary-count">{allGoodEntries.length}</span>
          <span className="summary-label">Good Alternatives</span>
        </div>
        <div className="summary-card total">
          <span className="summary-count">{allAlternatives.length}</span>
          <span className="summary-label">Total Alternatives</span>
        </div>
        <div className="summary-card slips">
          <span className="summary-count">{allHabitSlips.length}</span>
          <span className="summary-label">Habit Slips</span>
        </div>
      </div>

      {/* Current page entries */}
      <div className="entries-list">
        {entries.map(entry => (
          <div 
            key={entry._id} 
            className={`entry-card ${
              entry.entryType === 'did_habit' ? 'slip' : entry.classification
            }`}
          >
            <div className="entry-header">
              <div className="entry-info">
                {entry.entryType === 'did_habit' ? (
                  <>
                    <h4>Did the habit: {entry.habitId?.name}</h4>
                    <p className="entry-meta">
                      Slip tracked for learning
                      {entry.timeOfDay && ` • ${entry.timeOfDay}`}
                    </p>
                  </>
                ) : (
                  <>
                    <h4>{entry.activity}</h4>
                    <p className="entry-meta">
                      Instead of: <strong>{entry.habitId?.name}</strong>
                      {entry.timeOfDay && ` • ${entry.timeOfDay}`}
                    </p>
                  </>
                )}
              </div>
            </div>
            
            {entry.notes && (
              <p className="entry-notes">{entry.notes}</p>
            )}
            
            <span className="entry-date">{formatDate(entry.date)}</span>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      {pagination.totalPages > 1 && (
        <div className="pagination">
          <button 
            className="pagination-btn"
            onClick={() => onPageChange(pagination.currentPage - 1)}
            disabled={pagination.currentPage === 1}
          >
            <ChevronLeft size={18} />
            Previous
          </button>
          
          <div className="pagination-info">
            <span className="page-numbers">
              Page {pagination.currentPage} of {pagination.totalPages}
            </span>
            <span className="total-entries">
              ({pagination.totalEntries} total entries)
            </span>
          </div>
          
          <button 
            className="pagination-btn"
            onClick={() => onPageChange(pagination.currentPage + 1)}
            disabled={pagination.currentPage === pagination.totalPages}
          >
            Next
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

export default EntriesView;