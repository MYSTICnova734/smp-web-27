#!/usr/bin/env node

// Script to get Vercel team/org ID using API
// Usage: node get-vercel-org-id.js YOUR_VERCEL_TOKEN

const https = require('https');

// Get token from command line argument
const token = process.argv[2];

if (!token) {
  console.error('Please provide your Vercel token as an argument');
  console.error('Usage: node get-vercel-org-id.js YOUR_VERCEL_TOKEN');
  process.exit(1);
}

const options = {
  hostname: 'api.vercel.com',
  path: '/v2/teams',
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
      
      console.log('\nYour Vercel Organizations/Teams:');
      console.log('===============================');
      
      if (response.teams && response.teams.length > 0) {
        response.teams.forEach(team => {
          console.log(`Team Name: ${team.name}`);
          console.log(`Organization ID: ${team.id}`);
          console.log('---------------');
        });
      } else {
        console.log('No teams found. You likely have a personal account.');
        console.log('Try getting your personal account ID using:');
        console.log('\nnode get-vercel-user-id.js YOUR_VERCEL_TOKEN\n');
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