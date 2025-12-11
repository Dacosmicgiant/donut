// frontend/src/components/Stats.js
// Shows progress and statistics with habit slips

import React from 'react';
import { TrendingUp, Award, Target, AlertCircle } from 'lucide-react';

function Stats({ habits, entries }) {
  
  const totalHabits = habits.length;
  const totalEntries = entries.length;
  
  // Separate by entry type
  const alternatives = entries.filter(e => e.entryType === 'did_alternative');
  const habitSlips = entries.filter(e => e.entryType === 'did_habit');
  
  const goodEntries = alternatives.filter(e => e.classification === 'good').length;
  const badEntries = alternatives.filter(e => e.classification === 'bad').length;
  
  // Calculate success rate (alternatives vs slips)
  const successRate = totalEntries > 0 
    ? Math.round((alternatives.length / totalEntries) * 100) 
    : 0;

  // Get longest streak
  const longestStreak = habits.length > 0
    ? Math.max(...habits.map(h => h.streakDays))
    : 0;

  // Get most common good replacement activities
  const goodActivities = alternatives
    .filter(e => e.classification === 'good')
    .map(e => e.activity);
  
  const activityCounts = {};
  goodActivities.forEach(activity => {
    activityCounts[activity] = (activityCounts[activity] || 0) + 1;
  });
  
  const topActivities = Object.entries(activityCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="stats-view">
      <h2>Your Progress</h2>

      {/* Key Metrics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Target />
          </div>
          <div className="stat-content">
            <h3>{totalHabits}</h3>
            <p>Habits Tracking</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <TrendingUp />
          </div>
          <div className="stat-content">
            <h3>{successRate}%</h3>
            <p>Success Rate</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Award />
          </div>
          <div className="stat-content">
            <h3>{longestStreak}</h3>
            <p>Longest Streak</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <AlertCircle />
          </div>
          <div className="stat-content">
            <h3>{habitSlips.length}</h3>
            <p>Learning Moments</p>
          </div>
        </div>
      </div>

      {/* Activity Breakdown */}
      <div className="activity-breakdown">
        <h3>Your Journey</h3>
        <div className="breakdown-bars">
          <div className="breakdown-item success">
            <span className="breakdown-label">Alternatives</span>
            <div className="breakdown-bar">
              <div 
                className="breakdown-fill success"
                style={{ width: totalEntries > 0 ? `${(alternatives.length / totalEntries) * 100}%` : '0%' }}
              />
            </div>
            <span className="breakdown-count">{alternatives.length}</span>
          </div>
          
          <div className="breakdown-item slip">
            <span className="breakdown-label">Habit Slips</span>
            <div className="breakdown-bar">
              <div 
                className="breakdown-fill slip"
                style={{ width: totalEntries > 0 ? `${(habitSlips.length / totalEntries) * 100}%` : '0%' }}
              />
            </div>
            <span className="breakdown-count">{habitSlips.length}</span>
          </div>
        </div>
      </div>

      {/* Alternative Quality */}
      {alternatives.length > 0 && (
        <div className="activity-breakdown">
          <h3>Alternative Quality</h3>
          <div className="breakdown-bars">
            <div className="breakdown-item good">
              <span className="breakdown-label">Good Habits</span>
              <div className="breakdown-bar">
                <div 
                  className="breakdown-fill good"
                  style={{ width: alternatives.length > 0 ? `${(goodEntries / alternatives.length) * 100}%` : '0%' }}
                />
              </div>
              <span className="breakdown-count">{goodEntries}</span>
            </div>
            
            <div className="breakdown-item bad">
              <span className="breakdown-label">Bad Habits</span>
              <div className="breakdown-bar">
                <div 
                  className="breakdown-fill bad"
                  style={{ width: alternatives.length > 0 ? `${(badEntries / alternatives.length) * 100}%` : '0%' }}
                />
              </div>
              <span className="breakdown-count">{badEntries}</span>
            </div>
          </div>
        </div>
      )}

      {/* Top Replacement Activities */}
      {topActivities.length > 0 && (
        <div className="top-activities">
          <h3>Your Best Replacement Activities</h3>
          <ul>
            {topActivities.map(([activity, count], index) => (
              <li key={index}>
                <span className="activity-name">{activity}</span>
                <span className="activity-count">{count}x</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Encouragement Message */}
      <div className="encouragement">
        {successRate >= 80 && (
          <p>Amazing work! You're successfully avoiding bad habits!</p>
        )}
        {successRate >= 50 && successRate < 80 && (
          <p>Great progress! More alternatives than slips!</p>
        )}
        {successRate < 50 && totalEntries > 0 && (
          <p>Keep going! Every tracked moment is progress!</p>
        )}
        {totalEntries === 0 && (
          <p>Start logging your journey to see your progress!</p>
        )}
      </div>
    </div>
  );
}

export default Stats;