const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

const idMatches = [...html.matchAll(/id=["']([^"']+)["']/g)].map(m => m[1]);
console.log('Total IDs found in index.html:', idMatches.length);
console.log('Unique IDs:', [...new Set(idMatches)]);

// Check getElementById in JS
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (scriptMatch) {
  const js = scriptMatch[1];
  const domGets = [...js.matchAll(/document\.getElementById\(['"]([^'"]+)['"]\)/g)].map(m => m[1]);
  const uniqueGets = [...new Set(domGets)];
  console.log('\nTotal getElementById calls:', domGets.length, 'Unique:', uniqueGets.length);
  
  const idSet = new Set(idMatches);
  const brokenGets = uniqueGets.filter(id => !idSet.has(id));
  console.log('Broken getElementById (ID not found in DOM):', brokenGets);
  if (brokenGets.length === 0) {
    console.log('SUCCESS: Every single document.getElementById in JavaScript matches an existing DOM element in index.html!');
  }
}
