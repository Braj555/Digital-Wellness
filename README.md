# Digital Wellness Hub

A comprehensive web application focused on different aspects of Digital Wellness including Attention, Distraction, Stimulation, Neuroplasticity, Switching Penalty, Brains Downtime, Social Media Addiction, Overthinking, Sleep, Meditation, Habits, and Digital Detox.

## 🛠️ Tech Stack

- **Frontend**: React 18 with Vite
- **Backend**: Node.js with Express
- **Styling**: CSS3 with modern design patterns

## 📁 Project Structure

```
DW/
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components for each wellness topic
│   │   ├── App.jsx        # Main app component with routing
│   │   └── main.jsx       # Entry point
│   ├── package.json
│   └── vite.config.js
├── backend/           # Node.js backend API
│   ├── server.js      # Express server and API routes
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Frontend Dependencies**

```bash
cd frontend
npm install
```

2. **Install Backend Dependencies**

```bash
cd ../backend
npm install
```

### Running the Application

**Quick Start (Recommended):**

Run both servers simultaneously from the root directory:

```bash
npm run dev
```

This will start:
- Backend on `http://localhost:5000`
- Frontend on `http://localhost:3000`

**Alternative - Run Servers Separately:**

1. **Start the Backend Server**

```bash
cd backend
npm start
```

2. **Start the Frontend Development Server**

```bash
cd frontend
npm run dev
```

## 📚 Features

### Wellness Topics Covered

- 🎯 **Attention** - Improve focus and maintain deep attention
- 🔔 **Distraction** - Minimize distractions and boost productivity
- ⚡ **Stimulation** - Balance digital stimulation
- 🧠 **Neuroplasticity** - Shape your brain through positive habits
- 🔄 **Switching Penalty** - Understand the cost of task switching
- 🌙 **Brains Downtime** - Importance of rest and idle time
- 📱 **Social Media Addiction** - Recognize and overcome addiction
- 🌀 **Overthinking** - Break free from excessive thoughts
- 😴 **Sleep** - Improve sleep quality and digital hygiene
- 🧘 **Meditation** - Practice mindfulness and meditation
- ✨ **Habits** - Build positive digital habits
- 🌿 **Digital Detox** - Plan effective detox strategies

## 🎨 Features

- Modern, responsive UI design
- Beautiful gradient color schemes
- Mobile-friendly navigation
- RESTful API backend
- Topic-specific content and tips
- Resource recommendations

## 🔌 API Endpoints

- `GET /api/wellness` - Get all wellness topics
- `GET /api/wellness/:topic` - Get specific topic data
- `GET /api/health` - Health check endpoint

## 📝 Available Topics

- `attention`
- `distraction`
- `stimulation`
- `neuroplasticity`
- `switching-penalty`
- `brains-downtime`
- `social-media-addiction`
- `overthinking`
- `sleep`
- `meditation`
- `habits`
- `digital-detox`

## 🎯 Development

### Frontend Development

The frontend uses Vite for fast development and hot module replacement. The app is configured to proxy API requests to the backend.

### Backend Development

The backend uses Express.js with CORS enabled for cross-origin requests. The server includes comprehensive wellness data for all topics.

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to contribute by adding more content, improving the UI, or adding new features!

