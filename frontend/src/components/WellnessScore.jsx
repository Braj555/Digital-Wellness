import React, { useState, useEffect } from 'react'
import './WellnessScore.css'

function WellnessScore() {
  const [scores, setScores] = useState({
    screenTime: 50,
    sleep: 75,
    meditation: 60,
    socialMedia: 40,
    focus: 70,
    breaks: 80
  })

  const [overallScore, setOverallScore] = useState(0)

  useEffect(() => {
    // Load from localStorage
    const saved = localStorage.getItem('wellnessScores')
    if (saved) {
      setScores(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    // Calculate overall score
    const values = Object.values(scores)
    const average = values.reduce((sum, val) => sum + val, 0) / values.length
    setOverallScore(Math.round(average))
    localStorage.setItem('wellnessScores', JSON.stringify(scores))
  }, [scores])

  const handleScoreChange = (key, value) => {
    setScores(prev => ({
      ...prev,
      [key]: Math.max(0, Math.min(100, value))
    }))
  }

  const getScoreColor = (score) => {
    if (score >= 80) return '#43e97b'
    if (score >= 60) return '#fee140'
    if (score >= 40) return '#fa709a'
    return '#f5576c'
  }

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent'
    if (score >= 60) return 'Good'
    if (score >= 40) return 'Fair'
    return 'Poor'
  }

  const scoreLabels = {
    screenTime: 'Screen Time',
    sleep: 'Sleep Quality',
    meditation: 'Meditation',
    socialMedia: 'Social Media',
    focus: 'Focus Time',
    breaks: 'Breaks Taken'
  }

  return (
    <div className="wellness-score">
      <div className="score-header">
        <h2>🎯 Wellness Score</h2>
        <p>Calculate your overall digital wellness</p>
      </div>

      <div className="overall-score-display">
        <div className="score-circle">
          <svg viewBox="0 0 200 200" className="score-ring">
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="#e9ecef"
              strokeWidth="15"
            />
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke={getScoreColor(overallScore)}
              strokeWidth="15"
              strokeDasharray={`${2 * Math.PI * 85}`}
              strokeDashoffset={`${2 * Math.PI * 85 * (1 - overallScore / 100)}`}
              strokeLinecap="round"
              transform="rotate(-90 100 100)"
              className="score-progress"
            />
          </svg>
          <div className="score-content">
            <div className="score-value" style={{ color: getScoreColor(overallScore) }}>
              {overallScore}
            </div>
            <div className="score-label">{getScoreLabel(overallScore)}</div>
          </div>
        </div>
      </div>

      <div className="score-breakdown">
        <h3>Score Breakdown</h3>
        {Object.entries(scores).map(([key, value]) => (
          <div key={key} className="score-item">
            <div className="score-item-header">
              <span className="score-item-label">{scoreLabels[key]}</span>
              <span className="score-item-value" style={{ color: getScoreColor(value) }}>
                {value}/100
              </span>
            </div>
            <div className="score-slider-container">
              <input
                type="range"
                min="0"
                max="100"
                value={value}
                onChange={(e) => handleScoreChange(key, parseInt(e.target.value))}
                className="score-slider"
                style={{
                  background: `linear-gradient(to right, ${getScoreColor(value)} 0%, ${getScoreColor(value)} ${value}%, #e9ecef ${value}%, #e9ecef 100%)`
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="score-tips">
        <h3>💡 Tips to Improve</h3>
        <ul>
          {overallScore < 80 && (
            <li>Set daily screen time limits and stick to them</li>
          )}
          {scores.sleep < 70 && (
            <li>Aim for 7-9 hours of quality sleep each night</li>
          )}
          {scores.meditation < 60 && (
            <li>Practice 10 minutes of meditation daily</li>
          )}
          {scores.socialMedia > 60 && (
            <li>Limit social media usage to specific times</li>
          )}
          {scores.breaks < 70 && (
            <li>Take regular breaks every 45-60 minutes</li>
          )}
          {overallScore >= 80 && (
            <li>Great job! Keep maintaining your healthy digital habits!</li>
          )}
        </ul>
      </div>
    </div>
  )
}

export default WellnessScore

