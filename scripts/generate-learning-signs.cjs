// Original vector artwork. Optional argument: absolute path to the sharp module.
// No external photos, logos or font files are copied into the project.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require(process.argv[2] || 'sharp');
const root = path.resolve(__dirname, '..');
const output = path.join(root, '데이터/illustrations');
const designs = [
  { id: 'res_015', color: '#8F3039', line1: '곱창 · 막창', line2: '구이 전문점', sub: 'GOPCHANG  /  MAKCHANG', icon: 'grill' },
  { id: 'res_045', color: '#12635A', line1: '콩나물', line2: '국밥', sub: 'KONGNAMUL GUKBAP', icon: 'bowl' },
  { id: 'shp_016', color: '#51449A', line1: 'K-POP', line2: '음반 · 굿즈', sub: 'ALBUMS  /  MERCH', icon: 'record' },
  { id: 'shp_033', color: '#174C78', line1: 'TAX REFUND', line2: '사후면세점', sub: 'TAX REFUND AVAILABLE', icon: 'receipt' },
];
function emblem(kind) {
  if (kind === 'record') return '<circle cx="500" cy="815" r="95" fill="#E8E5FC"/><circle cx="500" cy="815" r="66" fill="#51449A"/><circle cx="500" cy="815" r="20" fill="#F9C86B"/><path d="M370 920h260" stroke="#E8E5FC" stroke-width="12"/>';
  if (kind === 'receipt') return '<path d="M405 710h190v240l-25-17-23 17-24-17-23 17-24-17-24 17-24-17-23 17z" fill="#EDF6FD"/><path d="M440 770h120m-120 50h120m-120 50h80" stroke="#174C78" stroke-width="12"/>';
  if (kind === 'bowl') return '<path d="M365 815h270q-15 115-135 115T365 815" fill="#F8F3DA"/><path d="M355 815h290M445 950h110" stroke="#F8F3DA" stroke-width="16" stroke-linecap="round"/><path d="M450 750q-25-25 0-50m50 50q-25-25 0-50m50 50q-25-25 0-50" stroke="#CFDCCB" fill="none" stroke-width="10"/>';
  return '<ellipse cx="500" cy="835" rx="150" ry="85" fill="#EBD6C6"/><ellipse cx="500" cy="835" rx="125" ry="64" fill="#672C35"/><path d="M405 810l190 50m-175-80 180 50m-200 15 155 40" stroke="#EBD6C6" stroke-width="9"/><path d="M450 720q-25-25 0-50m50 50q-25-25 0-50m50 50q-25-25 0-50" stroke="#EBD6C6" fill="none" stroke-width="10"/>';
}
(async () => {
  fs.mkdirSync(output, { recursive: true });
  for (const d of designs) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1250" viewBox="0 0 1000 1250">
<rect width="1000" height="1250" fill="#F3EEE5"/><path d="M0 1120h1000v130H0z" fill="#DED9CE"/>
<rect x="80" y="100" width="840" height="1020" rx="20" fill="#E4DCCF"/><rect x="125" y="650" width="750" height="435" rx="12" fill="${d.color}"/>
<rect x="105" y="245" width="790" height="350" rx="20" fill="${d.color}"/><rect x="125" y="265" width="750" height="310" rx="10" fill="none" stroke="#FFFFFF66" stroke-width="3"/>
<g font-family="Malgun Gothic, Noto Sans CJK KR, sans-serif" text-anchor="middle"><text x="500" y="192" font-size="25" font-weight="700" fill="#686052">GILNUN · 예시 간판</text>
<text x="500" y="375" font-size="${d.id === 'shp_033' ? 78 : 86}" font-weight="800" fill="white">${d.line1}</text><text x="500" y="480" font-size="80" font-weight="800" fill="white">${d.line2}</text>
<text x="500" y="545" font-size="25" letter-spacing="2" fill="#FFFFFFDD">${d.sub}</text></g>
${emblem(d.icon)}<path d="M125 1025h750" stroke="#FFFFFF66" stroke-width="4"/>
<rect x="20" y="1160" width="960" height="60" rx="15" fill="#FFFFFF"/>
<text x="500" y="1198" text-anchor="middle" font-family="Malgun Gothic, Noto Sans CJK KR, sans-serif" font-size="22" font-weight="600" fill="#394452">학습용 예시 · Learning illustration · 学习示意图 · 学習用イラスト</text>
</svg>\n`;
    const source = path.join(output, `${d.id}.svg`);
    fs.writeFileSync(source, svg);
    await sharp(Buffer.from(svg)).flatten({ background: '#F3EEE5' }).jpeg({ quality: 94 }).toFile(path.join(root, `images/${d.id}.jpg`));
    console.log(`Illustration: ${d.id}`);
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
