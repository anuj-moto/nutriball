#!/bin/bash
# NutriBalls Production Build
set -e

echo "Building NutriBalls for production..."

# Build React client
echo "1/3 Building React client..."
cd client && npm run build && cd ..

# Install Python dependencies
echo "2/3 Installing Python dependencies..."
cd python-service && pip3 install -r requirements.txt && cd ..

# Install Node server production dependencies
echo "3/3 Installing server dependencies..."
cd server && npm ci --production && cd ..

echo ""
echo "Build complete! To start in production:"
echo "  cd server && NODE_ENV=production node src/index.js"
echo "  cd python-service && uvicorn main:app --host 0.0.0.0 --port 8000"
