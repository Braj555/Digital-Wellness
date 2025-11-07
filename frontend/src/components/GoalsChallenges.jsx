import React, { useState, useEffect } from 'react'
import './GoalsChallenges.css'

function GoalsChallenges() {
  const [goals, setGoals] = useState([])
  const [challenges, setChallenges] = useState([])
  const [newGoal, setNewGoal] = useState({ title: '', target: '', type: 'daily' })
  const [activeTab, setActiveTab] = useState('goals')

  useEffect(() => {
    const savedGoals = localStorage.getItem('wellnessGoals')
    const savedChallenges = localStorage.getItem('wellnessChallenges')
    if (savedGoals) setGoals(JSON.parse(savedGoals))
    if (savedChallenges) setChallenges(JSON.parse(savedChallenges))
  }, [])

  const saveGoals = (updatedGoals) => {
    localStorage.setItem('wellnessGoals', JSON.stringify(updatedGoals))
  }

  const saveChallenges = (updatedChallenges) => {
    localStorage.setItem('wellnessChallenges', JSON.stringify(updatedChallenges))
  }

  const addGoal = () => {
    if (newGoal.title.trim()) {
      const goal = {
        id: Date.now(),
        ...newGoal,
        progress: 0,
        createdAt: new Date().toISOString(),
        completed: false
      }
      const updated = [...goals, goal]
      setGoals(updated)
      saveGoals(updated)
      setNewGoal({ title: '', target: '', type: 'daily' })
    }
  }

  const updateGoalProgress = (id, increment) => {
    const updated = goals.map(goal => {
      if (goal.id === id) {
        const newProgress = Math.min(goal.progress + increment, parseInt(goal.target) || 100)
        return { ...goal, progress: newProgress, completed: newProgress >= (parseInt(goal.target) || 100) }
      }
      return goal
    })
    setGoals(updated)
    saveGoals(updated)
  }

  const deleteGoal = (id) => {
    const updated = goals.filter(g => g.id !== id)
    setGoals(updated)
    saveGoals(updated)
  }

  const startChallenge = (challengeId) => {
    const challenge = predefinedChallenges.find(c => c.id === challengeId)
    if (challenge) {
      const activeChallenge = {
        ...challenge,
        id: Date.now(),
        startDate: new Date().toISOString(),
        progress: 0,
        active: true
      }
      const updated = [...challenges, activeChallenge]
      setChallenges(updated)
      saveChallenges(updated)
    }
  }

  const predefinedChallenges = [
    { id: 1, title: '7-Day Digital Detox', description: 'Take a 1-hour break from devices daily for 7 days', duration: 7, icon: '🌿' },
    { id: 2, title: 'Meditation Streak', description: 'Meditate for 10 minutes daily for 14 days', duration: 14, icon: '🧘' },
    { id: 3, title: 'Screen Time Reduction', description: 'Reduce daily screen time by 2 hours for 30 days', duration: 30, icon: '📱' },
    { id: 4, title: 'Focus Sessions', description: 'Complete 20 Pomodoro sessions in a week', duration: 7, icon: '🍅' }
  ]

  const getProgressPercentage = (goal) => {
    const target = parseInt(goal.target) || 100
    return Math.min((goal.progress / target) * 100, 100)
  }

  return (
    <div className="goals-challenges">
      <div className="gc-header">
        <h2>🎯 Goals & Challenges</h2>
        <p>Set goals and take on challenges to improve your digital wellness</p>
      </div>

      <div className="gc-tabs">
        <button
          className={`gc-tab ${activeTab === 'goals' ? 'active' : ''}`}
          onClick={() => setActiveTab('goals')}
        >
          Goals
        </button>
        <button
          className={`gc-tab ${activeTab === 'challenges' ? 'active' : ''}`}
          onClick={() => setActiveTab('challenges')}
        >
          Challenges
        </button>
      </div>

      {activeTab === 'goals' && (
        <div className="goals-section">
          <div className="add-goal">
            <h3>Add New Goal</h3>
            <div className="goal-inputs">
              <input
                type="text"
                placeholder="Goal title (e.g., Reduce screen time)"
                value={newGoal.title}
                onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                className="goal-input"
              />
              <input
                type="number"
                placeholder="Target value"
                value={newGoal.target}
                onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                className="goal-input"
              />
              <select
                value={newGoal.type}
                onChange={(e) => setNewGoal({ ...newGoal, type: e.target.value })}
                className="goal-select"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
              <button onClick={addGoal} className="btn-add-goal">Add Goal</button>
            </div>
          </div>

          <div className="goals-list">
            {goals.map((goal) => (
              <div key={goal.id} className={`goal-card ${goal.completed ? 'completed' : ''}`}>
                <div className="goal-header">
                  <h4>{goal.title}</h4>
                  <button onClick={() => deleteGoal(goal.id)} className="btn-delete">×</button>
                </div>
                <div className="goal-progress">
                  <div className="progress-bar-container">
                    <div
                      className="progress-bar"
                      style={{ width: `${getProgressPercentage(goal)}%` }}
                    ></div>
                  </div>
                  <div className="progress-text">
                    {goal.progress} / {goal.target} ({Math.round(getProgressPercentage(goal))}%)
                  </div>
                </div>
                <div className="goal-actions">
                  <button onClick={() => updateGoalProgress(goal.id, 1)} className="btn-increment">
                    +1
                  </button>
                  <button onClick={() => updateGoalProgress(goal.id, -1)} className="btn-decrement">
                    -1
                  </button>
                </div>
              </div>
            ))}
            {goals.length === 0 && (
              <div className="empty-state">No goals yet. Add your first goal above!</div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'challenges' && (
        <div className="challenges-section">
          <h3>Available Challenges</h3>
          <div className="challenges-grid">
            {predefinedChallenges.map((challenge) => (
              <div key={challenge.id} className="challenge-card">
                <div className="challenge-icon">{challenge.icon}</div>
                <h4>{challenge.title}</h4>
                <p>{challenge.description}</p>
                <div className="challenge-duration">Duration: {challenge.duration} days</div>
                <button
                  onClick={() => startChallenge(challenge.id)}
                  className="btn-start-challenge"
                >
                  Start Challenge
                </button>
              </div>
            ))}
          </div>

          {challenges.length > 0 && (
            <>
              <h3 style={{ marginTop: '2rem' }}>Active Challenges</h3>
              <div className="active-challenges">
                {challenges.map((challenge) => (
                  <div key={challenge.id} className="active-challenge-card">
                    <div className="challenge-icon">{challenge.icon}</div>
                    <div className="challenge-info">
                      <h4>{challenge.title}</h4>
                      <p>{challenge.description}</p>
                      <div className="challenge-progress">
                        Progress: {challenge.progress} / {challenge.duration} days
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default GoalsChallenges
