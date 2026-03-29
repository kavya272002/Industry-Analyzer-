const https = require('https');
const fs = require('fs');

https.get('https://kavya272002.github.io/Brand_Analyzer/index.html', (res) => {
  let html = '';
  res.on('data', (d) => { html += d; });
  res.on('end', () => {
    const js = fs.readFileSync('app.js', 'utf8');

    const idRegex = /id=["']([a-zA-Z0-9_-]+)["']/g;
    const idsInHtml = new Set();
    let match;
    while ((match = idRegex.exec(html)) !== null) {
      idsInHtml.add(match[1]);
    }

    const getElemRegex = /getElementById\(['"]([a-zA-Z0-9_-]+)['"]\)/g;
    const missingIds = [];
    while ((match = getElemRegex.exec(js)) !== null) {
      if (!idsInHtml.has(match[1]) && !missingIds.includes(match[1])) {
        missingIds.push(match[1]);
      }
    }
    console.log('Missing IDs in LIVE site:', missingIds);
  });
});
