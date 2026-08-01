const fs = require('fs');
const path = require('path');
const https = require('https');

const jokerImages = {
  Blueprint: "https://balatro.wiki.gg/wiki/Special:FilePath/Blueprint.png",
  Brainstorm: "https://balatro.wiki.gg/wiki/Special:FilePath/Brainstorm.png",
  Baron: "https://balatro.wiki.gg/wiki/Special:FilePath/Baron.png",
  Mime: "https://balatro.wiki.gg/wiki/Special:FilePath/Mime.png",
  Bloodstone: "https://balatro.wiki.gg/wiki/Special:FilePath/Bloodstone.png",
  Stuntman: "https://balatro.wiki.gg/wiki/Special:FilePath/Stuntman.png",
  BurntJoker: "https://balatro.wiki.gg/wiki/Special:FilePath/Burnt_Joker.png",
  Bull: "https://balatro.wiki.gg/wiki/Special:FilePath/Bull.png",
  Castle: "https://balatro.wiki.gg/wiki/Special:FilePath/Castle.png",
  RideTheBus: "https://balatro.wiki.gg/wiki/Special:FilePath/Ride_the_Bus.png",
  GreenJoker: "https://balatro.wiki.gg/wiki/Special:FilePath/Green_Joker.png",
  Vagabond: "https://balatro.wiki.gg/wiki/Special:FilePath/Vagabond.png",
  Supernova: "https://balatro.wiki.gg/wiki/Special:FilePath/Supernova.png",
  SpaceJoker: "https://balatro.wiki.gg/wiki/Special:FilePath/Space_Joker.png",
  Photograph: "https://balatro.wiki.gg/wiki/Special:FilePath/Photograph.png",
  HangingChad: "https://balatro.wiki.gg/wiki/Special:FilePath/Hanging_Chad.png"
};

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
      }
    };
    
    // We need to handle redirects because Special:FilePath redirects
    const request = https.get(url, options, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        https.get(response.headers.location, options, (res) => {
          res.pipe(file);
          file.on('finish', () => {
            file.close(resolve);
          });
        }).on('error', (err) => {
          fs.unlink(dest, () => reject(err));
        });
      } else if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close(resolve);
        });
      } else {
        reject(new Error(`Status code: ${response.statusCode}`));
      }
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
};

async function main() {
  for (const [name, url] of Object.entries(jokerImages)) {
    const dest = path.join(__dirname, 'public', 'images', `${name}.png`);
    console.log(`Downloading ${name}...`);
    try {
      await download(url, dest);
      console.log(`Downloaded ${name}`);
    } catch (err) {
      console.error(`Failed to download ${name}:`, err.message);
    }
  }
}

main();
