#!/bin/bash

# AI Portfolio Generator - Quick Start Script
# This script helps you start both backend and frontend servers

echo "🚀 Starting AI Portfolio Generator..."
echo ""

# Check if MongoDB is running
echo "Checking MongoDB..."
if pgrep -x "mongod" > /dev/null
then
    echo "✅ MongoDB is running"
else
    echo "⚠️  MongoDB is not running. Please start MongoDB first:"
    echo "   sudo systemctl start mongodb"
    echo "   OR"
    echo "   mongod --dbpath ~/data/db"
    exit 1
fi

echo ""
echo "📦 Starting Backend Server..."
cd backend
node server.js &
BACKEND_PID=$!
echo "✅ Backend started with PID: $BACKEND_PID"

echo ""
echo "🎨 Starting Frontend Server..."
cd ../frontend
BROWSER=none npm start &
FRONTEND_PID=$!
echo "✅ Frontend started with PID: $FRONTEND_PID"

echo ""
echo "================================================"
echo "🎉 AI Portfolio Generator is now running!"
echo "================================================"
echo ""
echo "📍 Access Points:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
echo ""
echo "📖 Documentation:"
echo "   README.md - Full documentation"
echo "   FEATURES.md - Complete features guide"
echo ""
echo "⌨️  To stop servers:"
echo "   Press Ctrl+C or run: kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo "================================================"

# Keep script running
wait
