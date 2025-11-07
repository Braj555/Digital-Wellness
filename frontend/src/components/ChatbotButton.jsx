import React, { useState } from 'react'
import Chatbot from './Chatbot'
import './ChatbotButton.css'

function ChatbotButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button 
        className="chatbot-button"
        onClick={() => setIsOpen(true)}
        aria-label="Open chatbot"
      >
        <span className="chatbot-button-icon">💬</span>
        <span className="chatbot-button-text">Ask Assistant</span>
      </button>
      <Chatbot isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  )
}

export default ChatbotButton

