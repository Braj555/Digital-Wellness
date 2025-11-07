import React, { useState, useEffect } from 'react'
import './ProgressAnalytics.css'

function ProgressAnalytics() {
  const [timeRange, setTimeRange] = useState('week')
  const [stats, setStats] = useState({
    screenTime: [],
    detoxSessions: [],
    meditation: [],
    pomodoros: []
  })

  useEffect(() => {
    loadAnalytics()
  }, [timeRange])

  const loadAnalytics = () => {
    // Load data from localStorage
    const screenTime = localStorage.getItem('screenTime') || 0
    const detoxSessions = JSON.parse(localStorage.getItem('detoxSessions') || '[]')
    const meditation = JSON.parse(localStorage.getItem('meditationData') || '{"sessions": 0, "totalMinutes": 0}')
    const pomodoro = JSON.parse(localStorage.getItem('pomodoroData') || '{"sessions": 0, "completedPomodoros": 0}')

    // Generate sample data for visualization
    const days = timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 90
    const screenTimeData = Array.from({ length: days }, (_, i) => ({
      date: new Date(Date.now() - (days - i) * 86400000).toLocaleDateString(),
      value: Math.floor(Math.random() * 200) + 100
    }))

    setStats({
      screenTime: screenTimeData,
      detoxSessions: detoxSessions.slice(0, days),
      meditation: { ...meditation },
      pomodoros: { ...pomodoro }
    })
  }

  const calculateTrend = (data) => {
    if (data.length < 2) return 0
    const recent = data.slice(-7).reduce((sum, d) => sum + (d.value || 0), 0) / 7
    const older = data.slice(0, 7).reduce((sum, d) => sum + (d.value || 0), 0) / 7
    return ((recent - older) / older) * 100
  }

  const getMaxValue = (data) => {
    return Math.max(...data.map(d => d.value || 0), 1)
  }

  const renderSimpleChart = (data, color) => {
    const maxValue = getMaxValue(data)
    const maxHeight = 150

    return (
      <div className="simple-chart">
        {data.slice(-7).map((item, index) => {
          const height = ((item.value || 0) / maxValue) * maxHeight
          return (
            <div key={index} className="chart-bar-container">
              <div
                className="chart-bar"
                style={{
                  height: `${height}px`,
                  background: color
                }}
                title={`${item.date}: ${item.value}`}
              ></div>
              <div className="chart-label">{new Date(item.date).toLocaleDateString('en-US', { weekday: 'short' })}</div>
            </div>
          )
        })}
      </div>
    )
  }

  const totalScreenTime = stats.screenTime.reduce((sum, d) => sum + (d.value || 0), 0)
  const avgScreenTime = stats.screenTime.length > 0 ? Math.round(totalScreenTime / stats.screenTime.length) : 0
  const totalDetoxSessions = stats.detoxSessions.length
  const totalMeditationMinutes = stats.meditation.totalMinutes || 0
  const totalPomodoros = stats.pomodoros.completedPomodoros || 0

  return (
    <div className="progress-analytics">
      <div className="analytics-header">
        <h2>📊 Progress Analytics</h2>
        <p>Track your digital wellness progress over time</p>
      </div>

      <div className="time-range-selector">
        <button
          className={`range-btn ${timeRange === 'week' ? 'active' : ''}`}
          onClick={() => setTimeRange('week')}
        >
          Week
        </button>
        <button
          className={`range-btn ${timeRange === 'month' ? 'active' : ''}`}
          onClick={() => setTimeRange('month')}
        >
          Month
        </button>
        <button
          className={`range-btn ${timeRange === 'quarter' ? 'active' : ''}`}
          onClick={() => setTimeRange('quarter')}
        >
          3 Months
        </button>
      </div>

      <div className="stats-overview">
        <div className="stat-card">
          <div className="stat-icon">📱</div>
          <div className="stat-content">
            <div className="stat-label">Avg Screen Time</div>
            <div className="stat-value">{Math.floor(avgScreenTime / 60)}h {avgScreenTime % 60}m</div>
            <div className="stat-trend">
              {calculateTrend(stats.screenTime) > 0 ? '↑' : '↓'} {Math.abs(calculateTrend(stats.screenTime)).toFixed(1)}%
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🌿</div>
          <div className="stat-content">
            <div className="stat-label">Detox Sessions</div>
            <div className="stat-value">{totalDetoxSessions}</div>
            <div className="stat-trend">Total</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🧘</div>
          <div className="stat-content">
            <div className="stat-label">Meditation</div>
            <div className="stat-value">{totalMeditationMinutes} min</div>
            <div className="stat-trend">{stats.meditation.sessions || 0} sessions</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🍅</div>
          <div className="stat-content">
            <div className="stat-label">Pomodoros</div>
            <div className="stat-value">{totalPomodoros}</div>
            <div className="stat-trend">{Math.floor(totalPomodoros * 25 / 60)}h focus time</div>
          </div>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-card">
          <h3>Screen Time Trend</h3>
          {renderSimpleChart(stats.screenTime, '#667eea')}
        </div>

        <div className="chart-card">
          <h3>Activity Summary</h3>
          <div className="activity-summary">
            <div className="activity-item">
              <span className="activity-label">Screen Time</span>
              <div className="activity-bar-container">
                <div className="activity-bar" style={{ width: '70%', background: '#667eea' }}></div>
              </div>
              <span className="activity-value">70%</span>
            </div>
            <div className="activity-item">
              <span className="activity-label">Meditation</span>
              <div className="activity-bar-container">
                <div className="activity-bar" style={{ width: '15%', background: '#43e97b' }}></div>
              </div>
              <span className="activity-value">15%</span>
            </div>
            <div className="activity-item">
              <span className="activity-label">Detox Time</span>
              <div className="activity-bar-container">
                <div className="activity-bar" style={{ width: '10%', background: '#a8caba' }}></div>
              </div>
              <span className="activity-value">10%</span>
            </div>
            <div className="activity-item">
              <span className="activity-label">Focus Time</span>
              <div className="activity-bar-container">
                <div className="activity-bar" style={{ width: '5%', background: '#fa709a' }}></div>
              </div>
              <span className="activity-value">5%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="insights-section">
        <h3>💡 Insights</h3>
        <div className="insights-list">
          <div className="insight-item">
            <span className="insight-icon">📈</span>
            <div className="insight-text">
              <strong>Screen Time:</strong> {avgScreenTime > 480 ? 'Consider reducing' : 'Good balance'} your daily screen time
            </div>
          </div>
          <div className="insight-item">
            <span className="insight-icon">🎯</span>
            <div className="insight-text">
              <strong>Focus:</strong> You've completed {totalPomodoros} Pomodoro sessions
            </div>
          </div>
          <div className="insight-item">
            <span className="insight-icon">🌿</span>
            <div className="insight-text">
              <strong>Wellness:</strong> {totalDetoxSessions > 0 ? 'Great job on detox sessions!' : 'Try adding detox sessions'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProgressAnalytics
