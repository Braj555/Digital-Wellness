import React, { useState, useEffect } from 'react'
import './BreakReminders.css'

function BreakReminders() {
  const [enabled, setEnabled] = useState(false)
  const [interval, setInterval] = useState(60) // minutes
  const [nextBreak, setNextBreak] = useState(null)
  const [breakCount, setBreakCount] = useState(0)
  const [lastBreak, setLastBreak] = useState(null)

  useEffect(() => {
    // Load saved settings
    const saved = localStorage.getItem('breakReminderSettings')
    if (saved) {
      const data = JSON.parse(saved)
      setEnabled(data.enabled || false)
      setInterval(data.interval || 60)
      setBreakCount(data.breakCount || 0)
      if (data.lastBreak) setLastBreak(new Date(data.lastBreak))
    }
  }, [])

  useEffect(() => {
    if (enabled) {
      const now = new Date()
      const next = new Date(now.getTime() + interval * 60000)
      setNextBreak(next)
      localStorage.setItem('breakReminderSettings', JSON.stringify({
        enabled,
        interval,
        breakCount,
        lastBreak: lastBreak?.toISOString()
      }))

      // Check every minute if it's time for a break
      const checkInterval = setInterval(() => {
        const now = new Date()
        if (nextBreak && now >= nextBreak) {
          showBreakNotification()
          setLastBreak(new Date())
          setBreakCount(prev => {
            const newCount = prev + 1
            localStorage.setItem('breakReminderSettings', JSON.stringify({
              enabled,
              interval,
              breakCount: newCount,
              lastBreak: new Date().toISOString()
            }))
            return newCount
          })
          setNextBreak(new Date(now.getTime() + interval * 60000))
        }
      }, 60000)

      return () => clearInterval(checkInterval)
    } else {
      setNextBreak(null)
    }
  }, [enabled, interval, nextBreak, breakCount, lastBreak])

  const showBreakNotification = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Time for a Break! 🌿', {
        body: `You've been working for ${interval} minutes. Take a ${interval >= 60 ? '15' : '5'} minute break!`,
        icon: '/favicon.ico',
        tag: 'break-reminder'
      })
    } else if ('Notification' in window && Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          showBreakNotification()
        }
      })
    }
  }

  const requestNotificationPermission = () => {
    if ('Notification' in window) {
      Notification.requestPermission()
    }
  }

  const toggleReminders = () => {
    setEnabled(!enabled)
    if (!enabled && 'Notification' in window && Notification.permission === 'default') {
      requestNotificationPermission()
    }
  }

  const formatTime = (date) => {
    if (!date) return 'N/A'
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const breakSuggestions = [
    'Take a walk',
    'Do some stretches',
    'Practice 20-20-20 rule (look 20ft away for 20 seconds)',
    'Drink some water',
    'Do breathing exercises',
    'Step outside for fresh air'
  ]

  return (
    <div className="break-reminders">
      <div className="reminder-header">
        <h2>⏰ Break Reminders</h2>
        <p>Stay healthy with regular break reminders</p>
      </div>

      <div className="reminder-controls">
        <div className="control-item">
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={enabled}
              onChange={toggleReminders}
            />
            <span className="toggle-slider"></span>
          </label>
          <div className="control-info">
            <h3>Enable Break Reminders</h3>
            <p>Get notified to take breaks at regular intervals</p>
          </div>
        </div>

        {enabled && (
          <>
            <div className="interval-selector">
              <label>Remind me every:</label>
              <div className="interval-buttons">
                {[30, 45, 60, 90, 120].map((mins) => (
                  <button
                    key={mins}
                    className={`interval-btn ${interval === mins ? 'active' : ''}`}
                    onClick={() => setInterval(mins)}
                  >
                    {mins} min
                  </button>
                ))}
              </div>
            </div>

            <button
              className="permission-btn"
              onClick={requestNotificationPermission}
            >
              {Notification.permission === 'granted' ? '✓ Notifications Enabled' : 'Enable Browser Notifications'}
            </button>
          </>
        )}
      </div>

      {enabled && (
        <div className="reminder-status">
          <div className="status-card">
            <div className="status-label">Next Break</div>
            <div className="status-value">{formatTime(nextBreak)}</div>
          </div>
          <div className="status-card">
            <div className="status-label">Breaks Taken Today</div>
            <div className="status-value">{breakCount}</div>
          </div>
          {lastBreak && (
            <div className="status-card">
              <div className="status-label">Last Break</div>
              <div className="status-value">{formatTime(lastBreak)}</div>
            </div>
          )}
        </div>
      )}

      <div className="break-suggestions">
        <h3>💡 Break Activity Suggestions</h3>
        <ul>
          {breakSuggestions.map((suggestion, index) => (
            <li key={index}>{suggestion}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default BreakReminders

