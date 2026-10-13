async function searchOne(q) {
  try {
    const tokenUrl = 'https://duckduckgo.com/?q=' + encodeURIComponent(q) + '&t=h_&iax=images&ia=images';
    const res = await fetch(tokenUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7'
      }
    });
    const html = await res.text();
    const vqdMatch = html.match(/vqd=([0-9-]+)/) || html.match(/vqd=['"]([0-9-]+)['"]/);
    console.log('vqd match:', vqdMatch ? vqdMatch[1] : 'none');
    if (vqdMatch) {
      const vqd = vqdMatch[1];
      const imgUrl = `https://duckduckgo.com/i.js?l=wt-wt&o=json&q=${encodeURIComponent(q)}&vqd=${vqd}&f=,,,&p=1`;
      const imgRes = await fetch(imgUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
          'Referer': 'https://duckduckgo.com/',
          'Accept': 'application/json, text/javascript, */*; q=0.01'
        }
      });
      const data = await imgRes.json();
      console.log('Results:', (data.results || []).length);
      (data.results || []).slice(0, 3).forEach(r => console.log('  ', r.title, r.image));
      return data.results || [];
    }
  } catch (e) {
    console.error('Error:', e.message);
  }
  return [];
}

searchOne('놀부부대찌개 매장 간판 외관');
