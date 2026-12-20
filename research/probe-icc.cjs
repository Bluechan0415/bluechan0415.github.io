// One-off probe: report embedded ICC profiles in the raw source images.
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const dir = 'D:/deepseek/flandre/assets/images/raw';
function iccDesc(buf) {
  try {
    if (buf.length < 132) return 'too-short';
    const count = buf.readUInt32BE(128);
    for (let i = 0; i < count; i++) {
      const off = 132 + i * 12;
      const sig = buf.toString('ascii', off, off + 4);
      if (sig === 'desc') {
        const o = buf.readUInt32BE(off + 4);
        const type = buf.toString('ascii', o, o + 4);
        if (type === 'desc') {
          const len = buf.readUInt32BE(o + 8);
          return buf.toString('ascii', o + 12, o + 12 + len - 1);
        }
        if (type === 'mluc') {
          const len = buf.readUInt32BE(o + 20);
          const raw = buf.subarray(o + 28, o + 28 + len);
          const swapped = Buffer.from(raw);
          swapped.swap16();
          return swapped.toString('utf16le').replace(/\0/g, '');
        }
      }
    }
    return 'no-desc';
  } catch (e) { return 'err:' + e.message; }
}
function jpegICC(buf) {
  let i = 2;
  const parts = [];
  let total = 0;
  while (i + 4 <= buf.length) {
    if (buf[i] !== 0xFF) break;
    const marker = buf[i + 1];
    if (marker === 0xDA || marker === 0xD9) break;
    const len = buf.readUInt16BE(i + 2);
    if (marker === 0xE2) {
      const seg = buf.subarray(i + 4, i + 2 + len);
      if (seg.toString('ascii', 0, 12) === 'ICC_PROFILE\0') {
        parts.push(seg.subarray(14));
        total += seg.length - 14;
      }
    }
    i += 2 + len;
  }
  if (!parts.length) return null;
  const out = Buffer.concat(parts, total);
  return { len: out.length, desc: iccDesc(out) };
}
for (const f of fs.readdirSync(dir).sort()) {
  const b = fs.readFileSync(path.join(dir, f));
  if (f.toLowerCase().endsWith('.jpg')) {
    const r = jpegICC(b);
    console.log(f.padEnd(28), r ? `ICC ${r.len}B desc="${r.desc}"` : 'no ICC');
  } else {
    let i = 8; let found = null;
    while (i + 8 <= b.length) {
      const len = b.readUInt32BE(i);
      const type = b.toString('ascii', i + 4, i + 8);
      if (type === 'iCCP') {
        const data = b.subarray(i + 8, i + 8 + len);
        const zero = data.indexOf(0);
        const name = data.toString('latin1', 0, zero);
        try { const raw = zlib.inflateSync(data.subarray(zero + 2)); found = { len: raw.length, desc: iccDesc(raw), name }; }
        catch (e) { found = { err: e.message }; }
      }
      if (type === 'IEND') break;
      i += 12 + len;
    }
    console.log(f.padEnd(28), found ? `iCCP ${found.len}B name="${found.name}" desc="${found.desc}"` : 'no ICC');
  }
}
