/**
 * Docker health check script for Strapi
 * 
 * This script verifies that Strapi is running and responding to requests.
 * Used by Docker HEALTHCHECK instruction.
 */

const http = require('http');

const options = {
  hostname: 'localhost',
  port: process.env.PORT || 1337,
  path: '/_health',
  method: 'GET',
  timeout: 2000,
};

const req = http.request(options, (res) => {
  if (res.statusCode === 200) {
    console.log('Health check: OK');
    process.exit(0);
  } else {
    console.log(`Health check: Failed with status ${res.statusCode}`);
    process.exit(1);
  }
});

req.on('error', (err) => {
  console.log(`Health check: Error - ${err.message}`);
  process.exit(1);
});

req.on('timeout', () => {
  console.log('Health check: Timeout');
  req.destroy();
  process.exit(1);
});

req.end();