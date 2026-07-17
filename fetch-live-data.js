// Fetch actual data from live website
const http = require('http');

async function fetchData(endpoint) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:30