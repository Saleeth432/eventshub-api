const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data', 'events.json');

fs.readFile(filePath, 'utf-8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err.message);
  } else {
    console.log('File content:', data);
  }
});
