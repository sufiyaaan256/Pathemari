const https = require('https');
https.get('https://de1.api.radio-browser.info/json/stations/search?language=malayalam&hidebroken=true&order=clickcount&reverse=true&limit=15', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const stations = JSON.parse(data);
    stations.forEach(s => console.log(`${s.name} - ${s.url_resolved}`));
  });
}).on('error', console.error);
