#!/bin/bash

# Helper script to extract and display Vercel project information

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "Vercel CLI not found. Installing..."
    npm install -g vercel
fi

# Check if already logged in, otherwise prompt login
echo "Checking Vercel authentication..."
if ! vercel whoami &> /dev/null; then
    echo "Please login to Vercel:"
    vercel login
fi

# Link the project if not already linked
if [ ! -d ".vercel" ]; then
    echo "Linking project to Vercel..."
    vercel link
fi

# Extract and display the IDs
if [ -f ".vercel/project.json" ]; then
    ORG_ID=$(grep -o '"orgId": "[^"]*' .vercel/project.json | cut -d'"' -f4)
    PROJECT_ID=$(grep -o '"projectId": "[^"]*' .vercel/project.json | cut -d'"' -f4)
    
    echo "============================================"
    echo "Vercel Configuration Information"
    echo "============================================"
    echo "VERCEL_ORG_ID: $ORG_ID"
    echo "VERCEL_PROJECT_ID: $PROJECT_ID"
    echo ""
    echo "Add these as secrets in your GitHub repository:"
    echo "1. Go to Settings > Secrets and variables > Actions"
    echo "2. Add a new repository secret for each"
    echo "============================================"
else
    echo "Error: Project not linked to Vercel. Run 'vercel link' first."
    exit 1
fi