#!/usr/bin/env node

// Script to get Vercel project ID using API
// Usage: node get-vercel-project-id.js YOUR_VERCEL_TOKEN PROJECT_NAME

const https = require('https');

// Get token and project name from command line arguments
const token = process.argv[2];
const projectName = process.argv[3];

if (!token || !projectName) {
  console.error('Please provide your Vercel token and project name as arguments');
  console.error('Usage: node get-vercel-project-id.js YOUR_VERCEL_TOKEN PROJECT_NAME');
  process.exit(1);
}

const options = {
  hostname: 'api.vercel.com',
  path: '/v9/projects',
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`
  }
};

const req = https.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      
      console.log('\nSearching for Vercel Project ID:');
      console.log('===============================');
      
      if (response.projects && response.projects.length > 0) {
        const project = response.projects.find(p => 
          p.name.toLowerCase() === projectName.toLowerCase());
        
        if (project) {
          console.log(`Project Name: ${project.name}`);
          console.log(`Project ID: ${project.id}`);
          console.log(`\nUse this as your VERCEL_PROJECT_ID: ${project.id}`);
        } else {
          console.log(`Project "${projectName}" not found.`);
          console.log('\nAvailable projects:');
          response.projects.forEach(p => {
            console.log(`- ${p.name} (ID: ${p.id})`);
          });
        }
      } else {
        console.log('No projects found for your account.');
      }
    } catch (e) {
      console.error('Error parsing response:', e);
      console.log('Raw response:', data);
    }
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
});

req.end();