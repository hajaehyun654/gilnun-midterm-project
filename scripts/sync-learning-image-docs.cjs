// Run after activation so documentation cannot claim an unfinished replacement.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const productionPath = '디자인/간판_전체교체_2026-10-22';
const manifest = JSON.parse(fs.readFileSync(path.join(root, productionPath, 'manifest.json'), 'utf8'));
if (!manifest.activated || manifest.items.some(row => row.status !== 'reviewed')) throw Error('Image replacement has not been activated');
const heading = '## 학습용 합성 간판 150개 적용 (2026-10-22)';
const section = `${heading}\n\n- 앱과 HTML 프로토타입은 새로 제작한 학습용 합성 간판 150개만 사용한다. 기존 실제 간판 사진은 앱에서 제외하고 별도 보관 폴더에 보존한다.\n- 기존 사진의 공간·구도·매장 색상을 유지하며 간판 글자를 읽기 쉽게 다시 디자인한다. 안전/교통 표지의 화살표·금지 의미·출구 번호는 유지한다. 기존 예시 그래픽 4건은 사진형 이미지로 새로 제작한다.\n- 데이터 계약: 간판 ID는 유지하고 \`imageKind: 'synthetic-sign'\`, \`imageUrl: images/learning/{id}.jpg\`를 사용한다. Android 복사본은 \`mobile/assets/images/learning/{id}.jpg\`이며 학습·도감·퀴즈·복습이 같은 정적 매핑을 공유한다.\n- 각 PNG 원본과 제작 프롬프트, 원본/생성본/최종 JPG 해시, 개별 육안 검토 기록은 \`${productionPath}/\`에서 관리한다. 150개 중 미완성·미검토 항목이 있으면 일괄 적용하지 않는다.\n- 학습·상세·스마트 복습·퀴즈와 도감 안내에 네 언어로 학습용 합성 이미지임을 표시한다. 퀴즈 표시는 정답 이름을 노출하지 않는다. 이미지 비율은 유지하고 카드의 로딩/실패/블러 처리를 유지한다.\n- 보관 위치: \`보관/기존_간판이미지_2026-10-22/\`. 이 폴더와 제작 PNG는 앱 번들에 포함하지 않는다. 이전 평면 경로의 JPG는 앱 자산에서 제거한다.\n- 저장된 학습·복습·미션 기록, 음성 파일, 간판 수와 카테고리 수는 유지한다. 이미지 편집으로 배경 사진의 권리 확인이 완료되는 것은 아니므로 기존 출처·권리 확인 상태는 원장에 유지한다.\n\n이 절은 이후에 나오는 과거 단계의 ‘실제 사진 146개 + 예시 그래픽 4개’ 구성 설명보다 우선하는 현재 이미지 계약이다. 과거 QA 실행 결과는 당시 기록으로 보존한다.\n\n---\n\n`;
const folder = path.join(root, '정식명세서');
for (const name of fs.readdirSync(folder).filter(name => name.endsWith('.md'))) {
  const file = path.join(folder, name);
  let text = fs.readFileSync(file, 'utf8');
  if (text.includes(heading)) continue;
  const firstDivider = text.indexOf('---');
  if (firstDivider < 0) throw Error('Missing document divider: ' + name);
  text = text.slice(0, firstDivider + 3) + '\n\n' + section + text.slice(firstDivider + 3).trimStart();
  text = text.replace('v1.27', 'v1.28').replace('(QA 보고서·현지화 수정 반영)', '(QA·현지화 및 합성 간판 150개 적용)');
  text = text.replace(/1\. 이미지 정합성: res_015·res_045·shp_016·shp_033[^\r\n]+/g, '1. 이미지 정합성: 학습용 합성 간판 150개로 전면 교체했다. 기존 실제 사진은 앱 자산에서 제외하고 별도 보관한다. 사진 배경의 권리 확인 상태와 원어민·음성 청취 검토는 별도로 유지한다.');
  text = text.replaceAll('150장 실물 외관 사진', '150장 학습용 합성 간판 이미지').replaceAll('실제 간판 고화질 사진을 중심', '학습용 합성 간판 이미지를 중심').replaceAll('실제 간판 사진 기반', '학습용 합성 간판 이미지 기반').replaceAll('[ 실제 고화질 간판 사진 ]', '[ 학습용 합성 간판 이미지 ]').replaceAll('[ 고화질 실제 간판 원본 사진 ]', '[ 학습용 합성 간판 이미지 ]').replaceAll('images/*.jpg', 'images/learning/*.jpg');
  fs.writeFileSync(file, text);
}
const readmeFile = path.join(root, 'mobile/README.md');
let readme = fs.readFileSync(readmeFile, 'utf8');
if (!readme.includes(heading)) readme += '\n\n' + section;
fs.writeFileSync(readmeFile, readme);
console.log('Updated five specifications and mobile README.');
