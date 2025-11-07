import React, { useState, useEffect } from 'react'
import './AchievementSystem.css'

function AchievementSystem() {
  const [achievements, setAchievements] = useState([])
  const [unlockedCount, setUnlockedCount] = useState(0)

  useEffect(() => {
    loadAchievements()
    checkAchievements()
  }, [])

  const loadAchievements = () => {
    const saved = localStorage.getItem('achievements')
    if (saved) {
      setAchievements(JSON.parse(saved))
    } else {
      initializeAchievements()
    }
  }

  const initializeAchievements = () => {
    const initialAchievements = [
      { id: 1, title: 'First Steps', description: 'Complete your first wellness activity', icon: '👶', unlocked: false, category: 'beginner' },
      { id: 2, title: 'Focus Master', description: 'Complete 10 Pomodoro sessions', icon: '🍅', unlocked: false, category: 'focus' },
      { id: 3, title: 'Detox Beginner', description: 'Complete your first detox session', icon: '🌿', unlocked: false, category: 'detox' },
      { id: 4, title: 'Mindful Starter', description: 'Complete 5 meditation sessions', icon: '🧘', unlocked: false, category: 'meditation' },
      { id: 5, title: 'Habit Builder', description: 'Create your first habit', icon: '✨', unlocked: false, category: 'habits' },
      { id: 6, title: 'Week Warrior', description: 'Use the app for 7 consecutive days', icon: '🔥', unlocked: false, category: 'streak' },
      { id: 7, title: 'Screen Time Hero', description: 'Reduce screen time by 50%', icon: '📱', unlocked: false, category: 'screen' },
      { id: 8, title: 'Wellness Expert', description: 'Achieve a wellness score above 80', icon: '🎯', unlocked: false, category: 'score' },
      { id: 9, title: 'Break Master', description: 'Take 20 break reminders', icon: '⏰', unlocked: false, category: 'breaks' },
      { id: 10, title: 'Champion', description: 'Complete all challenges', icon: '🏆', unlocked: false, category: 'challenges' }
    ]
    setAchievements(initialAchievements)
    localStorage.setItem('achievements', JSON.stringify(initialAchievements))
  }

  const checkAchievements = () => {
    const pomodoroData = JSON.parse(localStorage.getItem('pomodoroData') || '{"sessions": 0, "completedPomodoros": 0}')
    const detoxSessions = JSON.parse(localStorage.getItem('detoxSessions') || '[]')
    const meditationData = JSON.parse(localStorage.getItem('meditationData') || '{"sessions": 0}')
    const habits = JSON.parse(localStorage.getItem('wellnessHabits') || '[]')
    
    const updated = achievements.map(achievement => {
      if (achievement.unlocked) return achievement

      let shouldUnlock = false

      switch (achievement.id) {
        case 1:
          shouldUnlock = pomodoroData.sessions > 0 || detoxSessions.length > 0 || meditationData.sessions > 0
          break
        case 2:
          shouldUnlock = pomodoroData.completedPomodoros >= 10
          break
        case 3:
          shouldUnlock = detoxSessions.length > 0
          break
        case 4:
          shouldUnlock = meditationData.sessions >= 5
          break
        case 5:
          shouldUnlock = habits.length > 0
          break
        case 6:
          // Check for 7-day streak (simplified)
          shouldUnlock = false // Would need to track login dates
          break
        case 7:
          // Screen time reduction (simplified)
          shouldUnlock = false
          break
        case 8:
          // Wellness score check (would need to calculate)
          shouldUnlock = false
          break
        case 9:
          // Break reminders (would need to track)
          shouldUnlock = false
          break
        case 10:
          // All challenges (would need to track)
          shouldUnlock = false
          break
        default:
          shouldUnlock = false
      }

      if (shouldUnlock && !achievement.unlocked) {
        showUnlockNotification(achievement)
        return { ...achievement, unlocked: true, unlockedAt: new Date().toISOString() }
      }

      return achievement
    })

    setAchievements(updated)
    setUnlockedCount(updated.filter(a => a.unlocked).length)
    localStorage.setItem('achievements', JSON.stringify(updated))
  }

  const showUnlockNotification = (achievement) => {
    // Could show a toast notification here
    console.log(`Achievement unlocked: ${achievement.title}`)
  }

  const categories = {
    all: 'All',
    beginner: 'Beginner',
    focus: 'Focus',
    detox: 'Detox',
    meditation: 'Meditation',
    habits: 'Habits',
    streak: 'Streaks',
    screen: 'Screen Time',
    score: 'Wellness Score',
    breaks: 'Breaks',
    challenges: 'Challenges'
  }

  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredAchievements = selectedCategory === 'all'
    ? achievements
    : achievements.filter(a => a.category === selectedCategory)

  const unlockedAchievements = filteredAchievements.filter(a => a.unlocked)
  const lockedAchievements = filteredAchievements.filter(a => !a.unlocked)

  return (
    <div className="achievement-system">
      <div className="achievement-header">
        <h2>🏆 Achievement System</h2>
        <p>Unlock achievements as you progress on your wellness journey</p>
        <div className="achievement-progress">
          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
            ></div>
          </div>
          <div className="progress-text">
            {unlockedCount} / {achievements.length} Achievements Unlocked
          </div>
        </div>
      </div>

      <div className="category-filter">
        {Object.entries(categories).map(([key, label]) => (
          <button
            key={key}
            className={`category-btn ${selectedCategory === key ? 'active' : ''}`}
            onClick={() => setSelectedCategory(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="achievements-grid">
        {unlockedAchievements.map((achievement) => (
          <div key={achievement.id} className="achievement-card unlocked">
            <div className="achievement-icon">{achievement.icon}</div>
            <div className="achievement-info">
              <h4>{achievement.title}</h4>
              <p>{achievement.description}</p>
            </div>
            <div className="achievement-badge">✓</div>
          </div>
        ))}

        {lockedAchievements.map((achievement) => (
          <div key={achievement.id} className="achievement-card locked">
            <div className="achievement-icon">🔒</div>
            <div className="achievement-info">
              <h4>{achievement.title}</h4>
              <p>{achievement.description}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredAchievements.length === 0 && (
        <div className="no-achievements">No achievements in this category</div>
      )}
    </div>
  )
}

export default AchievementSystem

