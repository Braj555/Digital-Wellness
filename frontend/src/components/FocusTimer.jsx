import React, { useState, useEffect, useRef } from 'react'
import './FocusTimer.css'

function FocusTimer() {
  const [mode, setMode] = useState('work') // work, shortBreak, longBreak
  const [timeLeft, setTimeLeft] = useState(25 * 60) // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const [completedPomodoros, setCompletedPomodoros] = useState(0)
  const intervalRef = useRef(null)
  const audioRef = useRef(null)

  const modes = {
    work: { duration: 25 * 60, label: 'Focus Time', color: '#667eea' },
    shortBreak: { duration: 5 * 60, label: 'Short Break', color: '#43e97b' },
    longBreak: { duration: 15 * 60, label: 'Long Break', color: '#764ba2' }
  }

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimerComplete()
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
    // Load saved data
    const saved = localStorage.getItem('pomodoroData')
    if (saved) {
      const data = JSON.parse(saved)
      setSessions(data.sessions || 0)
      setCompletedPomodoros(data.completedPomodoros || 0)
    }
  }, [])

  const handleTimerComplete = () => {
    setIsRunning(false)
    playSound()
    
    if (mode === 'work') {
      const newCompleted = completedPomodoros + 1
      setCompletedPomodoros(newCompleted)
      setSessions(prev => {
        const newSessions = prev + 1
        saveData(newSessions, newCompleted)
        return newSessions
      })
      
      // After 4 work sessions, suggest long break
      if (newCompleted % 4 === 0) {
        setMode('longBreak')
        setTimeLeft(modes.longBreak.duration)
      } else {
        setMode('shortBreak')
        setTimeLeft(modes.shortBreak.duration)
      }
    } else {
      // Break finished, back to work
      setMode('work')
      setTimeLeft(modes.work.duration)
    }
  }

  const saveData = (sessions, pomodoros) => {
    localStorage.setItem('pomodoroData', JSON.stringify({ sessions, completedPomodoros: pomodoros }))
  }

  const playSound = () => {
    // Simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.frequency.value = 800
    oscillator.type = 'sine'
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
    
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.5)
  }

  const startTimer = () => setIsRunning(true)
  const pauseTimer = () => setIsRunning(false)
  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(modes[mode].duration)
  }

  const switchMode = (newMode) => {
    setIsRunning(false)
    setMode(newMode)
    setTimeLeft(modes[newMode].duration)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const percentage = ((modes[mode].duration - timeLeft) / modes[mode].duration) * 100

  return (
    <div className="focus-timer">
      <div className="timer-header">
        <h2>🍅 Focus Timer (Pomodoro)</h2>
        <p>Stay focused and productive with timed work sessions</p>
      </div>

      <div className="timer-mode-selector">
        {Object.entries(modes).map(([key, value]) => (
          <button
            key={key}
            className={`mode-btn ${mode === key ? 'active' : ''}`}
            onClick={() => switchMode(key)}
            style={{ '--color': value.color }}
          >
            {value.label}
          </button>
        ))}
      </div>

      <div className="timer-display-container">
        <div className="timer-circle" style={{ '--color': modes[mode].color }}>
          <svg viewBox="0 0 200 200" className="timer-svg">
            <circle cx="100" cy="100" r="85" fill="none" stroke="#e9ecef" strokeWidth="15" />
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke={modes[mode].color}
              strokeWidth="15"
              strokeDasharray={`${2 * Math.PI * 85}`}
              strokeDashoffset={`${2 * Math.PI * 85 * (1 - percentage / 100)}`}
              strokeLinecap="round"
              transform="rotate(-90 100 100)"
              className="progress-circle"
            />
          </svg>
          <div className="timer-text">
            <div className="timer-time">{formatTime(timeLeft)}</div>
            <div className="timer-label">{modes[mode].label}</div>
          </div>
        </div>
      </div>

      <div className="timer-controls">
        {!isRunning ? (
          <button className="btn-start" onClick={startTimer}>
            ▶ Start
          </button>
        ) : (
          <button className="btn-pause" onClick={pauseTimer}>
            ⏸ Pause
          </button>
        )}
        <button className="btn-reset" onClick={resetTimer}>
          ↻ Reset
        </button>
      </div>

      <div className="timer-stats">
        <div className="stat-item">
          <div className="stat-value">{completedPomodoros}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{sessions}</div>
          <div className="stat-label">Total Sessions</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{Math.floor(completedPomodoros * 25 / 60)}h</div>
          <div className="stat-label">Focus Time</div>
        </div>
      </div>
    </div>
  )
}

export default FocusTimer
