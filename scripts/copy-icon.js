const fs = require('fs');
const path = require('path');

const rootIcon = path.join(__dirname, '..', 'icon.jpeg');
const publicDir = path.join(__dirname, '..', 'public');
const destIcon = path.join(publicDir, 'icon.jpeg');

if (!fs.existsSync(rootIcon)) {
  console.error('icon.jpeg not found in repo root.');
  process.exit(1);
}

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

fs.copyFileSync(rootIcon, destIcon);
console.log('Copied icon.jpeg to public/icon.jpeg');
