#!/bin/bash
# Build script for Render deployment
set -e

echo "==> Building React frontend..."
npm install --include=dev
npm run build

echo "==> Installing Python dependencies..."
pip install --no-cache-dir torch --index-url https://download.pytorch.org/whl/cpu
pip install --no-cache-dir -r requirements.txt

echo "==> Build complete!"
