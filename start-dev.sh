#!/bin/bash

echo "Starting Digital Wellness Application..."
echo ""
echo "Starting Backend and Frontend servers..."
echo ""

# Start backend in background
cd backend
npm start &
BACKEND_PID=$!

# Start frontend in background
cd ../frontend
npm run dev &
FRONTEND_PID=$!

cd ..

echo ""
echo "============================================"
echo "Both servers are starting!"
echo ""
echo "Backend:  http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "============================================"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID

