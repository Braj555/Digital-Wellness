import React from 'react'
import { Link } from 'react-router-dom'
import WellnessCard from '../components/WellnessCard'
import './Home.css'

function Home() {
  const wellnessTopics = [
    {
      title: 'Attention',
      description: 'Learn how to improve your focus and maintain deep attention in a distracted world.',
      icon: '🎯',
      link: '/attention',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Distraction',
      description: 'Understand distractions and develop strategies to minimize their impact on your productivity.',
      icon: '🔔',
      link: '/distraction',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      title: 'Stimulation',
      description: 'Explore how digital stimulation affects your brain and find balance in your digital consumption.',
      icon: '⚡',
      link: '/stimulation',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      title: 'Neuroplasticity',
      description: 'Discover how your brain adapts and changes, and how to positively influence your neural pathways.',
      icon: '🧠',
      link: '/neuroplasticity',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      title: 'Switching Penalty',
      description: 'Understand the cognitive cost of task switching and learn to maintain focus.',
      icon: '🔄',
      link: '/switching-penalty',
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      title: 'Brains Downtime',
      description: 'Learn the importance of rest and idle time for optimal brain function and creativity.',
      icon: '🌙',
      link: '/brains-downtime',
      color: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    },
    {
      title: 'Social Media Addiction',
      description: 'Recognize signs of social media addiction and develop healthier digital habits.',
      icon: '📱',
      link: '/social-media-addiction',
      color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    },
    {
      title: 'Overthinking',
      description: 'Break free from the cycle of overthinking and find peace in the present moment.',
      icon: '🌀',
      link: '/overthinking',
      color: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)'
    },
    {
      title: 'Sleep',
      description: 'Improve your sleep quality and understand the relationship between digital devices and rest.',
      icon: '😴',
      link: '/sleep',
      color: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)'
    },
    {
      title: 'Meditation',
      description: 'Practice mindfulness and meditation techniques to enhance mental well-being.',
      icon: '🧘',
      link: '/meditation',
      color: 'linear-gradient(135deg, #fad0c4 0%, #ffd1ff 100%)'
    },
    {
      title: 'Habits',
      description: 'Build positive digital habits and break free from negative patterns.',
      icon: '✨',
      link: '/habits',
      color: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    },
    {
      title: 'Digital Detox',
      description: 'Plan and execute effective digital detox strategies for improved well-being.',
      icon: '🌿',
      link: '/digital-detox',
      color: 'linear-gradient(135deg, #a8caba 0%, #5d4e75 100%)'
    }
  ]

  const dashboardTools = [
    {
      title: 'Wellness Score',
      description: 'Calculate your overall digital wellness score and track improvements.',
      icon: '🎯',
      link: '/dashboard/wellness-score',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Focus Timer',
      description: 'Use Pomodoro technique for focused work sessions and productivity.',
      icon: '🍅',
      link: '/dashboard/focus-timer',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Meditation Timer',
      description: 'Practice mindfulness and meditation with guided breathing exercises.',
      icon: '🧘',
      link: '/dashboard/meditation',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      title: 'Digital Detox Tracker',
      description: 'Track your time away from digital devices and build detox habits.',
      icon: '🌿',
      link: '/dashboard/detox',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      title: 'Habit Tracker',
      description: 'Build and maintain positive digital wellness habits with daily tracking.',
      icon: '✨',
      link: '/dashboard/habits',
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      title: 'Break Reminders',
      description: 'Get smart notifications to take regular breaks and stay healthy.',
      icon: '⏰',
      link: '/dashboard/breaks',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      title: 'Goals & Challenges',
      description: 'Set personal goals and complete wellness challenges to stay motivated.',
      icon: '🎯',
      link: '/dashboard/goals',
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    }
  ]

  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to Digital Wellness Hub</h1>
        <p className="hero-subtitle">
          Your comprehensive guide to understanding and improving your relationship with technology
        </p>
      </div>

      {/* Dashboard Tools Section */}
      <section className="home-section dashboard-section">
        <div className="section-header">
          <h2>📊 Tools & Tracking</h2>
          <p>Monitor your digital wellness journey with interactive tools</p>
          <Link to="/dashboard" className="section-link">
            View All Tools →
          </Link>
        </div>
        <div className="wellness-grid">
          {dashboardTools.map((tool, index) => (
            <WellnessCard key={index} {...tool} />
          ))}
        </div>
      </section>

      {/* Learning Resources Section */}
      <section className="home-section learning-section">
        <div className="section-header">
          <h2>📚 Learning Resources</h2>
          <p>Explore topics about digital wellness and improve your knowledge</p>
        </div>
        <div className="wellness-grid">
          {wellnessTopics.map((topic, index) => (
            <WellnessCard key={index} {...topic} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
