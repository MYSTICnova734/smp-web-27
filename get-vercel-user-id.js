#!/usr/bin/env node

// Script to get Vercel user ID for personal accounts
// Usage: node get-vercel-user-id.js YOUR_VERCEL_TOKEN

const https = require('https');

// Get token from command line argument
const token = process.argv[2];

if (!token) {
  console.error('Please provide your Vercel token as an argument');
  console.error('Usage: node get-vercel-user-id.js YOUR_VERCEL_TOKEN');
  process.exit(1);
}

const options = {
  hostname: 'api.vercel.com',
  path: '/v2/user',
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
      
      console.log('\nYour Vercel Personal Account Information:');
      console.log('======================================');
      
      if (response.user && response.user.id) {
        console.log(`Username: ${response.user.username}`);
        console.log(`User ID: ${response.user.id}`);
        console.log(`Email: ${response.user.email}`);
        console.log('\n*** FOR PERSONAL PROJECTS ***');
        console.log(`Use this as your VERCEL_ORG_ID: ${response.user.id}`);
      } else {
        console.log('Could not retrieve user information.');
        console.log('Raw response:', data);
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