#!/bin/bash

echo "🚀 AutoCare Ranchi - Quick Deploy Script"
echo "========================================"

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "Installing Railway CLI..."
    npm install -g @railway/cli
fi

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "Installing Vercel CLI..."
    npm install -g vercel
fi

echo ""
echo "1. Deploying Backend to Railway..."
echo "=================================="
cd backend

# Login to Railway (if not already logged in)
railway login

# Deploy backend
railway up

echo ""
echo "✅ Backend deployed! Please:"
echo "1. Go to Railway dashboard"
echo "2. Set environment variables (MONGODB_URI, PORT)"
echo "3. Copy your Railway app URL"
echo ""

read -p "Enter your Railway backend URL (e.g., https://your-app.railway.app): " BACKEND_URL

# Update frontend API URL
cd ../frontend/src/services
sed -i.bak "s|const API_BASE_URL = '.*'|const API_BASE_URL = '${BACKEND_URL}/api'|" api.ts
echo "✅ Updated frontend API URL to: ${BACKEND_URL}/api"

echo ""
echo "2. Deploying Frontend to Vercel..."
echo "=================================="
cd ../../

# Deploy frontend
vercel

echo ""
echo "🎉 Deployment Complete!"
echo "======================="
echo "Backend: ${BACKEND_URL}"
echo "Frontend: Check Vercel output above"
echo ""
echo "Next steps:"
echo "1. Test your deployed website"
echo "2. Set up custom domain (optional)"
echo "3. Configure environment variables if needed"