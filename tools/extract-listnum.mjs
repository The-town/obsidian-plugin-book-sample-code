import fs from 'node:fs';
import path from 'node:path';

const [, , sourceArg, outArg] = process.argv;

if (!sourceArg || !outArg) {
  console.error('usage: node tools/extract-listnum.mjs <source.re> <output-dir>');
  process.exit(1);
}

const sourcePath = path.resolve(sourceArg);
const outDir = path.resolve(outArg);
const text = fs.readFileSync(sourcePath, 'utf8');
const lines = text.split(/\r?\n/);
const opener = /^\/\/listnum\[([^\]]+)\]\[([^\]]+)\]\[([^\]]+)\]\{$/;

let count = 0;
for (let i = 0; i < lines.length; i++) {
  const match = lines[i].match(opener);
  if (!match) {
    continue;
  }

  const [, id, filename] = match;
  const body = [];
  i++;
  while (i < lines.length && lines[i] !== '//}') {
    body.push(lines[i]);
    i++;
  }
  if (i >= lines.length) {
    console.error(`unclosed listnum: ${id}`);
    process.exit(1);
  }

  const destDir = path.join(outDir, id);
  fs.mkdirSync(destDir, { recursive: true });
  fs.writeFileSync(path.join(destDir, filename), body.join('\n') + '\n', 'utf8');
  count++;
  console.log(`${id}/${filename}`);
}

console.log(`${count} listings -> ${outDir}`);
