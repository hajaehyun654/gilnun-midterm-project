const fs = require('fs');
const path = require('path');

throw new Error('Deprecated: this historical generator overwrites the current specifications with obsolete claims. Edit the specification files directly.');

const specDir = path.join(__dirname, '..', '정식명세서');

// 1. PRD_SRS_통합명세서.md
let prd = fs.readFileSync(path.join(specDir, 'PRD_SRS_통합명세서.md'), 'utf8');
prd = prd.replace(
  '- 정답 선택 시: 즉각적인 블러 해제 및 초록색 하이라이트, Typecast AI 음성 발음 재생 및 성공 차임벨.',
  '- 정답 선택 시: 즉각적인 블러 해제 및 초록색 하이라이트, 청아한 2화음 \'띵~!\' 차임벨(C6 1046.5Hz + G6 1568Hz 하모닉스 벨 SFX) 출력, Typecast AI 음성 발음 재생 및 점수 획득.'
);
prd = prd.replace(
  '- 오답 선택 시: 붉은색 경고 피드백, 정답 보기 초록색 안내 및 오답노트(`reviewSignIds`) 자동 등록.',
  '- 오답 선택 시: 붉은색 경고 피드백, 퀴즈쇼 스타일 듀얼톤 \'삐-!(Buzzer)\' 부저음(145Hz + 153Hz 톱니파 SFX) 출력, 정답 보기 초록색 안내 및 오답노트(`reviewSignIds`) 자동 등록.'
);

if (!prd.includes('### 5.6 퀴즈 실시간 청각 피드백(SFX) 엔진 및 오디오 아키텍처')) {
  const sfxSection = `

---

### 5.6 퀴즈 실시간 청각 피드백(SFX) 엔진 및 오디오 아키텍처
* **게이미피케이션 청각 피드백 설계 원칙**:
  * 시각 피드백(버튼 색상 변화)에 더하여 즉각적인 사운드 피드백을 제공하여 뇌의 보상 기전을 활성화하고 오답 인지를 극대화함.
  * **정답 효과음 (Ding Chime)**: C6(1046.5Hz) 및 G6(1568Hz) 주파수를 30ms 간격으로 배치한 맑은 2화음 벨소리(0.55s 감쇠), 성취감 유도.
  * **오답 효과음 (Wrong Buzzer)**: 145Hz와 153Hz의 근접 주파수를 톱니파(Sawtooth)로 동시 발진시키는 불협화음 듀얼톤(0.28s), 즉각적인 각인 효과.
* **무지연(Zero-Latency) 네이티브 구현 표준**:
  * 웹 시뮬레이터: 외부 파일 로딩 없는 **Web Audio API 오실레이터 실시간 합성** (용량 0KB, 지연 0ms).
  * 안드로이드/모바일 앱: \`expo-av\` 또는 Android 네이티브 \`SoundPool\` 메모리 프리로딩 아키텍처를 채택하여 0ms 즉각 반응 보장.
`;
  prd = prd.replace('## 6. 생성형 AI 활용 개발 방법론', sfxSection + '\n## 6. 생성형 AI 활용 개발 방법론');
}
fs.writeFileSync(path.join(specDir, 'PRD_SRS_통합명세서.md'), prd, 'utf8');
console.log('Updated PRD_SRS_통합명세서.md with SFX specifications');

// 2. 요구사항_분석서.md
let req = fs.readFileSync(path.join(specDir, '요구사항_분석서.md'), 'utf8');
req = req.replace(
  '정답 선택 시 즉각적인 초록색 피드백 및 차임벨, 오답 선택 시 붉은색 경고 및 오답노트 자동 등록 연동.',
  '정답 선택 시 즉각적인 초록색 피드백과 청아한 2화음 \'띵~!\' 차임벨(C6/G6 SFX) 출력, 오답 선택 시 붉은색 경고 및 퀴즈쇼 스타일 듀얼톤 \'삐-!(Buzzer)\' 부저음(145Hz/153Hz SFX) 출력 및 오답노트 자동 등록 연동.'
);
fs.writeFileSync(path.join(specDir, '요구사항_분석서.md'), req, 'utf8');
console.log('Updated 요구사항_분석서.md with SFX specifications');

// 3. 소프트웨어_설계서.md
let arch = fs.readFileSync(path.join(specDir, '소프트웨어_설계서.md'), 'utf8');
arch = arch.replace(
  '// 음성 합성 포트\nexport interface AudioServicePort {\n  speakKorean(text: string): Promise<void>;\n  isKoreanVoiceAvailable(): Promise<boolean>;\n}',
  '// 음성 합성 및 청각 피드백(SFX) 포트\nexport interface AudioServicePort {\n  speakKorean(text: string, signId?: string): Promise<void>;\n  isKoreanVoiceAvailable(): Promise<boolean>;\n  playQuizSuccessDing(): void;   // 정답 2화음 띵!(C6/G6 Chime)\n  playQuizWrongBuzzer(): void;   // 오답 듀얼톤 삐-!(145Hz/153Hz Buzzer)\n}'
);
fs.writeFileSync(path.join(specDir, '소프트웨어_설계서.md'), arch, 'utf8');
console.log('Updated 소프트웨어_설계서.md with SFX specifications');

// 4. 화면설계서_UIUX.md
let uiux = fs.readFileSync(path.join(specDir, '화면설계서_UIUX.md'), 'utf8');
uiux = uiux.replace(
  '정답 선택 시: 즉시 블러 해제 + 초록색 하이라이트 + Typecast AI 한국어 발음 재생 + 스피드 점수(+100pt) 가산 + 경쾌한 차임벨.',
  '정답 선택 시: 즉시 블러 해제 + 초록색 하이라이트 + 청아한 2화음 \'띵~!\' 차임벨(C6 1046.5Hz + G6 1568Hz 하모닉스 SFX) 출력 + Typecast AI 한국어 발음 재생 + 스피드 점수(+100pt) 가산.'
);
uiux = uiux.replace(
  '오답 선택 시: 블러 해제 + 해당 버튼 붉은색 + 정답 버튼 초록색 안내 + 오답노트(`reviewSignIds`) 자동 등록.',
  '오답 선택 시: 블러 해제 + 해당 버튼 붉은색 + 퀴즈쇼 스타일 듀얼톤 \'삐-!(Buzzer)\' 부저음(145Hz + 153Hz SFX) 출력 + 정답 버튼 초록색 안내 + 오답노트(`reviewSignIds`) 자동 등록.'
);
fs.writeFileSync(path.join(specDir, '화면설계서_UIUX.md'), uiux, 'utf8');
console.log('Updated 화면설계서_UIUX.md with SFX specifications');

// 5. 구현_계획서.md
let plan = fs.readFileSync(path.join(specDir, '구현_계획서.md'), 'utf8');
plan = plan.replace(
  '모드 전환(일반 vs 스피드) 스위처 및 채점/진동 구현',
  '모드 전환(일반 vs 스피드) 스위처, 실시간 청각 SFX(정답 띵! 차임벨 vs 오답 삐-! 부저음) 및 채점/진동 구현'
);
fs.writeFileSync(path.join(specDir, '구현_계획서.md'), plan, 'utf8');
console.log('Updated 구현_계획서.md with SFX specifications');
