import React, { useState, useEffect } from 'react'
import './CalendarView.css'

function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [events, setEvents] = useState({})

  useEffect(() => {
    loadEvents()
  }, [])

  const loadEvents = () => {
    const saved = localStorage.getItem('calendarEvents')
    if (saved) {
      setEvents(JSON.parse(saved))
    }
  }

  const saveEvents = (newEvents) => {
    localStorage.setItem('calendarEvents', JSON.stringify(newEvents))
    setEvents(newEvents)
  }

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }
    return days
  }

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const navigateMonth = (direction) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1))
  }

  const getDateKey = (day) => {
    if (!day) return null
    return `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  const getDateEvents = (day) => {
    const key = getDateKey(day)
    return events[key] || []
  }

  const hasEvent = (day) => {
    const dateEvents = getDateEvents(day)
    return dateEvents.length > 0
  }

  const isToday = (day) => {
    if (!day) return false
    const today = new Date()
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    )
  }

  const isSelected = (day) => {
    if (!day) return false
    return (
      day === selectedDate.getDate() &&
      currentDate.getMonth() === selectedDate.getMonth() &&
      currentDate.getFullYear() === selectedDate.getFullYear()
    )
  }

  const handleDateClick = (day) => {
    if (day) {
      setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))
    }
  }

  const selectedDateKey = getDateKey(selectedDate.getDate())
  const selectedEvents = events[selectedDateKey] || []

  // Load data from other trackers
  useEffect(() => {
    const loadTrackerData = () => {
      const detoxSessions = JSON.parse(localStorage.getItem('detoxSessions') || '[]')
      const meditation = JSON.parse(localStorage.getItem('meditationData') || '{"sessions": 0}')
      const pomodoro = JSON.parse(localStorage.getItem('pomodoroData') || '{"sessions": 0}')
      
      const newEvents = {}
      
      detoxSessions.forEach(session => {
        const date = new Date(session.startTime).toISOString().split('T')[0]
        if (!newEvents[date]) newEvents[date] = []
        newEvents[date].push({ type: 'detox', title: 'Detox Session', duration: `${session.duration.hours}h ${session.duration.minutes}m` })
      })
      
      if (meditation.sessions > 0) {
        const today = new Date().toISOString().split('T')[0]
        if (!newEvents[today]) newEvents[today] = []
        newEvents[today].push({ type: 'meditation', title: 'Meditation Session', duration: `${meditation.totalMinutes} min` })
      }
      
      if (pomodoro.sessions > 0) {
        const today = new Date().toISOString().split('T')[0]
        if (!newEvents[today]) newEvents[today] = []
        newEvents[today].push({ type: 'pomodoro', title: 'Pomodoro Sessions', duration: `${pomodoro.completedPomodoros} completed` })
      }
      
      saveEvents({ ...events, ...newEvents })
    }
    
    loadTrackerData()
  }, [])

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <h2>📅 Calendar View</h2>
        <p>Visualize your wellness activities throughout the month</p>
      </div>

      <div className="calendar-container">
        <div className="calendar-nav">
          <button onClick={() => navigateMonth(-1)} className="nav-btn">←</button>
          <h3>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
          <button onClick={() => navigateMonth(1)} className="nav-btn">→</button>
        </div>

        <div className="calendar-grid">
          <div className="calendar-weekdays">
            {dayNames.map(day => (
              <div key={day} className="weekday">{day}</div>
            ))}
          </div>

          <div className="calendar-days">
            {getDaysInMonth(currentDate).map((day, index) => (
              <div
                key={index}
                className={`calendar-day ${!day ? 'empty' : ''} ${isToday(day) ? 'today' : ''} ${isSelected(day) ? 'selected' : ''} ${hasEvent(day) ? 'has-event' : ''}`}
                onClick={() => handleDateClick(day)}
              >
                {day && <span className="day-number">{day}</span>}
                {hasEvent(day) && <span className="event-dot"></span>}
              </div>
            ))}
          </div>
        </div>

        <div className="calendar-events">
          <h3>Events for {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</h3>
          {selectedEvents.length > 0 ? (
            <div className="events-list">
              {selectedEvents.map((event, index) => (
                <div key={index} className={`event-item ${event.type}`}>
                  <span className="event-icon">
                    {event.type === 'detox' && '🌿'}
                    {event.type === 'meditation' && '🧘'}
                    {event.type === 'pomodoro' && '🍅'}
                  </span>
                  <div className="event-info">
                    <div className="event-title">{event.title}</div>
                    <div className="event-duration">{event.duration}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-events">No events for this date</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CalendarView

