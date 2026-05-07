const https = require('https');

const urls = [
  'https://eu1.fastcast4u.com/proxy/clubfmuae?mp=/stream',
  'https://arn.streamguys1.com/hit967',
  'https://n0a.radiojar.com/v48u8ytnqzquv',
  'https://radiosuno.out.airtime.pro/radiosuno_a'
];

urls.forEach(url => {
  https.get(url, (res) => {
    console.log(`${url} -> ${res.statusCode} ${res.headers['content-type']}`);
  }).on('error', (e) => {
    console.error(`${url} -> Error: ${e.message}`);
  });
});
