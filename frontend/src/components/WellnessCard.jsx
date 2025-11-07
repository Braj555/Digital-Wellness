import React from 'react'
import { Link } from 'react-router-dom'
import './WellnessCard.css'

function WellnessCard({ title, description, icon, link, color }) {
  return (
    <Link to={link} className="wellness-card">
      <div className="card-icon" style={{ background: color }}>
        {icon}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="card-link">Learn more →</span>
    </Link>
  )
}

export default WellnessCard

