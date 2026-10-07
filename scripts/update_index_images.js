const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let content = fs.readFileSync(indexPath, 'utf8');

// Replace all pub-sample imageUrl lines in SIGNS_DATA
const regex = /"imageUrl":\s*"https:\/\/pub-sample\.r2\.dev\/signs\/[^"]+"/g;

let count = 0;
const updated = content.replace(regex, (match, offset) => {
  const before = content.substring(Math.max(0, offset - 400), offset);
  const idMatches = [...before.matchAll(/"id":\s*"([^"]+)"/g)];
  if (idMatches.length > 0) {
    const signId = idMatches[idMatches.length - 1][1];
    count++;
    return `"imageUrl": "images/${signId}.jpg"`;
  }
  return match;
});

fs.writeFileSync(indexPath, updated, 'utf8');
console.log(`Updated ${count} image URLs in index.html`);
