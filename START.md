# Quick Start Commands

## First Time Setup (Install Dependencies)

### Option 1: Install All at Once (Recommended)
```bash
npm run install:all
```

### Option 2: Install Separately
```bash
cd backend
npm install
cd ../frontend
npm install
cd ..
npm install
```

## Running the Application

### Option 1: Run Both Servers Together (Recommended)
```bash
npm run dev
```

This single command starts both:
- Backend on: http://localhost:5000
- Frontend on: http://localhost:3000

### Option 2: Run Servers Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Access the Application

Open your browser and visit: **http://localhost:3000**

## Stop Servers

Press `Ctrl + C` in each terminal window to stop the servers.

