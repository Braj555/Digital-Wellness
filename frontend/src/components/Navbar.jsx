import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navRef = useRef(null)
  const location = useLocation()

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
        setIsMobileMenuOpen(false)
      }
    }

    // Close menu on escape key
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false)
        setIsMobileMenuOpen(false)
      }
    }

    if (isDropdownOpen || isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isDropdownOpen, isMobileMenuOpen])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  const menuItems = [
    { path: '/attention', label: 'Attention', icon: '🎯' },
    { path: '/distraction', label: 'Distraction', icon: '🔔' },
    { path: '/stimulation', label: 'Stimulation', icon: '⚡' },
    { path: '/neuroplasticity', label: 'Neuroplasticity', icon: '🧠' },
    { path: '/switching-penalty', label: 'Switching Penalty', icon: '🔄' },
    { path: '/brains-downtime', label: 'Brains Downtime', icon: '🌙' },
    { path: '/social-media-addiction', label: 'Social Media', icon: '📱' },
    { path: '/overthinking', label: 'Overthinking', icon: '🌀' },
    { path: '/sleep', label: 'Sleep', icon: '😴' },
    { path: '/meditation', label: 'Meditation', icon: '🧘' },
    { path: '/habits', label: 'Habits', icon: '✨' },
    { path: '/digital-detox', label: 'Digital Detox', icon: '🌿' }
  ]

  return (
    <nav className="navbar" ref={navRef}>
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={() => setIsMobileMenuOpen(false)}>
          <span className="logo-icon">🧠</span>
          <span className="logo-text">Digital Wellness</span>
        </Link>

        {/* Desktop Menu */}
        <div className="nav-menu-desktop">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            Home
          </Link>
          <div className="dropdown">
            <button 
              className={`dropdown-toggle ${isDropdownOpen ? 'active' : ''}`}
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              onMouseEnter={() => setIsDropdownOpen(true)}
            >
              Topics <span className="dropdown-arrow">▼</span>
            </button>
            <div 
              className={`dropdown-menu ${isDropdownOpen ? 'show' : ''}`}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              {menuItems.map((item, index) => (
                <Link 
                  key={index}
                  to={item.path} 
                  className={`dropdown-item ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <span className="dropdown-icon">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <Link to="/dashboard" className={`nav-link ${location.pathname.startsWith('/dashboard') ? 'active' : ''}`}>
            Dashboard
          </Link>
          <Link to="/settings" className={`nav-link ${location.pathname === '/settings' ? 'active' : ''}`}>
            Settings
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`nav-toggle ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Mobile Menu */}
        <div className={`nav-menu-mobile ${isMobileMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`mobile-link ${location.pathname === '/' ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/dashboard" 
            className={`mobile-link ${location.pathname.startsWith('/dashboard') ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Dashboard
          </Link>
          <Link 
            to="/settings" 
            className={`mobile-link ${location.pathname === '/settings' ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Settings
          </Link>
          <div className="mobile-divider"></div>
          <div className="mobile-section-title">Wellness Topics</div>
          {menuItems.map((item, index) => (
            <Link 
              key={index}
              to={item.path} 
              className={`mobile-link ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="mobile-icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar

