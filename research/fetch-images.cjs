const fs = require('node:fs');
const path = require('node:path');

const outDir = 'D:/deepseek/flandre/assets/images/raw';
fs.mkdirSync(outDir, { recursive: true });

const headers = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
  Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
};

const jobs = [
  // Pixiv originals (need Pixiv referer)
  { name: 'fan-yu_hydra.jpg', url: 'https://i.pximg.net/img-original/img/2026/07/06/03/19/38/146873472_p0.jpg', referer: 'https://www.pixiv.net/', post: 11804153, artist: 'yu_hydra' },
  { name: 'fan-shishiria.png', url: 'https://i.pximg.net/img-original/img/2024/04/27/18/43/29/118204981_p0.png', referer: 'https://www.pixiv.net/', post: 9120113, artist: 'shishiria' },
  { name: 'fan-tokeitaku.jpg', url: 'https://i.pximg.net/img-original/img/2024/10/11/21/19/57/123236618_p0.jpg', referer: 'https://www.pixiv.net/', post: 8276684, artist: 'tokeitaku' },
  { name: 'fan-nayqws.png', url: 'https://i.pximg.net/img-original/img/2024/01/17/15/36/28/115243409_p0.png', referer: 'https://www.pixiv.net/', post: 7182422, artist: 'nayqws' },
  { name: 'fan-tsuri_pi.jpg', url: 'https://i.pximg.net/img-original/img/2024/01/12/22/06/03/115110936_p0.jpg', referer: 'https://www.pixiv.net/', post: 7092678, artist: 'tsuri_pi' },
  { name: 'fan-lump_saury.png', url: 'https://i.pximg.net/img-original/img/2023/12/24/19/59/49/114506779_p0.png', referer: 'https://www.pixiv.net/', post: 7015487, artist: 'lump_saury' },
  { name: 'fan-negiunko_sarada.png', url: 'https://i.pximg.net/img-original/img/2026/09/23/13/08/19/150007149_p6.png', referer: 'https://www.pixiv.net/', post: 12464881, artist: 'negiunko_sarada' },
  { name: 'fan-winterfall.png', url: 'https://i.pximg.net/img-original/img/2023/11/29/11/49/35/113802566_p0.png', referer: 'https://www.pixiv.net/', post: 8428154, artist: 'winterfall_(artenh)' },
  { name: 'fan-busaikusu.jpg', url: 'https://i.pximg.net/img-original/img/2025/05/24/10/10/09/130744844_p0.jpg', referer: 'https://www.pixiv.net/', post: 9354895, artist: 'busaikusu_(boosykes)' },
  // Twitter media
  { name: 'fan-zzo.jpg', url: 'https://pbs.twimg.com/media/F5yKryva8AA8BY6.jpg?name=orig', post: 6689963, artist: 'zzo_(chorizzzzo)' },
  { name: 'fan-uguhei.jpg', url: 'https://pbs.twimg.com/media/F48HPS1bIAA1cLo.jpg?name=orig', post: 6680840, artist: 'uguhei' },
  { name: 'official-namyo-concept.jpg', url: 'https://pbs.twimg.com/media/F04-r7kaMAEfMtA.jpg?name=orig', post: 6489328, artist: 'NAM YO' },
  { name: 'official-skin-1.jpg', url: 'https://pbs.twimg.com/media/GB35VQkbIAAuYnM.jpg?name=orig', artist: 'NAM YO' },
  { name: 'official-skin-2.jpg', url: 'https://pbs.twimg.com/media/GB35VRBaUAAg7q3.jpg?name=orig', artist: 'NAM YO' },
  { name: 'official-keyvisual.jpg', url: 'https://pbs.twimg.com/media/F0bSQJXaYAAygJb.jpg?name=orig', artist: 'NAM YO' },
  { name: 'official-rigging.jpg', url: 'https://pbs.twimg.com/media/F0fvig7aMAAZB0W.jpg?name=orig', artist: 'NAM YO' },
  { name: 'official-expressions.png', url: 'https://pbs.twimg.com/media/F0fvicVakAIWZvp.png?name=orig', artist: 'NAM YO' },
  { name: 'official-debut-square.jpg', url: 'https://pbs.twimg.com/media/F0fvihZakAAFUad.jpg?name=orig', artist: 'NAM YO' },
  // Already-known Bilibili / Moegirl official art
  { name: 'official-base-bili.jpg', url: 'https://patchwiki.biligame.com/images/blhx/b/b2/0jdmzfq9y0uaoaesncp9lkoyi36en8a.jpg', referer: 'https://wiki.biligame.com/' },
  { name: 'official-skin-bili.jpg', url: 'https://patchwiki.biligame.com/images/blhx/0/04/s20nuduvpeo6c2ejoi5se8d9d1u5sfo.jpg', referer: 'https://wiki.biligame.com/' },
  { name: 'official-base-hi.jpg', url: 'https://storage.moegirl.org.cn/moegirl/commons/2/20/BLHX_Flandre.jpg', referer: 'https://commons.moegirl.org.cn/' },
];

async function download(job) {
  const dest = path.join(outDir, job.name);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 50_000) {
    return { ...job, status: 'cached', bytes: fs.statSync(dest).size };
  }
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(job.url, {
        headers: { ...headers, ...(job.referer ? { Referer: job.referer } : {}) },
        redirect: 'follow',
      });
      const type = res.headers.get('content-type') || '';
      if (!res.ok || !type.startsWith('image/')) {
        throw new Error(`HTTP ${res.status} ${type}`);
      }
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 20_000) throw new Error(`too small: ${buf.length}`);
      fs.writeFileSync(dest, buf);
      return { ...job, status: 'ok', bytes: buf.length, type };
    } catch (err) {
      if (attempt === 3) return { ...job, status: 'failed', error: String(err) };
      await new Promise((r) => setTimeout(r, 800 * attempt));
    }
  }
}

(async () => {
  const results = await Promise.all(jobs.map(download));
  const summary = results.map((r) => `${r.status.padEnd(7)} ${r.name.padEnd(28)} ${r.bytes || 0}${r.error ? ' ' + r.error : ''}`);
  console.log(summary.join('\n'));
  fs.writeFileSync('D:/deepseek/flandre/research/download-results.json', JSON.stringify(results, null, 2));
  const failed = results.filter((r) => r.status === 'failed');
  console.log(`\nDownloaded/cached: ${results.length - failed.length}/${results.length}`);
  if (failed.length) process.exitCode = 2;
})();
