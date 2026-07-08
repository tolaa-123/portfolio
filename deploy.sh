#!/bin/bash

# Portfolio Deployment Script
echo "🚀 Deploying Portfolio to GitHub..."

# Initialize git if not already
if [ ! -d ".git" ]; then
  echo "Initializing git repository..."
  git init
fi

# Add remote if not exists
git remote remove origin 2>/dev/null
git remote add origin https://github.com/tolaa-123/portfolio.git

# Add all files
echo "Adding files..."
git add .

# Commit
echo "Committing changes..."
git commit -m "Portfolio 100% ready for deployment - All features functional"

# Push to GitHub
echo "Pushing to GitHub..."
git branch -M main
git push -u origin main --force

echo "✅ Deployment complete!"
echo "🌐 Now go to Vercel and deploy: https://vercel.com"
