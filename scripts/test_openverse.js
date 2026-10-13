async function testOpenverse(query) {
  try {
    const url = 'https://api.openverse.org/v1/images/?q=' + encodeURIComponent(query);
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'SignKoBot/1.0 (contact@example.com)'
      }
    });
    console.log('Openverse status:', res.status);
    if (res.ok) {
      const data = await res.json();
      console.log('Results count:', data.result_count, 'items:', (data.results || []).length);
      (data.results || []).slice(0, 3).forEach(r => {
        console.log(' ', r.title, r.url);
      });
    }
  } catch (e) {
    console.error('Error:', e.message);
  }
}

testOpenverse('치과');
