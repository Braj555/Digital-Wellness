import React, { useState, useEffect } from 'react'
import './PageTemplate.css'
import axios from 'axios'

function PageTemplate({ title, icon, color, content }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`/api/wellness/${title.toLowerCase().replace(/\s+/g, '-')}`)
        setData(response.data)
      } catch (error) {
        console.error('Error fetching data:', error)
        setData({ content: content || 'Content coming soon...' })
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [title, content])

  if (loading) {
    return (
      <div className="page-template">
        <div className="page-header" style={{ background: color }}>
          <div className="page-icon">{icon}</div>
          <h1>{title}</h1>
        </div>
        <div className="page-content">
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="page-template">
      <div className="page-header" style={{ background: color }}>
        <div className="page-icon">{icon}</div>
        <h1>{title}</h1>
      </div>
      <div className="page-content">
        <div className="content-section">
          <h2>Overview</h2>
          <p>{data?.content || content || 'Content coming soon...'}</p>
        </div>
        {data?.tips && (
          <div className="content-section">
            <h2>Tips & Strategies</h2>
            <ul>
              {data.tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
        {data?.resources && (
          <div className="content-section">
            <h2>Resources</h2>
            <ul>
              {data.resources.map((resource, index) => (
                <li key={index}>{resource}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default PageTemplate

