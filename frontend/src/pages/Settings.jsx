import React, { useState, useEffect } from 'react'
import './Settings.css'

function Settings() {
  const [settings, setSettings] = useState({
    theme: 'light',
    notifications: true,
    breakReminders: true,
    soundEnabled: true,
    autoStartBreaks: false,
    dataRetention: '30'
  })

  useEffect(() => {
    const saved = localStorage.getItem('appSettings')
    if (saved) {
      setSettings(JSON.parse(saved))
    }
  }, [])

  const updateSetting = (key, value) => {
    const updated = { ...settings, [key]: value }
    setSettings(updated)
    localStorage.setItem('appSettings', JSON.stringify(updated))
  }

  const exportData = () => {
    const data = {
      detoxSessions: JSON.parse(localStorage.getItem('detoxSessions') || '[]'),
      meditationData: JSON.parse(localStorage.getItem('meditationData') || '{}'),
      pomodoroData: JSON.parse(localStorage.getItem('pomodoroData') || '{}'),
      screenTime: localStorage.getItem('screenTime') || '0',
      habits: JSON.parse(localStorage.getItem('wellnessHabits') || '[]'),
      goals: JSON.parse(localStorage.getItem('wellnessGoals') || '[]'),
      achievements: JSON.parse(localStorage.getItem('achievements') || '[]'),
      exportDate: new Date().toISOString()
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `wellness-data-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const clearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      localStorage.clear()
      window.location.reload()
    }
  }

  const resetSettings = () => {
    if (window.confirm('Reset all settings to default?')) {
      const defaultSettings = {
        theme: 'light',
        notifications: true,
        breakReminders: true,
        soundEnabled: true,
        autoStartBreaks: false,
        dataRetention: '30'
      }
      setSettings(defaultSettings)
      localStorage.setItem('appSettings', JSON.stringify(defaultSettings))
    }
  }

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>⚙️ Settings</h1>
        <p>Customize your Digital Wellness experience</p>
      </div>

      <div className="settings-sections">
        <section className="settings-section">
          <h2>Preferences</h2>
          <div className="setting-item">
            <div className="setting-info">
              <h3>Theme</h3>
              <p>Choose your preferred color theme</p>
            </div>
            <select
              value={settings.theme}
              onChange={(e) => updateSetting('theme', e.target.value)}
              className="setting-control"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto (System)</option>
            </select>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Notifications</h3>
              <p>Enable browser notifications</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) => updateSetting('notifications', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Break Reminders</h3>
              <p>Enable automatic break reminders</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={settings.breakReminders}
                onChange={(e) => updateSetting('breakReminders', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Sound Effects</h3>
              <p>Play sounds for timer completions</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={(e) => updateSetting('soundEnabled', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </section>

        <section className="settings-section">
          <h2>Data Management</h2>
          <div className="setting-item">
            <div className="setting-info">
              <h3>Data Retention</h3>
              <p>How long to keep your data</p>
            </div>
            <select
              value={settings.dataRetention}
              onChange={(e) => updateSetting('dataRetention', e.target.value)}
              className="setting-control"
            >
              <option value="7">7 days</option>
              <option value="30">30 days</option>
              <option value="90">90 days</option>
              <option value="365">1 year</option>
              <option value="forever">Forever</option>
            </select>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Export Data</h3>
              <p>Download all your wellness data as JSON</p>
            </div>
            <button onClick={exportData} className="btn-export">
              Export Data
            </button>
          </div>
        </section>

        <section className="settings-section">
          <h2>Danger Zone</h2>
          <div className="setting-item">
            <div className="setting-info">
              <h3>Clear All Data</h3>
              <p>Permanently delete all your data and settings</p>
            </div>
            <button onClick={clearData} className="btn-danger">
              Clear All Data
            </button>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Reset Settings</h3>
              <p>Reset all settings to default values</p>
            </div>
            <button onClick={resetSettings} className="btn-reset">
              Reset Settings
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Settings

