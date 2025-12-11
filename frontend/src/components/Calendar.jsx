// frontend/src/components/Calendar.jsx
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, XCircle } from 'lucide-react';

function Calendar({ entries, onDateSelect }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const getEntriesForDate = (date) => {
    return entries.filter(entry => {
      const entryDate = new Date(entry.date);
      return (
        entryDate.getDate() === date.getDate() &&
        entryDate.getMonth() === date.getMonth() &&
        entryDate.getFullYear() === date.getFullYear()
      );
    });
  };

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentDate);
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const days = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(year, month, i));
  }

  const today = new Date();
  const isToday = (date) => {
    if (!date) return false;
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button onClick={goToPreviousMonth} className="calendar-nav-btn">
          <ChevronLeft size={20} />
        </button>
        <div className="calendar-month-year">
          <h3>{monthNames[month]} {year}</h3>
          <button onClick={goToToday} className="today-btn">Today</button>
        </div>
        <button onClick={goToNextMonth} className="calendar-nav-btn">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="calendar-grid">
        {dayNames.map(day => (
          <div key={day} className="calendar-day-name">{day}</div>
        ))}
        {days.map((date, index) => {
          if (!date) {
            return <div key={`empty-${index}`} className="calendar-empty-day"></div>;
          }

          const dayEntries = getEntriesForDate(date);
          const hasAlternative = dayEntries.some(e => e.entryType === 'did_alternative');
          const hasSlip = dayEntries.some(e => e.entryType === 'did_habit');

          return (
            <div
              key={date.toISOString()}
              onClick={() => onDateSelect(date, dayEntries)}
              className={`calendar-day ${isToday(date) ? 'calendar-day-today' : ''} ${dayEntries.length > 0 ? 'calendar-day-has-entries' : ''}`}
            >
              <span className="calendar-day-number">{date.getDate()}</span>
              {dayEntries.length > 0 && (
                <div className="calendar-day-indicators">
                  {hasAlternative && <CheckCircle size={14} color="#8d6e63" />}
                  {hasSlip && <XCircle size={14} color="#e53935" />}
                  {dayEntries.length > 1 && (
                    <span className="calendar-entry-count">+{dayEntries.length - 1}</span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Calendar;