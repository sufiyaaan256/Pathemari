const https = require('https');
const http = require('http');

const urls = [
  'https://kmccbahrain.com',
  'https://www.bksbahrain.com',
  'https://sncsbahrain.com',
  'https://www.iassharjah.com',
  'https://samajam.ae',
  'https://mykmcc.org',
  'https://navodayaep.com',
  'https://kmccqatar.com',
  'https://sanskritiqatar.com',
  'https://iccqatar.com',
  'https://kuwaitkmcc.com',
  'https://www.kalakuwait.com',
  'http://kigkuwait.com',
  'https://www.iscoman.com',
  'https://iscsalalah.com',
  'http://www.iscsohar.com'
];

async function checkUrl(url) {
  return new Promise((resolve) => {
    const lib = url.startsWith('https') ? https : http;
    const req = lib.get(url, { timeout: 5000 }, (res) => {
      resolve({ url, status: res.statusCode });
    }).on('error', (err) => {
      resolve({ url, status: `Error: ${err.message}` });
    }).on('timeout', () => {
      req.destroy();
      resolve({ url, status: 'Error: Timeout' });
    });
  });
}

async function run() {
  console.log('Checking URLs...');
  const results = await Promise.all(urls.map(checkUrl));
  results.forEach(r => console.log(`${r.url}: ${r.status}`));
}

run();
