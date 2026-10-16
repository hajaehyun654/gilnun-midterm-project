const fs = require('fs');
const path = require('path');

throw new Error('Deprecated: this historical utility rewrites the specifications for a 100-sign dataset. Do not run it on the current 150-sign project.');

const specDir = path.join(__dirname, '..', '정식명세서');

// 1. PRD_SRS_통합명세서.md
let prd = fs.readFileSync(path.join(specDir, 'PRD_SRS_통합명세서.md'), 'utf8');
prd = prd.replace('총 50개 중 15개 수집 - 30%', '총 100개 중 15개 수집 - 15%');
prd = prd.replace('내장된 50종 간판 데이터', '내장된 100종 간판 데이터');
prd = prd.replace(
  '50개 정품 간판 데이터셋 (식당 18개, 응급 10개, 쇼핑 11개, 놀거리 11개)',
  '100개 정품 간판 데이터셋 (식당 34개, 응급 20개, 쇼핑 23개, 놀거리 23개)'
);
prd = prd.replace('전체 50종 간판 데이터셋', '전체 100종 간판 데이터셋');
prd = prd.replace(
  '필수 50개 핵심 간판의 경량 MP3 발음 파일(각 3초 미만, 총 3.5MB 미만)',
  '필수 100개 핵심 간판의 경량 MP3 발음 파일(각 3초 미만, 총 6.8MB 미만)'
);
prd = prd.replace('15개 시드 간판 사진은', '100개 시드 간판 사진은');
prd = prd.replace(
  '향후 50개 대표 데이터에서 500개',
  '향후 100개 대표 데이터에서 500개'
);
fs.writeFileSync(path.join(specDir, 'PRD_SRS_통합명세서.md'), prd, 'utf8');
console.log('Updated PRD_SRS_통합명세서.md');

// 2. 구현_계획서.md
let plan = fs.readFileSync(path.join(specDir, '구현_계획서.md'), 'utf8');
plan = plan.replace('50종 간판 전수 확장 개정', '100종 간판 전수 확장 개정');
plan = plan.replace(
  '`데이터/sample_signs.json` 50개 정품 데이터 검증(식당 18, 응급 10, 쇼핑 11, 놀거리 11)',
  '`데이터/sample_signs.json` 100개 정품 데이터 검증(식당 34, 응급 20, 쇼핑 23, 놀거리 23)'
);
plan = plan.replace('50종 대표 간판의 3열', '100종 대표 간판의 3열');
plan = plan.replace('50종 간판 로컬 디스크 캐시', '100종 간판 로컬 디스크 캐시');
fs.writeFileSync(path.join(specDir, '구현_계획서.md'), plan, 'utf8');
console.log('Updated 구현_계획서.md');

// 3. 소프트웨어_설계서.md
let arch = fs.readFileSync(path.join(specDir, '소프트웨어_설계서.md'), 'utf8');
arch = arch.replace('50종 간판 전수 확장 개정', '100종 간판 전수 확장 개정');
arch = arch.replace(
  '(50개 정품 간판: 식당 18개, 응급 10개, 쇼핑 11개, 놀거리 11개)',
  '(100개 정품 간판: 식당 34개, 응급 20개, 쇼핑 23개, 놀거리 23개)'
);
fs.writeFileSync(path.join(specDir, '소프트웨어_설계서.md'), arch, 'utf8');
console.log('Updated 소프트웨어_설계서.md');

// 4. 요구사항_분석서.md
let req = fs.readFileSync(path.join(specDir, '요구사항_분석서.md'), 'utf8');
req = req.replace('50종 간판 전수 확장 개정판', '100종 간판 전수 확장 개정판');
req = req.replace(
  '• **50개 정품 간판 전수 확장 (식당 18, 응급 10, 쇼핑 11, 놀거리 11)**<br>• Typecast AI 50종 음원 에셋 전수 번들링',
  '• **100개 정품 간판 전수 확장 (식당 34, 응급 20, 쇼핑 23, 놀거리 23)**<br>• Typecast AI 100종 음원 에셋 전수 번들링'
);
req = req.replace('최근 조회된 50개 이상의 간판 데이터', '최근 조회된 100개 이상의 간판 데이터');
req = req.replace(
  '50개 핵심 간판 데이터(식당 18, 응급 10, 쇼핑 11, 놀거리 11)',
  '100개 핵심 간판 데이터(식당 34, 응급 20, 쇼핑 23, 놀거리 23)'
);
fs.writeFileSync(path.join(specDir, '요구사항_분석서.md'), req, 'utf8');
console.log('Updated 요구사항_분석서.md');

// 5. 화면설계서_UIUX.md
let uiux = fs.readFileSync(path.join(specDir, '화면설계서_UIUX.md'), 'utf8');
uiux = uiux.replace('50종 간판 전수 확장 개정', '100종 간판 전수 확장 개정');
uiux = uiux.replace('[전체 50개 중 17개]', '[전체 100개 중 17개]');
uiux = uiux.replace('내장된 50개 간판으로 계속', '내장된 100개 간판으로 계속');
fs.writeFileSync(path.join(specDir, '화면설계서_UIUX.md'), uiux, 'utf8');
console.log('Updated 화면설계서_UIUX.md');
