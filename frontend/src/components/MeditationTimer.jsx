import React, { useState, useEffect, useRef } from 'react'
import './MeditationTimer.css'

function MeditationTimer() {
  const [timeLeft, setTimeLeft] = useState(10 * 60) // 10 minutes default
  const [isRunning, setIsRunning] = useState(false)
  const [selectedDuration, setSelectedDuration] = useState(10)
  const [sessions, setSessions] = useState(0)
  const [totalMinutes, setTotalMinutes] = useState(0)
  const [breathingActive, setBreathingActive] = useState(false)
  const intervalRef = useRef(null)

  const durations = [5, 10, 15, 20, 30]

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleComplete()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [isRunning, timeLeft])

  useEffect(() => {
    const saved = localStorage.getItem('meditationData')
    if (saved) {
      const data = JSON.parse(saved)
      setSessions(data.sessions || 0)
      setTotalMinutes(data.totalMinutes || 0)
    }
  }, [])

  const handleComplete = () => {
    setIsRunning(false)
    setSessions(prev => {
      const newSessions = prev + 1
      const newMinutes = totalMinutes + selectedDuration
      setTotalMinutes(newMinutes)
      localStorage.setItem('meditationData', JSON.stringify({ 
        sessions: newSessions, 
        totalMinutes: newMinutes 
      }))
      return newSessions
    })
    playCompletionSound()
  }

  const playCompletionSound = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.frequency.value = 440
    oscillator.type = 'sine'
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1)
    
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 1)
  }

  const startTimer = () => {
    setIsRunning(true)
    setTimeLeft(selectedDuration * 60)
  }

  const pauseTimer = () => setIsRunning(false)
  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(selectedDuration * 60)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const percentage = ((selectedDuration * 60 - timeLeft) / (selectedDuration * 60)) * 100

  return (
    <div className="meditation-timer">
      <div className="meditation-header">
        <h2>🧘 Meditation Timer</h2>
        <p>Find peace and mindfulness with guided meditation</p>
      </div>

      <div className="duration-selector">
        <label>Select Duration (minutes):</label>
        <div className="duration-buttons">
          {durations.map((dur) => (
            <button
              key={dur}
              className={`duration-btn ${selectedDuration === dur ? 'active' : ''}`}
              onClick={() => {
                setSelectedDuration(dur)
                if (!isRunning) setTimeLeft(dur * 60)
              }}
            >
              {dur} min
            </button>
          ))}
        </div>
      </div>

      <div className="meditation-display">
        <div className="meditation-circle">
          <svg viewBox="0 0 200 200" className="meditation-svg">
            <circle cx="100" cy="100" r="85" fill="none" stroke="#e9ecef" strokeWidth="15" />
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="#43e97b"
              strokeWidth="15"
              strokeDasharray={`${2 * Math.PI * 85}`}
              strokeDashoffset={`${2 * Math.PI * 85 * (1 - percentage / 100)}`}
              strokeLinecap="round"
              transform="rotate(-90 100 100)"
              className="meditation-progress"
            />
          </svg>
          <div className="meditation-text">
            <div className="meditation-time">{formatTime(timeLeft)}</div>
            <div className="meditation-label">Meditation</div>
          </div>
        </div>
      </div>

      <div className="breathing-exercise">
        <button
          className={`breathing-btn ${breathingActive ? 'active' : ''}`}
          onClick={() => setBreathingActive(!breathingActive)}
        >
          {breathingActive ? '🌬️ Stop Breathing Guide' : '🌬️ Start Breathing Guide'}
        </button>
        {breathingActive && (
          <div className="breathing-circle">
            <div className="breathing-text">Breathe</div>
          </div>
        )}
      </div>

      <div className="meditation-controls">
        {!isRunning ? (
          <button className="btn-start-meditation" onClick={startTimer}>
            ▶ Start Meditation
          </button>
        ) : (
          <button className="btn-pause-meditation" onClick={pauseTimer}>
            ⏸ Pause
          </button>
        )}
        <button className="btn-reset-meditation" onClick={resetTimer}>
          ↻ Reset
        </button>
      </div>

      <div className="meditation-stats">
        <div className="stat-item">
          <div className="stat-value">{sessions}</div>
          <div className="stat-label">Sessions</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{totalMinutes} min</div>
          <div className="stat-label">Total Time</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{sessions > 0 ? Math.floor(totalMinutes / sessions) : 0} min</div>
          <div className="stat-label">Avg Session</div>
        </div>
      </div>
    </div>
  )
}

export default MeditationTimer

