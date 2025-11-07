import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

// Wellness data for different topics
const wellnessData = {
  attention: {
    content: "Attention is the ability to focus on specific information while filtering out distractions. In our digital age, maintaining sustained attention has become increasingly challenging due to constant notifications and information overload.",
    tips: [
      "Practice single-tasking instead of multi-tasking",
      "Use the Pomodoro Technique for focused work sessions",
      "Turn off non-essential notifications",
      "Create a dedicated workspace free from distractions",
      "Practice mindfulness meditation to improve focus",
      "Take regular breaks to maintain attention span"
    ],
    resources: [
      "Deep Work by Cal Newport",
      "The Attention Revolution by B. Alan Wallace",
      "Focus apps like Forest or Freedom"
    ]
  },
  distraction: {
    content: "Digital distractions are everywhere - notifications, social media, emails. Understanding how distractions work and implementing strategies to minimize them is crucial for productivity and mental well-being.",
    tips: [
      "Set specific times to check email and social media",
      "Use website blockers during work hours",
      "Keep your phone in another room while working",
      "Use 'Do Not Disturb' mode liberally",
      "Batch similar tasks together",
      "Create a distraction list for later"
    ],
    resources: [
      "Indistractable by Nir Eyal",
      "Digital Minimalism by Cal Newport",
      "Focus apps and browser extensions"
    ]
  },
  stimulation: {
    content: "Digital stimulation from screens, games, and social media can overstimulate our brains, leading to reduced sensitivity to normal activities and increased need for constant entertainment.",
    tips: [
      "Limit screen time before bed",
      "Take regular breaks from screens",
      "Engage in offline hobbies",
      "Practice boredom - allow yourself to be unstimulated",
      "Use grayscale mode on your phone",
      "Set boundaries for entertainment consumption"
    ],
    resources: [
      "Stolen Focus by Johann Hari",
      "The Shallows by Nicholas Carr",
      "Screen time tracking apps"
    ]
  },
  neuroplasticity: {
    content: "Neuroplasticity is the brain's ability to reorganize itself by forming new neural connections. Understanding this can help you intentionally shape your brain through positive digital habits and practices.",
    tips: [
      "Learn new skills regularly",
      "Practice mindfulness to strengthen neural pathways",
      "Read books instead of just scrolling",
      "Engage in deep, focused work",
      "Vary your activities and routines",
      "Get adequate sleep for brain repair"
    ],
    resources: [
      "The Brain That Changes Itself by Norman Doidge",
      "Spark by John Ratey",
      "Brain training apps"
    ]
  },
  "switching-penalty": {
    content: "Task switching comes with a cognitive cost. Every time you switch between tasks, your brain needs time to reorient, leading to decreased productivity and increased mental fatigue.",
    tips: [
      "Batch similar tasks together",
      "Use time blocking for different activities",
      "Complete one task before starting another",
      "Minimize interruptions during focused work",
      "Plan your day in advance",
      "Use task management systems effectively"
    ],
    resources: [
      "Flow by Mihaly Csikszentmihalyi",
      "The One Thing by Gary Keller",
      "Task management tools like Todoist or Asana"
    ]
  },
  "brains-downtime": {
    content: "The brain needs downtime to process information, form memories, and generate creative insights. Constant digital engagement prevents this essential rest period.",
    tips: [
      "Schedule regular breaks throughout the day",
      "Go for walks without your phone",
      "Practice daydreaming and mind-wandering",
      "Get adequate sleep for brain consolidation",
      "Take tech-free weekends",
      "Engage in activities that don't require screens"
    ],
    resources: [
      "Rest by Alex Soojung-Kim Pang",
      "The Importance of Being Idle by Tom Hodgkinson",
      "Meditation and relaxation apps"
    ]
  },
  "social-media-addiction": {
    content: "Social media platforms are designed to be addictive, using psychological triggers to keep users engaged. Recognizing these patterns is the first step toward healthier usage.",
    tips: [
      "Set time limits for social media use",
      "Turn off notifications",
      "Curate your feed to include positive content",
      "Unfollow accounts that make you feel bad",
      "Use apps in moderation",
      "Take regular social media breaks"
    ],
    resources: [
      "Irresistible by Adam Alter",
      "The Social Dilemma documentary",
      "Social media tracking and limiting apps"
    ]
  },
  overthinking: {
    content: "Overthinking involves repetitive, excessive thoughts that often focus on negative outcomes. Digital environments can amplify this tendency through constant information and comparison.",
    tips: [
      "Practice mindfulness and meditation",
      "Set boundaries for news and social media consumption",
      "Write down your thoughts to process them",
      "Practice gratitude daily",
      "Engage in physical activity",
      "Seek professional help if needed"
    ],
    resources: [
      "The Power of Now by Eckhart Tolle",
      "How to Stop Worrying and Start Living by Dale Carnegie",
      "Meditation and mindfulness apps"
    ]
  },
  sleep: {
    content: "Quality sleep is essential for cognitive function, memory consolidation, and overall health. Blue light from screens and digital stimulation can significantly disrupt sleep patterns.",
    tips: [
      "Avoid screens 1-2 hours before bed",
      "Use blue light filters in the evening",
      "Keep devices out of the bedroom",
      "Establish a consistent sleep schedule",
      "Create a relaxing bedtime routine",
      "Use sleep tracking to monitor patterns"
    ],
    resources: [
      "Why We Sleep by Matthew Walker",
      "The Sleep Solution by W. Chris Winter",
      "Sleep tracking apps and devices"
    ]
  },
  meditation: {
    content: "Meditation and mindfulness practices can help counterbalance digital overstimulation, improve focus, reduce stress, and enhance overall mental well-being.",
    tips: [
      "Start with just 5 minutes daily",
      "Use guided meditation apps",
      "Practice mindfulness during daily activities",
      "Try different meditation styles",
      "Be consistent with your practice",
      "Join meditation groups or classes"
    ],
    resources: [
      "The Mind Illuminated by John Yates",
      "Wherever You Go, There You Are by Jon Kabat-Zinn",
      "Meditation apps like Headspace or Calm"
    ]
  },
  habits: {
    content: "Building positive digital habits and breaking negative patterns is key to sustainable digital wellness. Understanding habit formation can help you create lasting change.",
    tips: [
      "Identify your triggers and cues",
      "Start small with habit changes",
      "Use habit stacking",
      "Track your progress",
      "Reward yourself for positive changes",
      "Be patient and consistent"
    ],
    resources: [
      "Atomic Habits by James Clear",
      "The Power of Habit by Charles Duhigg",
      "Habit tracking apps"
    ]
  },
  "digital-detox": {
    content: "A digital detox involves taking intentional breaks from digital devices and technology. Planning and executing effective detox strategies can reset your relationship with technology.",
    tips: [
      "Start with short detox periods",
      "Plan activities for your detox time",
      "Inform friends and family of your detox",
      "Remove apps from your phone",
      "Create tech-free zones in your home",
      "Reflect on your experience afterward"
    ],
    resources: [
      "Digital Minimalism by Cal Newport",
      "How to Break Up With Your Phone by Catherine Price",
      "Digital detox planning guides"
    ]
  }
}

// API Routes
app.get('/api/wellness/:topic', (req, res) => {
  const { topic } = req.params
  const data = wellnessData[topic]
  
  if (data) {
    res.json(data)
  } else {
    res.status(404).json({ error: 'Topic not found' })
  }
})

app.get('/api/wellness', (req, res) => {
  res.json({
    topics: Object.keys(wellnessData),
    message: 'Digital Wellness API'
  })
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Digital Wellness API is running' })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  console.log(`📚 API available at http://localhost:${PORT}/api/wellness`)
})

