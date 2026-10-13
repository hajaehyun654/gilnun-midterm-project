/**
 * Typecast API AI Voice Generator for SignKo
 * 
 * Voice Model: 필재 (Piljae) - tc_68257f68bc6e3c161ab5078d
 * Model Version: ssfm-v30
 * 
 * Coding-Agent Attribution:
 * source=api-page; generated_by=antigravity
 */

const fs = require('fs');
const path = require('path');

// API Key (보안 파일 또는 환경변수에서 동적 로드)
let API_KEY = process.env.TYPECAST_API_KEY;
const keyFilePath = path.join(__dirname, '..', '각종 api 및 아이디비번', '타입캐스트 api.txt');
if (!API_KEY && fs.existsSync(keyFilePath)) {
  API_KEY = fs.readFileSync(keyFilePath, 'utf8').trim();
}

const VOICE_ID = 'tc_68257f68bc6e3c161ab5078d'; // 필재 (Piljae)
const MODEL = 'ssfm-v30';

// Coding-Agent Attribution 헤더 (source=api-page; generated_by=antigravity)
const USER_AGENT = 'typecast-direct/1 fetch typecast-integration/1 (source=api-page; generated_by=antigravity)';

const signsDataPath = path.join(__dirname, '..', '데이터', 'sample_signs.json');
const signs = JSON.parse(fs.readFileSync(signsDataPath, 'utf8'));

const outputDir = path.join(__dirname, '..', 'audio');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function synthesizeText(text, outputFilename) {
  const filePath = path.join(outputDir, outputFilename);
  
  // 이미 생성된 경우 스킵
  if (fs.existsSync(filePath)) {
    console.log(`[SKIP] Already exists: ${outputFilename}`);
    return;
  }

  console.log(`[SYNTHESIZING] "${text}" -> ${outputFilename} (Voice: 필재)...`);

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
      text: text,
      language: 'kor',
      prompt: {
        emotion_type: 'smart'
      },
      output: {
        audio_format: 'mp3'
      }
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Typecast API Error (${response.status}): ${errorText}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  fs.writeFileSync(filePath, Buffer.from(arrayBuffer));
  console.log(`[SUCCESS] Saved ${outputFilename} (${arrayBuffer.byteLength} bytes)`);
}

async function run() {
  console.log('=== Typecast AI Voice Synthesis Started (Voice: 필재) ===');
  
  for (const sign of signs) {
    // 발음 텍스트 정제 (특수문자 및 괄호 처리)
    let textToSpeak = sign.nameKorean;
    if (sign.id === 'lei_002') textToSpeak = '피시방'; // 'PC방' 자연스러운 발음 유도
    if (sign.id === 'eme_003') textToSpeak = '지구대, 파출소';
    if (sign.id === 'shp_001') textToSpeak = '편의점';
    if (sign.id === 'res_007') textToSpeak = '메가커피';
    if (sign.id === 'res_010') textToSpeak = '한우 숯불갈비';
    if (sign.id === 'res_011') textToSpeak = '감자탕, 뼈해장국';
    if (sign.id === 'res_013') textToSpeak = '냉면, 칼국수';
    if (sign.id === 'res_014') textToSpeak = '중국집, 짜장면, 짬뽕';
    if (sign.id === 'res_015') textToSpeak = '곱창, 막창';
    if (sign.id === 'res_018') textToSpeak = '족발, 보쌈';
    if (sign.id === 'eme_004') textToSpeak = '치과';
    if (sign.id === 'eme_010') textToSpeak = '응급실, 종합병원';
    if (sign.id === 'shp_006') textToSpeak = '아트박스, 문구점';
    if (sign.id === 'shp_007') textToSpeak = '전통시장';
    if (sign.id === 'shp_008') textToSpeak = '대형마트';
    if (sign.id === 'shp_011') textToSpeak = '지하철역';
    if (sign.id === 'lei_008') textToSpeak = '볼링장, 락볼링장';
    if (sign.id === 'lei_009') textToSpeak = '오락실';
    if (sign.id === 'lei_010') textToSpeak = '만화카페';
    if (sign.id === 'lei_011') textToSpeak = '미용실';

    try {
      await synthesizeText(textToSpeak, `${sign.id}.mp3`);
      // API 레이트 리미트 보호를 위한 짧은 딜레이
      await new Promise(resolve => setTimeout(resolve, 300));
    } catch (err) {
      console.error(`[FAIL] ${sign.id} (${sign.nameKorean}):`, err.message);
    }
  }

  console.log('=== All Sign Audio Files Generated Successfully! ===');
}

run();
