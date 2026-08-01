const https = require('https');

https.get('https://api.github.com/repos/Azyzraissi/Balatro-Compendium/git/trees/main?recursive=1', { headers: { 'User-Agent': 'NodeJS' } }, (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    const tree = JSON.parse(data).tree;
    const assets = tree.filter(t => t.path.includes('assets/planets/') || t.path.includes('assets/tarots/')).map(t => t.path);
    console.log(assets.slice(0, 30));
  });
});
