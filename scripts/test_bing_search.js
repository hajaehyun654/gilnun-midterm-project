async function searchBing(query) {
  try {
    const url = 'https://www.bing.com/images/search?q=' + encodeURIComponent(query) + '&first=1';
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    const html = await res.text();
    const murlMatches = [...html.matchAll(/murl&quot;:&quot;(https?:[^&]+)&quot;/g)];
    console.log(`Query "${query}" found ${murlMatches.length} images on Bing`);
    murlMatches.slice(0, 3).forEach((m, idx) => {
      console.log(`  [${idx}] ${m[1]}`);
    });
    return murlMatches.map(m => m[1]);
  } catch (err) {
    console.error('Bing search error:', err.message);
    return [];
  }
}

searchBing('놀부부대찌개 매장 간판 외관');
