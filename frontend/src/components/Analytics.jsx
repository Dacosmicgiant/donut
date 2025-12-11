// frontend/src/components/Analytics.jsx
import React from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Target, Award, CalendarDays } from 'lucide-react';

function Analytics({ habits, entries }) {
  // Calculate statistics
  const totalEntries = entries.length;
  const alternatives = entries.filter(e => e.entryType === 'did_alternative');
  const slips = entries.filter(e => e.entryType === 'did_habit');
  const successRate = totalEntries > 0 ? Math.round((alternatives.length / totalEntries) * 100) : 0;
  const longestStreak = habits.length > 0 ? Math.max(...habits.map(h => h.streakDays)) : 0;

  // Prepare data for weekly progress chart
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      days.push(date);
    }
    return days;
  };

  const weeklyData = getLast7Days().map(date => {
    const dayEntries = entries.filter(e => {
      const entryDate = new Date(e.date);
      entryDate.setHours(0, 0, 0, 0);
      return entryDate.getTime() === date.getTime();
    });

    const dayAlternatives = dayEntries.filter(e => e.entryType === 'did_alternative').length;
    const daySlips = dayEntries.filter(e => e.entryType === 'did_habit').length;

    return {
      date: date.toLocaleDateString('en-US', { weekday: 'short' }),
      alternatives: dayAlternatives,
      slips: daySlips
    };
  });

  // Prepare data for habit breakdown
  const habitBreakdown = habits.map(habit => {
    const habitEntries = entries.filter(e => e.habitId?._id === habit._id || e.habitId === habit._id);
    const habitAlternatives = habitEntries.filter(e => e.entryType === 'did_alternative').length;
    const habitSlips = habitEntries.filter(e => e.entryType === 'did_habit').length;

    return {
      name: habit.name.length > 20 ? habit.name.substring(0, 20) + '...' : habit.name,
      alternatives: habitAlternatives,
      slips: habitSlips
    };
  });

  // Pie chart data
  const pieData = [
    { name: 'Alternatives', value: alternatives.length, color: '#4ade80' },
    { name: 'Slips', value: slips.length, color: '#f87171' }
  ];

  return (
    <div className="analytics-container">
      <h2 className="view-title">Your Progress Analytics</h2>

      {/* Key Metrics */}
      <div className="analytics-metrics">
        <div className="analytics-metric-card">
          <div className="analytics-metric-icon" style={{ background: '#dcfce7' }}>
            <Target size={24} color="#16a34a" />
          </div>
          <div>
            <div className="analytics-metric-value">{totalEntries}</div>
            <div className="analytics-metric-label">Total Entries</div>
          </div>
        </div>

        <div className="analytics-metric-card">
          <div className="analytics-metric-icon" style={{ background: '#dbeafe' }}>
            <TrendingUp size={24} color="#2563eb" />
          </div>
          <div>
            <div className="analytics-metric-value">{successRate}%</div>
            <div className="analytics-metric-label">Success Rate</div>
          </div>
        </div>

        <div className="analytics-metric-card">
          <div className="analytics-metric-icon" style={{ background: '#fef3c7' }}>
            <Award size={24} color="#d97706" />
          </div>
          <div>
            <div className="analytics-metric-value">{longestStreak}</div>
            <div className="analytics-metric-label">Longest Streak</div>
          </div>
        </div>

        <div className="analytics-metric-card">
          <div className="analytics-metric-icon" style={{ background: '#e0e7ff' }}>
            <CalendarDays size={24} color="#6366f1" />
          </div>
          <div>
            <div className="analytics-metric-value">{habits.length}</div>
            <div className="analytics-metric-label">Active Habits</div>
          </div>
        </div>
      </div>

      {totalEntries === 0 ? (
        <div className="empty-state">
          <p>Start logging your activities to see your progress!</p>
        </div>
      ) : (
        <>
          {/* Weekly Progress */}
          <div className="analytics-chart-card">
            <h3 className="analytics-chart-title">Last 7 Days</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: '13px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '13px' }} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '13px'
                  }} 
                />
                <Legend wrapperStyle={{ fontSize: '13px' }} />
                <Line 
                  type="monotone" 
                  dataKey="alternatives" 
                  stroke="#4ade80" 
                  strokeWidth={2}
                  name="Alternatives"
                  dot={{ fill: '#4ade80', r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="slips" 
                  stroke="#f87171" 
                  strokeWidth={2}
                  name="Slips"
                  dot={{ fill: '#f87171', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Habit Breakdown */}
          {habitBreakdown.length > 0 && (
            <div className="analytics-chart-card">
              <h3 className="analytics-chart-title">Performance by Habit</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={habitBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '13px' }} />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '13px'
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: '13px' }} />
                  <Bar dataKey="alternatives" fill="#4ade80" name="Alternatives" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="slips" fill="#f87171" name="Slips" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Overall Distribution */}
          <div className="analytics-chart-card">
            <h3 className="analytics-chart-title">Overall Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value, percent }) => 
                    `${name}: ${value} (${(percent * 100).toFixed(0)}%)`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    background: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '13px'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}

export default Analytics;