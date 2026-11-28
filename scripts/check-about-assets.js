const fs = require('fs');
const path = require('path');

const html = fs.readFileSync('dest/about.html', 'utf-8');
const regex = /(?:src|href)="([^"#?]+)"/g;
let match;
const missing = [];
const found = new Set();

while ((match = regex.exec(html)) !== null) {
  const val = match[1];
  if (val.startsWith('http') || val.startsWith('mailto:') || val.startsWith('tel:') || val === '') continue;
  if (found.has(val)) continue;
  found.add(val);

  const localPath = path.join('dest', val.replace(/\//g, path.sep));
  if (!fs.existsSync(localPath)) {
    missing.push(val);
  }
}

console.log('Checked unique asset links in about.html:', found.size);
console.log('Missing assets count:', missing.length);
if (missing.length > 0) {
  console.log('Missing files:', missing);
}

