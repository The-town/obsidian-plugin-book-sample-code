import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const pluginsDir = path.join(root, 'plugins');

const external = [
  'obsidian',
  'electron',
  '@codemirror/autocomplete',
  '@codemirror/collab',
  '@codemirror/commands',
  '@codemirror/language',
  '@codemirror/lint',
  '@codemirror/search',
  '@codemirror/state',
  '@codemirror/view',
  '@lezer/common',
  '@lezer/highlight',
  '@lezer/lr',
];

const dirs = fs
  .readdirSync(pluginsDir)
  .filter((name) => fs.existsSync(path.join(pluginsDir, name, 'main.ts')))
  .sort();

for (const dir of dirs) {
  const base = path.join(pluginsDir, dir);
  await esbuild.build({
    entryPoints: [path.join(base, 'main.ts')],
    bundle: true,
    external,
    format: 'cjs',
    target: 'es2018',
    logLevel: 'info',
    treeShaking: true,
    outfile: path.join(base, 'main.js'),
  });
}
