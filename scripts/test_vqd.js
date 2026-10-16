async function test() {
  const q = '치과의원';
  const res = await fetch('https://duckduckgo.com/?q=' + encodeURIComponent(q));
  const txt = await res.text();
  const m = txt.match(/vqd=["']([^"']+)["']/);
  console.log('Matzh:', m ? m[1] : 'none');
  if (m) {
    const vqd = m[1];
    const imgUrl = `https://duckduckgo.com/i.js?l=wt-wt&o=json&q=${encodeURIComponent(q)}&vqd=${vqd}&f=,,,&p=1`;
    const imgRes = await fetch(imgUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
        'Referer': 'https://duckduckgo.com/',
        'Accept': 'application/json, text/javascript, */*; q=0.01'
      }
    });
    const text = await imgRes.text();
    console.log('Response status:', imgRes.status, 'len:', text.length, 'preview:', text.slice(0, 200));
  }
}
test();
