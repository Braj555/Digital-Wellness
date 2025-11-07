import React, { useState, useEffect } from 'react'
import './HabitTracker.css'

function HabitTracker() {
  const [habits, setHabits] = useState([])
  const [newHabit, setNewHabit] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('wellnessHabits')
    if (saved) {
      setHabits(JSON.parse(saved))
    } else {
      // Default habits
      setHabits([
        { id: 1, name: 'Morning Meditation', completed: false, streak: 0 },
        { id: 2, name: 'No Phone Before Bed', completed: false, streak: 0 },
        { id: 3, name: 'Take Breaks Every Hour', completed: false, streak: 0 },
        { id: 4, name: 'Digital Detox Hour', completed: false, streak: 0 }
      ])
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('wellnessHabits', JSON.stringify(habits))
  }, [habits])

  const addHabit = () => {
    if (newHabit.trim()) {
      const habit = {
        id: Date.now(),
        name: newHabit.trim(),
        completed: false,
        streak: 0
      }
      setHabits([...habits, habit])
      setNewHabit('')
    }
  }

  const toggleHabit = (id) => {
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        const today = new Date().toDateString()
        const lastCompleted = localStorage.getItem(`habit_${id}_lastDate`)
        
        if (lastCompleted === today) {
          // Already completed today, uncheck
          return { ...habit, completed: false }
        } else {
          // New completion
          const streak = lastCompleted === new Date(Date.now() - 86400000).toDateString() 
            ? habit.streak + 1 
            : 1
          localStorage.setItem(`habit_${id}_lastDate`, today)
          return { ...habit, completed: true, streak }
        }
      }
      return habit
    }))
  }

  const deleteHabit = (id) => {
    setHabits(habits.filter(habit => habit.id !== id))
    localStorage.removeItem(`habit_${id}_lastDate`)
  }

  const totalHabits = habits.length
  const completedToday = habits.filter(h => h.completed).length
  const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0
  const totalStreak = habits.reduce((sum, h) => sum + h.streak, 0)

  return (
    <div className="habit-tracker">
      <div className="habit-header">
        <h2>✨ Habit Tracker</h2>
        <p>Build positive digital wellness habits</p>
      </div>

      <div className="habit-stats">
        <div className="stat-box">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <div className="stat-value">{completionRate}%</div>
            <div className="stat-label">Today</div>
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-icon">🔥</div>
          <div className="stat-info">
            <div className="stat-value">{totalStreak}</div>
            <div className="stat-label">Total Streak</div>
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-icon">🎯</div>
          <div className="stat-info">
            <div className="stat-value">{totalHabits}</div>
            <div className="stat-label">Habits</div>
          </div>
        </div>
      </div>

      <div className="habit-progress">
        <div className="progress-bar-container">
          <div 
            className="progress-bar" 
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
        <div className="progress-text">
          {completedToday} of {totalHabits} habits completed today
        </div>
      </div>

      <div className="habit-input">
        <input
          type="text"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addHabit()}
          placeholder="Add a new habit..."
          className="habit-input-field"
        />
        <button onClick={addHabit} className="btn-add-habit">
          + Add
        </button>
      </div>

      <div className="habits-list">
        {habits.map(habit => (
          <div key={habit.id} className={`habit-item ${habit.completed ? 'completed' : ''}`}>
            <div className="habit-content">
              <input
                type="checkbox"
                checked={habit.completed}
                onChange={() => toggleHabit(habit.id)}
                className="habit-checkbox"
              />
              <span className="habit-name">{habit.name}</span>
            </div>
            <div className="habit-meta">
              {habit.streak > 0 && (
                <span className="habit-streak">🔥 {habit.streak} days</span>
              )}
              <button 
                onClick={() => deleteHabit(habit.id)}
                className="btn-delete-habit"
                aria-label="Delete habit"
              >
                ×
              </button>
            </div>
          </div>
        ))}
        {habits.length === 0 && (
          <div className="no-habits">
            <p>No habits yet. Add one to get started!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default HabitTracker

