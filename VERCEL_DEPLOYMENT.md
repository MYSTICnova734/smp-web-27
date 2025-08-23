# Vercel Deployment Guide

This repository is configured to automatically deploy to Vercel using GitHub Actions.

## Setup Instructions

To enable automatic deployments, you need to set up a Vercel Token in your GitHub repository secrets:

1. **Generate a Vercel Token**:
   - Go to your [Vercel account settings](https://vercel.com/account/tokens)
   - Create a new token with a descriptive name like "GitHub Actions Deployment"
   - Copy the token value

2. **Add the Token to GitHub Secrets**:
   - Go to your GitHub repository's Settings tab
   - Click on "Secrets and variables" → "Actions"
   - Click "New repository secret"
   - Name: `VERCEL_TOKEN`
   - Value: Paste the Vercel token you copied
   - Click "Add secret"

3. **Push to Main Branch**:
   - Any push to the `main` branch will now trigger an automatic deployment
   - The GitHub Action will build and deploy your site to Vercel

## Manual Deployment

You can also manually trigger a deployment by going to the "Actions" tab in your GitHub repository and selecting "Deploy to Vercel" workflow, then clicking "Run workflow".

## Deployment Status

Your site is currently deployed at: [https://samarpana.vercel.app/](https://samarpana.vercel.app/)
