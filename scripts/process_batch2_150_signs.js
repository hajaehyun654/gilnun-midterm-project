const fs = require('fs');
const path = require('path');
const { NEW_50_SIGNS_BATCH2 } = require('./new_50_signs_batch2_data');

const rootDir = path.join(__dirname, '..');
const imgDir = path.join(rootDir, 'images');
const audioDir = path.join(rootDir, 'audio');
const samplePath = path.join(rootDir, '데이터', 'sample_signs.json');
const indexHtmlPath = path.join(rootDir, 'index.html');

if (!fs.existsSync(imgDir)) fs.mkdirSync(imgDir, { recursive: true });
if (!fs.existsSync(audioDir)) fs.mkdirSync(audioDir, { recursive: true });

// Load Typecast API Key
let API_KEY = process.env.TYPECAST_API_KEY;
const keyFilePath = path.join(rootDir, '각종 api 및 아이디비번', '타입캐스트 api.txt');
if (!API_KEY && fs.existsSync(keyFilePath)) {
  API_KEY = fs.readFileSync(keyFilePath, 'utf8').trim();
}
const VOICE_ID = 'tc_68257f68bc6e3c161ab5078d'; // 필재
const MODEL = 'ssfm-v30';
const USER_AGENT = 'typecast-direct/1 fetch typecast-integration/1 (source=api-page; generated_by=antigravity)';

async function searchBing(query) {
  try {
    const url = 'https://www.bing.com/images/search?q=' + encodeURIComponent(query) + '&first=1';
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7'
      },
      signal: AbortSignal.timeout(8000)
    });
    const html = await res.text();
    const murlMatches = [...html.matchAll(/murl&quot;:&quot;(https?:[^&]+)&quot;/g)];
    return murlMatches.map(m => m[1]);
  } catch (err) {
    return [];
  }
}

async function tryDownloadImage(url, dest) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
        'Referer': 'https://search.naver.com/'
      },
      signal: AbortSignal.timeout(8000)
    });
    if (!res.ok) return 0;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 15000) return 0;
    fs.writeFileSync(dest, buf);
    return buf.length;
  } catch (e) {
    return 0;
  }
}

async function downloadAllImages() {
  console.log('=== [STEP 1] Downloading 50 New Sign Images ===');
  let okCount = 0;
  for (let i = 0; i < NEW_50_SIGNS_BATCH2.length; i++) {
    const s = NEW_50_SIGNS_BATCH2[i];
    const dest = path.join(imgDir, `${s.id}.jpg`);
    if (fs.existsSync(dest) && fs.statSync(dest).size >= 15000) {
      okCount++;
      continue;
    }
    const cleanName = s.nameKorean.split('(')[0].replace(/\//g, ' ').trim();
    const queries = [
      s.searchQuery,
      `${cleanName} 간판 외관`,
      `${cleanName} 간판`
    ];
    let downloaded = false;
    for (const q of queries) {
      if (downloaded) break;
      const urls = await searchBing(q);
      for (const u of urls.slice(0, 10)) {
        const size = await tryDownloadImage(u, dest);
        if (size >= 15000) {
          console.log(`  [${i + 1}/50] [IMG OK] ${s.id}.jpg (${size} bytes)`);
          downloaded = true;
          okCount++;
          break;
        }
      }
    }
    if (!downloaded) {
      console.warn(`  [${i + 1}/50] [IMG WARN] Could not download image for ${s.id}`);
    }
  }
  console.log(`Image download finished: ${okCount}/50 ready.\n`);
}

async function synthesizeAudio(sign, idx) {
  const filePath = path.join(audioDir, `${sign.id}.mp3`);
  if (fs.existsSync(filePath) && fs.statSync(filePath).size >= 5000) {
    return true;
  }
  const textToSpeak = sign.spokenText || sign.nameKorean.split('(')[0].replace(/\//g, ', ').trim();
  const response = await fetch('https://api.typecast.ai/v1/text-to-speech', {
    method: 'POST',
    headers: {
      'X-API-KEY': API_KEY,
      'User-Agent': USER_AGENT,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: MODEL,
      voice_id: VOICE_ID,
      text: textToSpeak,
      language: 'kor',
      prompt: { emotion_type: 'smart' },
      output: { audio_format: 'mp3' }
    })
  });
  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`HTTP ${response.status}: ${errText}`);
  }
  const buf = Buffer.from(await response.arrayBuffer());
  fs.writeFileSync(filePath, buf);
  console.log(`  [${idx + 1}/50] [AUDIO OK] ${sign.id}.mp3 ("${textToSpeak}", ${buf.length} bytes)`);
  return true;
}

async function generateAllAudios() {
  console.log('=== [STEP 2] Generating 50 New Typecast AI Audios ===');
  let okCount = 0;
  for (let i = 0; i < NEW_50_SIGNS_BATCH2.length; i++) {
    const s = NEW_50_SIGNS_BATCH2[i];
    try {
      await synthesizeAudio(s, i);
      okCount++;
      await new Promise(r => setTimeout(r, 250));
    } catch (e) {
      console.error(`  [${i + 1}/50] [AUDIO FAIL] ${s.id}:`, e.message);
    }
  }
  console.log(`Audio generation finished: ${okCount}/50 ready.\n`);
}

function mergeAndSyncFiles() {
  console.log('=== [STEP 3] Merging 150 Signs into sample_signs.json & index.html ===');
  validateNewSignAssets();
  const existingSigns = JSON.parse(fs.readFileSync(samplePath, 'utf8'));
  const existingMap = new Map();
  existingSigns.forEach(s => existingMap.set(s.id, s));

  NEW_50_SIGNS_BATCH2.forEach(s => {
    const { searchQuery, spokenText, ...cleanSign } = s;
    const previous = existingMap.get(cleanSign.id);
    existingMap.set(cleanSign.id, {
      ...cleanSign,
      learningTier: previous?.learningTier || 'supplemental'
    });
  });

  const all150Signs = Array.from(existingMap.values());
  console.log(`Total merged signs count: ${all150Signs.length}`);
  if (all150Signs.length !== 150) throw new Error(`Expected 150 unique signs, found ${all150Signs.length}`);

  const catCounts = {};
  all150Signs.forEach(s => {
    catCounts[s.category] = (catCounts[s.category] || 0) + 1;
  });
  console.log('Category breakdown:', catCounts);
  const expectedCounts = { restaurant: 50, emergency: 30, shopping: 35, leisure: 35 };
  if (Object.keys(expectedCounts).some(category => catCounts[category] !== expectedCounts[category])) {
    throw new Error(`Unexpected category distribution: ${JSON.stringify(catCounts)}`);
  }
  const tierCounts = { core: 0, supplemental: 0, optional: 0 };
  all150Signs.forEach(s => {
    if (!Object.prototype.hasOwnProperty.call(tierCounts, s.learningTier)) throw new Error(`Missing/invalid learningTier for ${s.id}`);
    tierCounts[s.learningTier]++;
  });
  if (tierCounts.core !== 97 || tierCounts.supplemental !== 44 || tierCounts.optional !== 9) {
    throw new Error(`Unexpected learning priority distribution: ${JSON.stringify(tierCounts)}`);
  }

  // Update index.html
  let html = fs.readFileSync(indexHtmlPath, 'utf8');
  const signsDataRegex = /const\s+SIGNS_DATA\s*=\s*\[[\s\S]*?\n\s*\];/;
  const replacement = `const SIGNS_DATA = ${JSON.stringify(all150Signs, null, 2)};`;

  if (!signsDataRegex.test(html)) {
    throw new Error('Could not find SIGNS_DATA array in index.html');
  }
  html = html.replace(signsDataRegex, replacement);

  // Update static initial Pokedex header text and comments
  html = html.replace(/0\s*\/\s*100\s*수집\s*\(0%\)/g, '0 / 150 수집 (0%)');
  html = html.replace(
    /\/\/\s*1\.\s*대표.*간판 데이터셋.*/g,
    '// 1. 여행자용 150개 간판 (핵심 97개, 보조 44개, 선택 9개)'
  );

  const tempDir = path.join(rootDir, '.tmp');
  fs.mkdirSync(tempDir, { recursive: true });
  const tempSamplePath = path.join(tempDir, 'sample_signs.json.tmp');
  const tempHtmlPath = path.join(tempDir, 'index.html.tmp');
  fs.writeFileSync(tempSamplePath, JSON.stringify(all150Signs, null, 2), 'utf8');
  fs.writeFileSync(tempHtmlPath, html, 'utf8');
  fs.renameSync(tempSamplePath, samplePath);
  fs.renameSync(tempHtmlPath, indexHtmlPath);
  console.log('Updated 데이터/sample_signs.json and index.html!');
}

function validateNewSignAssets() {
  const missing = [];
  for (const sign of NEW_50_SIGNS_BATCH2) {
    const imagePath = path.join(rootDir, sign.imageUrl);
    const audioPath = path.join(audioDir, `${sign.id}.mp3`);
    if (!fs.existsSync(imagePath) || fs.statSync(imagePath).size < 15000) missing.push(`image:${sign.id}`);
    if (!fs.existsSync(audioPath) || fs.statSync(audioPath).size < 5000) missing.push(`audio:${sign.id}`);
    for (const lang of ['ko', 'en', 'zh', 'ja']) {
      if (!sign.summary?.[lang] || !sign.description?.[lang] || !sign.visitTips?.[lang]?.length) {
        missing.push(`translation:${sign.id}:${lang}`);
      }
    }
  }
  if (missing.length) throw new Error(`Refusing to merge incomplete batch (${missing.length} missing items): ${missing.slice(0, 12).join(', ')}`);
}

async function main() {
  await downloadAllImages();
  await generateAllAudios();
  mergeAndSyncFiles();
}

main();
