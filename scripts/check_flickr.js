async function checkFlickr() {
  try {
    const res = await fetch('https://www.flickr.com/search/?text=seoul+restaurant+sign', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    const html = await res.text();
    console.log('Flickr search HTML length:', html.length);
    const keyMatch = html.match(/"api_key":"([a-f0-9]+)"/) || html.match(/apiKey:\s*"([a-f0-9]+)"/);
    console.log('API key match:', keyMatch ? keyMatch[1] : 'none');
    const modelMatch = html.match(/_data":(\{.*?\})\s*,\s*"root/);
    console.log('Data model match:', modelMatch ? 'found' : 'none');
  } catch (e) {
    console.error(e.message);
  }
}

checkFlickr();
