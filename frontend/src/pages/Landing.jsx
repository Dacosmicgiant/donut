// frontend/src/pages/Landing.jsx
import React from 'react';
import { ArrowRight, CheckCircle, BarChart3, Calendar } from 'lucide-react';
import DonutIcon from '../components/DonutIcon';

function Landing({ onLogin, onRegister }) {
  return (
    <div className="landing-page">
      <div className="landing-container">
        {/* Hero Section */}
        <div className="landing-hero">
          <div className="landing-logo">
            <DonutIcon size={64} />
          </div>
          <h1 className="landing-title">Donut</h1>
          <p className="landing-tagline">
            Transform bad habits into good ones
          </p>
          <p className="landing-description">
            Track your progress, build streaks, and gain insights into your behavior patterns
          </p>

          {/* CTA Buttons */}
          <div className="landing-cta">
            <button onClick={onRegister} className="btn-landing-primary">
              Get Started Free
              <ArrowRight size={18} />
            </button>
            <button onClick={onLogin} className="btn-landing-secondary">
              Log In
            </button>
          </div>
        </div>

        {/* Features */}
                  <div className="landing-features">
          <div className="landing-feature">
            <div className="landing-feature-icon">
              <CheckCircle size={19} />
            </div>
            <h3>Track Habits</h3>
            <p>Monitor what you do instead of bad habits</p>
          </div>

          <div className="landing-feature">
            <div className="landing-feature-icon">
              <Calendar size={19} />
            </div>
            <h3>Build Streaks</h3>
            <p>Visualize your progress day by day</p>
          </div>

          <div className="landing-feature">
            <div className="landing-feature-icon">
              <BarChart3 size={19} />
            </div>
            <h3>Get Insights</h3>
            <p>Understand your patterns with analytics</p>
          </div>
        </div>

        {/* Footer */}
        <div className="landing-footer">
          <p>Start your journey to better habits today</p>
        </div>
      </div>
    </div>
  );
}

export default Landing;