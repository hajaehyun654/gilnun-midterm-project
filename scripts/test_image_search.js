async function searchDDG(query) {
  try {
    const tokenUrl = 'https://duckduckgo.com/?q=' + encodeURIComponent(query);
    const res = await fetch(tokenUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    const html = await res.text();
    const vqdMatch = html.match(/vqd=([0-9-]+)/) || html.match(/vqd=['"]([0-9-]+)['"]/);
    console.log('vqd matzh:', vqdMatch ? vqdMatch[1] : 'none');
    if (vqdMatch) {
      const vqd = vqdMatch[1];
      const imgUrl = `https://duckduckgo.com/i.js?l=wt-wt&o=json&q=${encodeURIComponent(query)}&vqd=${vqd}&f=,,,&p=1`;
      const imgRes = await fetch(imgUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
      });
      const imgData = await imgRes.json();
      console.log('Results count:', (imgData.results || []).length);
      (imgData.results || []).slice(0, 3).forEach(r => console.log('  ', r.title, r.image));
    }
  } catch (err) {
    console.error('Error:', err.message);
  }
}

searchDDG('이삭토스트 간판');
