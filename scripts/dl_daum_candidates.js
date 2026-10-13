const fs = require('fs');
const path = require('path');

const list = [
  // 안과
  { id: 'cand_daum_eme_006_0.png', url: 'https://blog.kakaocdn.net/dn/vYtI4/btrplhbOVjR/XSiamZBWid68NVPhRTGUUK/img.png' },
  { id: 'cand_daum_eme_006_1.png', url: 'https://blog.kakaocdn.net/dn/b0HgQ0/btrpeJ8svUi/SG1JoYPkpLwq2nfjrLDJUK/img.png' },

  // 정형외과
  { id: 'cand_daum_eme_007_0.png', url: 'http://t1.daumcdn.net/brunch/service/user/8fXh/image/kt7MZ2H7djbVzFcCaseFrEakffI.png' },
  { id: 'cand_daum_eme_007_1.png', url: 'http://t1.daumcdn.net/brunch/service/user/8fXh/image/GTzMSJYAPnkvhZ2Vgmkvc0fiRKc.png' },

  // 피부과
  { id: 'cand_daum_eme_008_0.png', url: 'https://blog.kakaocdn.net/dn/cx2FT2/dJMcacEMucy/LjnBKxgj2mezX0ihf26duK/img.png' },
  { id: 'cand_daum_eme_008_1.jpg', url: 'https://blog.kakaocdn.net/dn/dFkL0t/dJMcafNwWxf/4Vjs7hwu0LpUnKOk7qE3Bk/img.jpg' },

  // 보드게임카페
  { id: 'cand_daum_lei_006_0.png', url: 'https://blog.kakaocdn.net/dn/vn6Bv/dJMcafSFouZ/0rEd4CDaMfsyv2KfYBWcE0/img.png' },
  { id: 'cand_daum_lei_006_1.jpg', url: 'https://blog.kakaocdn.net/dn/qi5sU/btqGHrDHZ2g/SPVNpp5qHfAhK3MYYhcsTk/img.jpg' },

  // 당구장
  { id: 'cand_daum_lei_007_0.jpg', url: 'http://t1.daumcdn.net/news/201606/01/chosun/20160601030315326dliy.jpg' },
  { id: 'cand_daum_lei_007_1.png', url: 'https://t1.daumcdn.net/news/202208/17/65/20220817044931824yzzb.png' },

  // 짱오락실
  { id: 'cand_daum_lei_009_0.png', url: 'https://blog.kakaocdn.net/dn/IYL6Q/btsKEmEtc38/EmSUUlif3ib7fBJkaeDt4K/img.png' },

  // 만화카페
  { id: 'cand_daum_lei_010_0.jpg', url: 'http://t1.daumcdn.net/brunch/service/user/2xq/image/JZfDOiREp8zldwus2oCOusj7e34.jpg' }
];

async function run() {
  const imgDir = path.join(__dirname, '..', 'images');
  for (const item of list) {
    try {
      const res = await fetch(item.url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
      });
      if (res.ok) {
        const buf = Buffer.from(await res.arrayBuffer());
        fs.writeFileSync(path.join(imgDir, item.id), buf);
        console.log(`Saved ${item.id} (${buf.length} bytes)`);
      } else {
        console.log(`Failed ${item.id}: status ${res.status}`);
      }
    } catch (e) {
      console.log(`Error ${item.id}:`, e.message);
    }
  }
}

run();
