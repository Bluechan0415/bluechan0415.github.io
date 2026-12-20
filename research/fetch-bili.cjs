const fs = require('node:fs');
(async () => {
  const r = await fetch('https://wiki.biligame.com/blhx/%E5%BC%97%E5%85%B0%E5%BE%B7%E5%B0%94', {
    headers: { 'User-Agent': 'Mozilla/5.0' },
  });
  console.log('status', r.status);
  const t = await r.text();
  fs.writeFileSync('D:/deepseek/flandre/research/bili.html', t);
  const urls = [...new Set(t.match(/https:\/\/patchwiki\.biligame\.com\/images\/blhx\/[^"'<> ]+/g) || [])];
  console.log('image urls:', urls.length);
  console.log(urls.slice(0, 120).join('\n'));
})().catch((e) => { console.error(e); process.exit(1); });
