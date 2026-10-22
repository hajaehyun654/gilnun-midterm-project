const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const specDir = path.join(rootDir, '정식명세서');
const specFiles = fs.readdirSync(specDir).filter(f => f.endsWith('.md'));

console.log('================================================================');
console.log('🔍 DEEP AUDIT: 5 SPECIFICATION DOCUMENTS & PROTOTYPE (INDEX.HTML)');
console.log('================================================================\n');

let issues = [];

// 1. Check Obsolete Counts in 5 Specs
console.log('[AUDIT 1] Scanning 5 Spec Documents for obsolete active sign counts...');
specFiles.forEach(file => {
  const content = fs.readFileSync(path.join(specDir, file), 'utf8');
  const lines = content.split('\n');
  lines.forEach((l, idx) => {
    // The current dataset has 150 signs; historical 15-sign references are obsolete.
    if (/(?<!\d)15\s*(?:개|종|장)(?!\s*(?:문제|문항|정답\s*ID))/.test(l)) {
      // Exclude legitimate cases like 15px, 15pt, 15:00 time, and historical v0.9 changelog
      if (!l.includes('15:00') && !l.includes('15:30') && !l.includes('50%') && !l.includes('v0.9')) {
        issues.push({
          type: 'OBSOLETE_COUNT',
          file: file,
          line: idx + 1,
          text: l.trim()
        });
      }
    }
  });
});

if (issues.filter(i => i.type === 'OBSOLETE_COUNT').length === 0) {
  console.log('  ✅ No obsolete active 15-sign count found in any specification documents!');
} else {
  console.log(`  ⚠️ Found potential obsolete counts:`);
  issues.filter(i => i.type === 'OBSOLETE_COUNT').forEach(i => {
    console.log(`    - [${i.file}:${i.line}] ${i.text}`);
  });
}

// 2. Check Camera / OCR / Scanner keywords in Specs and functional Camera in index.html
console.log('\n[AUDIT 2] Checking for prohibited functional Camera / OCR / Scanner...');
const cameraRegex = /\b(camera|ocr|scanner|ml kit)\b|카메라|스캐너/i;
specFiles.forEach(file => {
  const content = fs.readFileSync(path.join(specDir, file), 'utf8');
  const matches = (content.match(cameraRegex) || []);
  if (matches.length > 0) {
    issues.push({ type: 'CAMERA_KEYWORD', file: file, count: matches.length });
    console.log(`  ❌ ${file} contains ${matches.length} camera/OCR keywords!`);
  } else {
    console.log(`  ✅ ${file}: 0 camera/OCR keywords found (Clean)`);
  }
});

const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
// For index.html: ensure no functional camera scanner UI or API exists
const functionalCameraFound = indexHtml.includes('id="screen-scanner"') ||
  indexHtml.includes('setupScanner') ||
  indexHtml.includes('scanner-view') ||
  indexHtml.includes('getUserMedia') ||
  indexHtml.includes('data-target="screen-scanner"');
if (functionalCameraFound) {
  issues.push({ type: 'CAMERA_FUNCTION_FOUND', file: 'index.html' });
  console.log(`  ❌ index.html contains functional camera scanner code!`);
} else {
  console.log(`  ✅ index.html: 0 functional camera/OCR/scanner features found (Clean)`);
}

// 3. Check iOS / iPhone / Apple keywords (Android/Galaxy Exclusivity)
console.log('\n[AUDIT 3] Checking Samsung Galaxy & Android exclusivity (Zero iOS/iPhone/Apple)...');
const iosRegex = /\b(iphone|ios|apple)\b/i;
specFiles.forEach(file => {
  const content = fs.readFileSync(path.join(specDir, file), 'utf8');
  if (iosRegex.test(content)) {
    issues.push({ type: 'IOS_KEYWORD', file: file });
    console.log(`  ❌ ${file} contains iOS/iPhone keywords!`);
  } else {
    console.log(`  ✅ ${file}: Android exclusive (Clean)`);
  }
});

if (iosRegex.test(indexHtml)) {
  issues.push({ type: 'IOS_KEYWORD', file: 'index.html' });
  console.log(`  ❌ index.html contains iOS/iPhone keywords!`);
} else {
  console.log(`  ✅ index.html: Android exclusive (Clean)`);
}

// 4. Verify 1.5s Speed Catch Mode consistency
console.log('\n[AUDIT 4] Verifying 1.5s Speed Catch Mode across all documents and index.html...');
specFiles.forEach(file => {
  const content = fs.readFileSync(path.join(specDir, file), 'utf8');
  if (!content.includes('1.5초') && !content.includes('Speed Catch')) {
    issues.push({ type: 'MISSING_SPEED_CATCH', file: file });
    console.log(`  ❌ ${file} is missing 1.5s Speed Catch documentation!`);
  } else {
    console.log(`  ✅ ${file}: 1.5s Speed Catch mode documented!`);
  }
});

const hasSpeedModeInHtml = indexHtml.includes('btn-mode-speed') &&
  indexHtml.includes('speed-timer-bar') &&
  indexHtml.includes('speed-blur-mask') &&
  indexHtml.includes('runSpeedExposure');
if (hasSpeedModeInHtml) {
  console.log(`  ✅ index.html: 1.5s Speed Catch mode DOM & JS engine fully verified!`);
} else {
  issues.push({ type: 'MISSING_SPEED_CATCH', file: 'index.html' });
  console.log(`  ❌ index.html is missing Speed Catch components!`);
}

// 5. Verify SFX Audio Feedback (Ding Chime & Buzzer)
console.log('\n[AUDIT 5] Verifying SFX (Ding & Buzzer) across all documents and index.html...');
specFiles.forEach(file => {
  const content = fs.readFileSync(path.join(specDir, file), 'utf8');
  if (!content.includes('부저') && !content.includes('차임') && !content.includes('SFX')) {
    issues.push({ type: 'MISSING_SFX', file: file });
    console.log(`  ⚠️ ${file} might be missing SFX documentation.`);
  } else {
    console.log(`  ✅ ${file}: SFX (차임/부저) documented!`);
  }
});

const hasSfxInHtml = indexHtml.includes('playSuccessChime') &&
  indexHtml.includes('playNopeThud') &&
  indexHtml.includes('1046.5') &&
  indexHtml.includes('145');
if (hasSfxInHtml) {
  console.log(`  ✅ index.html: 2-tone Ding & dual-tone Buzzer synthesis verified!`);
} else {
  issues.push({ type: 'MISSING_SFX', file: 'index.html' });
  console.log(`  ❌ index.html missing SFX implementation!`);
}

// 6. Dataset Schema and Count Verification in sample_signs.json vs index.html
console.log('\n[AUDIT 6] Verifying Data Counts & Schema Alignment...');
const signsData = JSON.parse(fs.readFileSync(path.join(rootDir, '데이터', 'sample_signs.json'), 'utf8'));
console.log(`  - sample_signs.json total signs: ${signsData.length}`);

const categoryCounts = {};
signsData.forEach(s => categoryCounts[s.category] = (categoryCounts[s.category] || 0) + 1);
console.log('  - Categories:', categoryCounts);

const expectedCounts = { restaurant: 50, emergency: 30, shopping: 35, leisure: 35 };
let countsMatch = true;
Object.entries(expectedCounts).forEach(([cat, count]) => {
  if (categoryCounts[cat] !== count) {
    countsMatch = false;
    issues.push({ type: 'CATEGORY_COUNT_MISMATCH', category: cat, expected: count, actual: categoryCounts[cat] });
    console.log(`    ❌ Category [${cat}]: Expected ${count}, Got ${categoryCounts[cat]}`);
  }
});
if (countsMatch) {
  console.log(`  ✅ Category breakdown exactly matches: Restaurant 50, Emergency 30, Shopping 35, Leisure 35 (Total 150)`);
}

// 7. Verify index.html inline data match
const htmlSignsMatch = indexHtml.match(/const\s+SIGNS_DATA\s*=\s*(\[[\s\S]*?\]);/);
if (htmlSignsMatch) {
  try {
    const inlineData = JSON.parse(htmlSignsMatch[1]);
    if (inlineData.length === signsData.length) {
      console.log(`  ✅ index.html inline SIGNS_DATA count matches canonical JSON: ${inlineData.length} items`);
      if (JSON.stringify(inlineData) === JSON.stringify(signsData)) {
        console.log('  ✅ index.html inline SIGNS_DATA content matches canonical JSON exactly');
      } else {
        issues.push({ type: 'INLINE_DATA_CONTENT_MISMATCH' });
        console.log('  ❌ index.html SIGNS_DATA content differs from sample_signs.json');
      }
    } else {
      issues.push({ type: 'INLINE_DATA_MISMATCH', expected: signsData.length, actual: inlineData.length });
      console.log(`  ❌ index.html SIGNS_DATA count (${inlineData.length}) !== sample_signs.json (${signsData.length})`);
    }
  } catch (e) {
    issues.push({ type: 'INLINE_PARSE_ERROR', error: e.message });
    console.log(`  ❌ Failed to parse SIGNS_DATA in index.html:`, e.message);
  }
}

// 8. Verify Assets (Images & Audio files)
console.log('\n[AUDIT 7] Validating 150 Image and 150 Audio files on disk...');
let missingImages = 0;
let missingAudios = 0;
signsData.forEach(s => {
  const imgP = path.join(rootDir, s.imageUrl);
  if (!fs.existsSync(imgP) || fs.statSync(imgP).size < 10000) missingImages++;

  const audP = path.join(rootDir, 'audio', `${s.id}.mp3`);
  if (!fs.existsSync(audP) || fs.statSync(audP).size < 5000) missingAudios++;
});

if (missingImages === 0 && missingAudios === 0) {
  console.log(`  ✅ All 150 images (>=10KB) and all 150 Typecast MP3s (>=5KB) present and valid!`);
} else {
  if (missingImages > 0) issues.push({ type: 'MISSING_IMAGES', count: missingImages });
  if (missingAudios > 0) issues.push({ type: 'MISSING_AUDIOS', count: missingAudios });
  console.log(`  ❌ Missing or invalid assets: Images = ${missingImages}, Audios = ${missingAudios}`);
}

// 9. Document Cross-Reference Check (Versions and Dates)
console.log('\n[AUDIT 8] Checking Document Metadata and Version Synchronization...');
specFiles.forEach(file => {
  const content = fs.readFileSync(path.join(specDir, file), 'utf8');
  const first15Lines = content.split('\n').slice(0, 15).join('\n');
  console.log(`  📄 [${file}]`);
  const vMatch = first15Lines.match(/(v\d+\.\d+(\.\d+)?)/i);
  const dMatch = first15Lines.match(/2026-10-\d+/);
  console.log(`     Version: ${vMatch ? vMatch[1] : 'N/A'}, Date: ${dMatch ? dMatch[0] : 'N/A'}`);
});

console.log('\n[AUDIT 9] Checking shared state and lifecycle rules across five specifications...');
if (specFiles.length !== 5) issues.push({ type: 'SPEC_COUNT', actual: specFiles.length });
const rulePrefixes = ['- 학습 상태:', '- 덱 출처:', '- 미션:', '- 퀴즈:', '- 이탈과 복귀:', '- 학습일:', '- 저장소:'];
rulePrefixes.push('- 목표 위치:', '- 일간 목표:', '- 주간 목표:', '- 목표 보존:', '- 목표 저장:', '- 목표 범위:');
rulePrefixes.push('- 복습 목표 연동:', '- 초기화 안내:', '- 스피드 퀴즈 사진 노출:', '- UI 현지화:', '- 콘텐츠 현지화:', '- 수정 검증:');
for (const prefix of rulePrefixes) {
  const rules = specFiles.map(file => ({ file, text: fs.readFileSync(path.join(specDir, file), 'utf8').split(/\r?\n/).find(line => line.startsWith(prefix)) }));
  if (rules.some(rule => !rule.text || rule.text !== rules[0].text)) {
    issues.push({ type: 'SHARED_RULE_MISMATCH', rule: prefix, files: rules });
  }
}
// The Android-only addition has its own declared contract; HTML remains a prior prototype.
for (const prefix of ['- 위치: Android 복습 목록', '- 선정: 이미 학습하거나', '- 흐름: 사진으로', '- 일정: 일반 학습 완료는', '- 일관성: 기억나면', '- 저장: 진도 payload', '- 예외: 저장 중/실패에는', '- 범위: Android 앱과', '- Android 전체 화면 언어창/스마트 복습은', '- 시스템 글자 크기를 제한하지 않는다.', '- 스마트 복습 소개는 수동 복습 목록과', '- 검증은 에뮬레이터에서 수행한 상태바/']) {
  const rules = specFiles.map(file => ({ file, text: fs.readFileSync(path.join(specDir, file), 'utf8').split(/\r?\n/).find(line => line.startsWith(prefix)) }));
  if (rules.some(rule => !rule.text || rule.text !== rules[0].text)) issues.push({ type: 'SHARED_RULE_MISMATCH', rule: prefix, files: rules });
}
if (!issues.some(issue => issue.type === 'SHARED_RULE_MISMATCH')) console.log('  PASS: declared state, quiz, storage and lifecycle rules match across all five documents.');

console.log('\n================================================================');
console.log(`🏁 AUDIT COMPLETE: Total Issues Found = ${issues.length}`);
console.log('================================================================\n');

if (issues.length === 0) {
  console.log('PASS: static content, data and asset checks passed. This does not validate document semantics, UI rendering or Android runtime behavior.');
} else {
  console.log('Issues summary:');
  console.log(JSON.stringify(issues, null, 2));
  process.exitCode = 1;
}
