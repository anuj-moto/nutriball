#!/bin/bash
# NutriBalls Development Server
# Starts all 3 services concurrently

echo "🚀 Starting NutriBalls development servers..."

# Check if Python dependencies are installed
if ! python3 -c "import fastapi" 2>/dev/null; then
  echo "Installing Python dependencies..."
  cd python-service && pip3 install -r requirements.txt && cd ..
fi

# Start all services
npx concurrently \
  --names "CLIENT,SERVER,PYTHON" \
  --prefix-colors "cyan,green,yellow" \
  "cd client && npm run dev" \
  "cd server && node src/index.js" \
  "cd python-service && python3 -m uvicorn main:app --reload --port 8000"
