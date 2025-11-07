import React, { useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import WellnessScore from '../components/WellnessScore'
import DetoxTracker from '../components/DetoxTracker'
import HabitTracker from '../components/HabitTracker'
import FocusTimer from '../components/FocusTimer'
import MeditationTimer from '../components/MeditationTimer'
import BreakReminders from '../components/BreakReminders'
import GoalsChallenges from '../components/GoalsChallenges'
import ProgressAnalytics from '../components/ProgressAnalytics'
import CalendarView from '../components/CalendarView'
import AchievementSystem from '../components/AchievementSystem'
import './Dashboard.css'

function Dashboard() {
  const location = useLocation()
  const currentPath = location.pathname

  const dashboardTabs = [
    { path: '/dashboard', label: 'Overview', icon: '📊', exact: true },
    { path: '/dashboard/wellness-score', label: 'Wellness Score', icon: '🎯' },
    { path: '/dashboard/focus-timer', label: 'Focus Timer', icon: '🍅' },
    { path: '/dashboard/meditation', label: 'Meditation', icon: '🧘' },
    { path: '/dashboard/detox', label: 'Detox', icon: '🌿' },
    { path: '/dashboard/habits', label: 'Habits', icon: '✨' },
    { path: '/dashboard/breaks', label: 'Breaks', icon: '⏰' },
    { path: '/dashboard/goals', label: 'Goals', icon: '🎯' },
    { path: '/dashboard/analytics', label: 'Analytics', icon: '📊' },
    { path: '/dashboard/calendar', label: 'Calendar', icon: '📅' },
    { path: '/dashboard/achievements', label: 'Achievements', icon: '🏆' }
  ]

  const isActive = (path, exact) => {
    if (exact) {
      return currentPath === path
    }
    return currentPath.startsWith(path)
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>📊 Your Wellness Dashboard</h1>
        <p>Track your digital wellness journey and monitor your progress</p>
      </div>

      <div className="dashboard-tabs">
        {dashboardTabs.map((tab) => (
          <Link
            key={tab.path}
            to={tab.path}
            className={`dashboard-tab ${isActive(tab.path, tab.exact) ? 'active' : ''}`}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </Link>
        ))}
      </div>

      <div className="dashboard-content">
        <Routes>
          <Route path="/" element={<DashboardOverview />} />
          <Route path="/wellness-score" element={<WellnessScore />} />
          <Route path="/focus-timer" element={<FocusTimer />} />
          <Route path="/meditation" element={<MeditationTimer />} />
          <Route path="/detox" element={<DetoxTracker />} />
          <Route path="/habits" element={<HabitTracker />} />
          <Route path="/breaks" element={<BreakReminders />} />
          <Route path="/goals" element={<GoalsChallenges />} />
          <Route path="/analytics" element={<ProgressAnalytics />} />
          <Route path="/calendar" element={<CalendarView />} />
          <Route path="/achievements" element={<AchievementSystem />} />
        </Routes>
      </div>
    </div>
  )
}

function DashboardOverview() {
  return (
    <div className="dashboard-overview">
      <div className="overview-intro">
        <h2>Welcome to Your Dashboard</h2>
        <p>Use the tabs above to navigate to different tracking tools and monitor your digital wellness progress.</p>
      </div>

      <div className="overview-grid">
        <Link to="/dashboard/wellness-score" className="overview-card">
          <div className="card-icon">🎯</div>
          <h3>Wellness Score</h3>
          <p>Calculate your overall digital wellness score</p>
          <span className="card-link">View →</span>
        </Link>

        <Link to="/dashboard/focus-timer" className="overview-card">
          <div className="card-icon">🍅</div>
          <h3>Focus Timer</h3>
          <p>Pomodoro technique for focused work</p>
          <span className="card-link">View →</span>
        </Link>

        <Link to="/dashboard/meditation" className="overview-card">
          <div className="card-icon">🧘</div>
          <h3>Meditation Timer</h3>
          <p>Practice mindfulness and meditation</p>
          <span className="card-link">View →</span>
        </Link>

        <Link to="/dashboard/detox" className="overview-card">
          <div className="card-icon">🌿</div>
          <h3>Digital Detox Tracker</h3>
          <p>Track your time away from devices</p>
          <span className="card-link">View →</span>
        </Link>

        <Link to="/dashboard/habits" className="overview-card">
          <div className="card-icon">✨</div>
          <h3>Habit Tracker</h3>
          <p>Build positive digital wellness habits</p>
          <span className="card-link">View →</span>
        </Link>

        <Link to="/dashboard/breaks" className="overview-card">
          <div className="card-icon">⏰</div>
          <h3>Break Reminders</h3>
          <p>Get notified to take regular breaks</p>
          <span className="card-link">View →</span>
        </Link>

        <Link to="/dashboard/goals" className="overview-card">
          <div className="card-icon">🎯</div>
          <h3>Goals & Challenges</h3>
          <p>Set goals and complete challenges</p>
          <span className="card-link">View →</span>
        </Link>

        <Link to="/dashboard/analytics" className="overview-card">
          <div className="card-icon">📊</div>
          <h3>Progress Analytics</h3>
          <p>View detailed progress and trends</p>
          <span className="card-link">View →</span>
        </Link>

        <Link to="/dashboard/calendar" className="overview-card">
          <div className="card-icon">📅</div>
          <h3>Calendar View</h3>
          <p>Visualize activities on calendar</p>
          <span className="card-link">View →</span>
        </Link>

        <Link to="/dashboard/achievements" className="overview-card">
          <div className="card-icon">🏆</div>
          <h3>Achievements</h3>
          <p>Unlock achievements and track progress</p>
          <span className="card-link">View →</span>
        </Link>
      </div>
    </div>
  )
}

export default Dashboard
