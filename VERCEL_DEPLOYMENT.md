# Vercel Deployment Guide

This repository is configured to automatically deploy to Vercel using GitHub Actions.

## Setup Instructions

To enable automatic deployments, you need to set up these GitHub repository secrets:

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

3. **Add Project and Organization IDs** (Recommended):
   - You'll also need to add `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` as secrets
   - These can be found in your `.vercel/project.json` file after running `vercel link` locally
   - Or check your Vercel project dashboard URL which contains these IDs
   - Add both as repository secrets similar to the token

4. **Push to Main Branch**:
   - Any push to the `main` branch will now trigger an automatic deployment
   - The GitHub Action will build and deploy your site to Vercel

## Manual Deployment

You can also manually trigger a deployment by going to the "Actions" tab in your GitHub repository and selecting "Deploy to Vercel" workflow, then clicking "Run workflow".

## Troubleshooting Common Errors

### "No existing credentials found" Error
If you see: `Error: No existing credentials found. Please run vercel login or pass "--token"`:
- Check that the `VERCEL_TOKEN` secret is properly set in your GitHub repository
- Verify the token hasn't expired in your Vercel account settings
- Make sure the token has the necessary permissions for your project

### Project Linking Issues
If you see errors related to project configuration:
- Add both `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` secrets to your GitHub repository
- Run `vercel link` locally to create a `.vercel/project.json` file and extract these IDs
- The IDs look like: `orgId: "team_XXXXXXXX"` and `projectId: "prj_XXXXXXXX"`

### Getting Organization and Project IDs Locally
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Link your project (in the project directory)
vercel link
```
After running these commands, check `.vercel/project.json` for the IDs.

## Deployment Status

Your site is currently deployed at: [https://samarpana.vercel.app/](https://samarpana.vercel.app/)
