import React from 'react'
import DetoxTracker from '../components/DetoxTracker'
import PageTemplate from './PageTemplate'
import './DigitalDetox.css'

function DigitalDetox() {
  return (
    <div className="digital-detox-page">
      <PageTemplate
        title="Digital Detox"
        icon="🌿"
        color="linear-gradient(135deg, #a8caba 0%, #5d4e75 100%)"
        content="A digital detox involves taking intentional breaks from digital devices and technology. Planning and executing effective detox strategies can reset your relationship with technology."
      />
      <div className="detox-tracker-section">
        <DetoxTracker />
      </div>
    </div>
  )
}

export default DigitalDetox

