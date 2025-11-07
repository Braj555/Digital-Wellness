import React, { useState, useEffect } from 'react'
import './DetoxTracker.css'

function DetoxTracker() {
  const [isActive, setIsActive] = useState(false)
  const [startTime, setStartTime] = useState(null)
  const [duration, setDuration] = useState({ hours: 0, minutes: 0, seconds: 0 })
  const [savedSessions, setSavedSessions] = useState([])

  useEffect(() => {
    // Load saved sessions from localStorage
    const saved = localStorage.getItem('detoxSessions')
    if (saved) {
      setSavedSessions(JSON.parse(saved))
    }

    // Load active session
    const activeSession = localStorage.getItem('activeDetoxSession')
    if (activeSession) {
      const session = JSON.parse(activeSession)
      setStartTime(new Date(session.startTime))
      setIsActive(true)
    }
  }, [])

  useEffect(() => {
    let interval = null
    if (isActive && startTime) {
      interval = setInterval(() => {
        const now = new Date()
        const diff = now - startTime
        const hours = Math.floor(diff / 3600000)
        const minutes = Math.floor((diff % 3600000) / 60000)
        const seconds = Math.floor((diff % 60000) / 1000)
        setDuration({ hours, minutes, seconds })
      }, 1000)
    } else {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [isActive, startTime])

  const startDetox = () => {
    const now = new Date()
    setStartTime(now)
    setIsActive(true)
    localStorage.setItem('activeDetoxSession', JSON.stringify({ startTime: now }))
  }

  const stopDetox = () => {
    if (startTime) {
      const now = new Date()
      const diff = now - startTime
      const hours = Math.floor(diff / 3600000)
      const minutes = Math.floor((diff % 3600000) / 60000)
      
      const newSession = {
        id: Date.now(),
        startTime: startTime.toISOString(),
        endTime: now.toISOString(),
        duration: { hours, minutes },
        date: new Date().toLocaleDateString()
      }

      const updated = [newSession, ...savedSessions].slice(0, 10) // Keep last 10
      setSavedSessions(updated)
      localStorage.setItem('detoxSessions', JSON.stringify(updated))
      localStorage.removeItem('activeDetoxSession')
    }
    
    setIsActive(false)
    setStartTime(null)
    setDuration({ hours: 0, minutes: 0, seconds: 0 })
  }

  const formatTime = (duration) => {
    return `${String(duration.hours).padStart(2, '0')}:${String(duration.minutes).padStart(2, '0')}:${String(duration.seconds).padStart(2, '0')}`
  }

  const totalHours = savedSessions.reduce((sum, session) => sum + session.duration.hours + session.duration.minutes / 60, 0)

  return (
    <div className="detox-tracker">
      <div className="detox-header">
        <h2>🌿 Digital Detox Tracker</h2>
        <p>Track your time away from digital devices</p>
      </div>

      <div className="detox-timer">
        <div className="timer-display">
          <div className="time-unit">
            <span className="time-value">{String(duration.hours).padStart(2, '0')}</span>
            <span className="time-label">Hours</span>
          </div>
          <span className="time-separator">:</span>
          <div className="time-unit">
            <span className="time-value">{String(duration.minutes).padStart(2, '0')}</span>
            <span className="time-label">Minutes</span>
          </div>
          <span className="time-separator">:</span>
          <div className="time-unit">
            <span className="time-value">{String(duration.seconds).padStart(2, '0')}</span>
            <span className="time-label">Seconds</span>
          </div>
        </div>

        <div className="timer-controls">
          {!isActive ? (
            <button className="btn-start" onClick={startDetox}>
              ▶ Start Detox
            </button>
          ) : (
            <button className="btn-stop" onClick={stopDetox}>
              ⏹ Stop Detox
            </button>
          )}
        </div>
      </div>

      <div className="detox-stats">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <div className="stat-value">{savedSessions.length}</div>
            <div className="stat-label">Sessions</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏱️</div>
          <div className="stat-info">
            <div className="stat-value">{totalHours.toFixed(1)}h</div>
            <div className="stat-label">Total Time</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-info">
            <div className="stat-value">{savedSessions.length > 0 ? (totalHours / savedSessions.length).toFixed(1) : 0}h</div>
            <div className="stat-label">Avg Session</div>
          </div>
        </div>
      </div>

      {savedSessions.length > 0 && (
        <div className="detox-history">
          <h3>Recent Sessions</h3>
          <div className="history-list">
            {savedSessions.map((session) => (
              <div key={session.id} className="history-item">
                <div className="history-date">{session.date}</div>
                <div className="history-duration">
                  {session.duration.hours}h {session.duration.minutes}m
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default DetoxTracker

