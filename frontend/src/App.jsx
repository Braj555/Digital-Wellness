import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ChatbotButton from './components/ChatbotButton'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'
import Attention from './pages/Attention'
import Distraction from './pages/Distraction'
import Stimulation from './pages/Stimulation'
import Neuroplasticity from './pages/Neuroplasticity'
import SwitchingPenalty from './pages/SwitchingPenalty'
import BrainsDowntime from './pages/BrainsDowntime'
import SocialMediaAddiction from './pages/SocialMediaAddiction'
import Overthinking from './pages/Overthinking'
import Sleep from './pages/Sleep'
import Meditation from './pages/Meditation'
import Habits from './pages/Habits'
import DigitalDetox from './pages/DigitalDetox'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard/*" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/attention" element={<Attention />} />
            <Route path="/distraction" element={<Distraction />} />
            <Route path="/stimulation" element={<Stimulation />} />
            <Route path="/neuroplasticity" element={<Neuroplasticity />} />
            <Route path="/switching-penalty" element={<SwitchingPenalty />} />
            <Route path="/brains-downtime" element={<BrainsDowntime />} />
            <Route path="/social-media-addiction" element={<SocialMediaAddiction />} />
            <Route path="/overthinking" element={<Overthinking />} />
            <Route path="/sleep" element={<Sleep />} />
            <Route path="/meditation" element={<Meditation />} />
            <Route path="/habits" element={<Habits />} />
            <Route path="/digital-detox" element={<DigitalDetox />} />
          </Routes>
        </main>
        <ChatbotButton />
      </div>
    </Router>
  )
}

export default App

