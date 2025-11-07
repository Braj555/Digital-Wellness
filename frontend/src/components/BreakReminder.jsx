import React, { useState, useEffect } from 'react'
import './BreakReminder.css'

function BreakReminder() {
  const [isEnabled, setIsEnabled] = useState(false)
  const [interval, setInterval] = useState(60) // minutes
  const [timeUntilBreak, setTimeUntilBreak] = useState(60)
  const [lastBreakTime, setLastBreakTime] = useState(null)
  const [breakHistory, setBreakHistory] = useState([])
  const [settings, setSettings] = useState({
    interval: 60,
    breakDuration: 5,
    showNotifications: true,
    soundEnabled: true
  })

  useEffect(() => {
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }

    // Load settings
    const saved = localStorage.getItem('breakReminderSettings')
    if (saved) {
      const parsed = JSON.parse(saved)
      setSettings(parsed)
      setInterval(parsed.interval)
      setIsEnabled(parsed.enabled || false)
    }

    // Load break history
    const history = localStorage.getItem('breakHistory')
    if (history) {
      setBreakHistory(JSON.parse(history))
    }
  }, [])

  useEffect(() => {
    let timer = null

    if (isEnabled) {
      timer = setInterval(() => {
        setTimeUntilBreak((prev) => {
          if (prev <= 1) {
            triggerBreak()
            return interval
          }
          return prev - 1
        })
      }, 60000) // Update every minute
    }

    return () => clearInterval(timer)
  }, [isEnabled, interval])

  useEffect(() => {
    localStorage.setItem('breakReminderSettings', JSON.stringify({
      ...settings,
      enabled: isEnabled
    }))
  }, [isEnabled, settings])

  const triggerBreak = () => {
    const now = new Date()
    setLastBreakTime(now)
    
    const newBreak = {
      id: Date.now(),
      time: now.toISOString(),
      duration: settings.breakDuration
    }

    const updated = [newBreak, ...breakHistory].slice(0, 50) // Keep last 50
    setBreakHistory(updated)
    localStorage.setItem('breakHistory', JSON.stringify(updated))

    // Show notification
    if (settings.showNotifications && 'Notification' in window && Notification.permission === 'granted') {
      new Notification('Time for a Break! 🎉', {
        body: `You've been working for ${interval} minutes. Take a ${settings.breakDuration}-minute break!`,
        icon: '/favicon.ico',
        tag: 'break-reminder'
      })
    }

    // Reset timer
    setTimeUntilBreak(interval)
  }

  const startReminder = () => {
    setIsEnabled(true)
    setTimeUntilBreak(interval)
  }

  const stopReminder = () => {
    setIsEnabled(false)
    setTimeUntilBreak(interval)
  }

  const takeBreakNow = () => {
    triggerBreak()
  }

  const updateSetting = (key, value) => {
    const newSettings = { ...settings, [key]: value }
    setSettings(newSettings)
    if (key === 'interval') {
      setInterval(value)
      setTimeUntilBreak(value)
    }
  }

  const formatTime = (minutes) => {
    if (minutes < 60) {
      return `${minutes}m`
    }
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
  }

  const todayBreaks = breakHistory.filter(breakItem => {
    const breakDate = new Date(breakItem.time)
    const today = new Date()
    return breakDate.toDateString() === today.toDateString()
  }).length

  return (
    <div className="break-reminder">
      <div className="reminder-header">
        <h2>⏰ Break Reminder</h2>
        <p>Stay healthy with regular breaks from your screen</p>
      </div>

      <div className="reminder-status">
        <div className={`status-card ${isEnabled ? 'active' : ''}`}>
          <div className="status-icon">{isEnabled ? '🟢' : '🔴'}</div>
          <div className="status-info">
            <div className="status-title">{isEnabled ? 'Active' : 'Inactive'}</div>
            <div className="status-subtitle">
              {isEnabled 
                ? `Next break in ${timeUntilBreak} minutes` 
                : 'Start reminders to begin tracking'}
            </div>
          </div>
        </div>

        {isEnabled && (
          <div className="timer-display">
            <div className="timer-circle">
              <div className="timer-value">{timeUntilBreak}</div>
              <div className="timer-label">minutes</div>
            </div>
          </div>
        )}
      </div>

      <div className="reminder-controls">
        {!isEnabled ? (
          <button className="btn-start" onClick={startReminder}>
            ▶ Start Reminders
          </button>
        ) : (
          <>
            <button className="btn-break" onClick={takeBreakNow}>
              ☕ Take Break Now
            </button>
            <button className="btn-stop" onClick={stopReminder}>
              ⏸ Stop
            </button>
          </>
        )}
      </div>

      <div className="reminder-stats">
        <div className="stat-box">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <div className="stat-value">{todayBreaks}</div>
            <div className="stat-label">Breaks Today</div>
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-icon">⏱️</div>
          <div className="stat-info">
            <div className="stat-value">{breakHistory.length}</div>
            <div className="stat-label">Total Breaks</div>
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-icon">🎯</div>
          <div className="stat-info">
            <div className="stat-value">{interval}m</div>
            <div className="stat-label">Interval</div>
          </div>
        </div>
      </div>

      <div className="reminder-settings">
        <h3>⚙️ Settings</h3>
        <div className="settings-list">
          <div className="setting-item">
            <label>Reminder Interval (minutes)</label>
            <input
              type="number"
              min="15"
              max="120"
              value={settings.interval}
              onChange={(e) => updateSetting('interval', parseInt(e.target.value))}
              disabled={isEnabled}
            />
          </div>
          <div className="setting-item">
            <label>Break Duration (minutes)</label>
            <input
              type="number"
              min="1"
              max="30"
              value={settings.breakDuration}
              onChange={(e) => updateSetting('breakDuration', parseInt(e.target.value))}
            />
          </div>
          <div className="setting-item checkbox">
            <label>
              <input
                type="checkbox"
                checked={settings.showNotifications}
                onChange={(e) => updateSetting('showNotifications', e.target.checked)}
              />
              Show Browser Notifications
            </label>
          </div>
          <div className="setting-item checkbox">
            <label>
              <input
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={(e) => updateSetting('soundEnabled', e.target.checked)}
              />
              Enable Sound
            </label>
          </div>
        </div>
      </div>

      {breakHistory.length > 0 && (
        <div className="break-history">
          <h3>📜 Recent Breaks</h3>
          <div className="history-list">
            {breakHistory.slice(0, 10).map((breakItem) => (
              <div key={breakItem.id} className="history-item">
                <div className="history-time">
                  {new Date(breakItem.time).toLocaleTimeString()}
                </div>
                <div className="history-date">
                  {new Date(breakItem.time).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="break-suggestions">
        <h3>💡 Break Activity Suggestions</h3>
        <div className="suggestions-grid">
          <div className="suggestion-card">👀 20-20-20 Rule: Look 20 feet away for 20 seconds</div>
          <div className="suggestion-card">🚶 Take a short walk</div>
          <div className="suggestion-card">💧 Drink water</div>
          <div className="suggestion-card">🧘 Deep breathing exercises</div>
          <div className="suggestion-card">🏃 Stretch your body</div>
          <div className="suggestion-card">☀️ Step outside for fresh air</div>
        </div>
      </div>
    </div>
  )
}

export default BreakReminder

