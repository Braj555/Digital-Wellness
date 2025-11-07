import React, { useState, useEffect, useRef } from 'react'
import './Chatbot.css'
import axios from 'axios'

function Chatbot({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      text: "Hi! I'm your Digital Wellness Assistant. I can help answer questions about digital wellness topics like Attention, Distraction, Sleep, Meditation, and more. What would you like to know?",
      sender: 'bot'
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const wellnessTopics = {
    'attention': {
      info: 'Attention is the ability to focus on specific information while filtering out distractions. In our digital age, maintaining sustained attention has become increasingly challenging due to constant notifications and information overload.',
      tips: [
        'Practice single-tasking instead of multi-tasking',
        'Use the Pomodoro Technique for focused work sessions',
        'Turn off non-essential notifications',
        'Create a dedicated workspace free from distractions',
        'Practice mindfulness meditation to improve focus',
        'Take regular breaks to maintain attention span'
      ]
    },
    'distraction': {
      info: 'Digital distractions are everywhere - notifications, social media, emails. Understanding how distractions work and implementing strategies to minimize them is crucial for productivity and mental well-being.',
      tips: [
        'Set specific times to check email and social media',
        'Use website blockers during work hours',
        'Keep your phone in another room while working',
        "Use 'Do Not Disturb' mode liberally",
        'Batch similar tasks together',
        'Create a distraction list for later'
      ]
    },
    'sleep': {
      info: 'Quality sleep is essential for cognitive function, memory consolidation, and overall health. Blue light from screens and digital stimulation can significantly disrupt sleep patterns.',
      tips: [
        'Avoid screens 1-2 hours before bed',
        'Use blue light filters in the evening',
        'Keep devices out of the bedroom',
        'Establish a consistent sleep schedule',
        'Create a relaxing bedtime routine',
        'Use sleep tracking to monitor patterns'
      ]
    },
    'meditation': {
      info: 'Meditation and mindfulness practices can help counterbalance digital overstimulation, improve focus, reduce stress, and enhance overall mental well-being.',
      tips: [
        'Start with just 5 minutes daily',
        'Use guided meditation apps',
        'Practice mindfulness during daily activities',
        'Try different meditation styles',
        'Be consistent with your practice',
        'Join meditation groups or classes'
      ]
    },
    'habits': {
      info: 'Building positive digital habits and breaking negative patterns is key to sustainable digital wellness. Understanding habit formation can help you create lasting change.',
      tips: [
        'Identify your triggers and cues',
        'Start small with habit changes',
        'Use habit stacking',
        'Track your progress',
        'Reward yourself for positive changes',
        'Be patient and consistent'
      ]
    },
    'digital detox': {
      info: 'A digital detox involves taking intentional breaks from digital devices and technology. Planning and executing effective detox strategies can reset your relationship with technology.',
      tips: [
        'Start with short detox periods',
        'Plan activities for your detox time',
        'Inform friends and family of your detox',
        'Remove apps from your phone',
        'Create tech-free zones in your home',
        'Reflect on your experience afterward'
      ]
    },
    'social media': {
      info: 'Social media platforms are designed to be addictive, using psychological triggers to keep users engaged. Recognizing these patterns is the first step toward healthier usage.',
      tips: [
        'Set time limits for social media use',
        'Turn off notifications',
        'Curate your feed to include positive content',
        'Unfollow accounts that make you feel bad',
        'Use apps in moderation',
        'Take regular social media breaks'
      ]
    },
    'overthinking': {
      info: 'Overthinking involves repetitive, excessive thoughts that often focus on negative outcomes. Digital environments can amplify this tendency through constant information and comparison.',
      tips: [
        'Practice mindfulness and meditation',
        'Set boundaries for news and social media consumption',
        'Write down your thoughts to process them',
        'Practice gratitude daily',
        'Engage in physical activity',
        'Seek professional help if needed'
      ]
    },
    'neuroplasticity': {
      info: 'Neuroplasticity is the brain\'s ability to reorganize itself by forming new neural connections. Understanding this can help you intentionally shape your brain through positive digital habits and practices.',
      tips: [
        'Learn new skills regularly',
        'Practice mindfulness to strengthen neural pathways',
        'Read books instead of just scrolling',
        'Engage in deep, focused work',
        'Vary your activities and routines',
        'Get adequate sleep for brain repair'
      ]
    },
    'stimulation': {
      info: 'Digital stimulation from screens, games, and social media can overstimulate our brains, leading to reduced sensitivity to normal activities and increased need for constant entertainment.',
      tips: [
        'Limit screen time before bed',
        'Take regular breaks from screens',
        'Engage in offline hobbies',
        'Practice boredom - allow yourself to be unstimulated',
        'Use grayscale mode on your phone',
        'Set boundaries for entertainment consumption'
      ]
    }
  }

  const getTopicInfo = (query) => {
    const lowerQuery = query.toLowerCase()
    
    for (const [topic, data] of Object.entries(wellnessTopics)) {
      if (lowerQuery.includes(topic) || lowerQuery.includes(topic.replace(' ', ''))) {
        return { topic, ...data }
      }
    }
    
    // Check for keywords
    if (lowerQuery.includes('focus') || lowerQuery.includes('concentrat')) {
      return wellnessTopics['attention']
    }
    if (lowerQuery.includes('distract') || lowerQuery.includes('notif')) {
      return wellnessTopics['distraction']
    }
    
    return null
  }

  const generateResponse = (query) => {
    const lowerQuery = query.toLowerCase()
    
    // Greetings
    if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('hey')) {
      return {
        text: "Hello! I'm here to help you learn about digital wellness. You can ask me about topics like attention, distraction, sleep, meditation, habits, digital detox, social media, and more. What would you like to know?",
        sender: 'bot'
      }
    }

    // Help
    if (lowerQuery.includes('help') || lowerQuery.includes('what can you')) {
      return {
        text: "I can help you understand digital wellness topics! You can ask me about:\n\n• Attention and focus\n• Distractions\n• Sleep quality\n• Meditation\n• Building habits\n• Digital detox\n• Social media\n• Overthinking\n• Neuroplasticity\n• Stimulation\n\nWhat topic interests you?",
        sender: 'bot'
      }
    }

    // Topic-specific questions
    const topicInfo = getTopicInfo(query)
    if (topicInfo) {
      let response = `${topicInfo.info}\n\n💡 Tips:\n`
      topicInfo.tips.slice(0, 3).forEach((tip, index) => {
        response += `${index + 1}. ${tip}\n`
      })
      response += `\nWould you like to know more about ${topicInfo.topic || 'this topic'}?`
      return {
        text: response,
        sender: 'bot'
      }
    }

    // Default responses
    if (lowerQuery.includes('how') || lowerQuery.includes('what') || lowerQuery.includes('tell me')) {
      return {
        text: "I'd be happy to help! Could you be more specific? For example, you could ask:\n\n• 'Tell me about sleep'\n• 'How to improve attention?'\n• 'What is digital detox?'\n• 'Tell me about meditation'\n\nWhat would you like to learn about?",
        sender: 'bot'
      }
    }

    // Default fallback
    return {
      text: "I understand you're asking about digital wellness. Could you be more specific? I can help with topics like attention, distraction, sleep, meditation, habits, digital detox, social media, and more. What would you like to know?",
      sender: 'bot'
    }
  }

  const handleSend = async (e) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = {
      text: input,
      sender: 'user'
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Simulate API delay
    setTimeout(() => {
      const botResponse = generateResponse(input)
      setMessages(prev => [...prev, botResponse])
      setIsLoading(false)
    }, 800)
  }

  if (!isOpen) return null

  return (
    <div className="chatbot-overlay" onClick={onClose}>
      <div className="chatbot-container" onClick={(e) => e.stopPropagation()}>
        <div className="chatbot-header">
          <div className="chatbot-header-info">
            <span className="chatbot-icon">🤖</span>
            <div>
              <h3>Digital Wellness Assistant</h3>
              <p>Ask me anything about digital wellness</p>
            </div>
          </div>
          <button className="chatbot-close" onClick={onClose} aria-label="Close chatbot">
            ×
          </button>
        </div>

        <div className="chatbot-messages">
          {messages.map((message, index) => (
            <div key={index} className={`chatbot-message ${message.sender}`}>
              <div className="message-content">
                {message.text.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < message.text.split('\n').length - 1 && <br />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="chatbot-message bot">
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="chatbot-input-form" onSubmit={handleSend}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about digital wellness..."
            className="chatbot-input"
            disabled={isLoading}
          />
          <button type="submit" className="chatbot-send" disabled={isLoading || !input.trim()}>
            <span>Send</span>
            <span className="send-icon">→</span>
          </button>
        </form>

        <div className="chatbot-suggestions">
          <p>Try asking:</p>
          <div className="suggestions-list">
            <button onClick={() => setInput("Tell me about sleep")} className="suggestion-chip">
              Sleep tips
            </button>
            <button onClick={() => setInput("How to improve attention?")} className="suggestion-chip">
              Improve focus
            </button>
            <button onClick={() => setInput("What is digital detox?")} className="suggestion-chip">
              Digital detox
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chatbot

