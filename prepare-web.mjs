import { copyFile, mkdir, access } from 'node:fs/promises';
import { constants } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const sourceHtml = resolve(root, 'src/index.html');
const outputHtml = resolve(root, 'www/index.html');
const xlsxSource = resolve(root, 'node_modules/xlsx/dist/xlsx.full.min.js');
const vendorDir = resolve(root, 'www/vendor');
const xlsxOutput = resolve(vendorDir, 'xlsx.full.min.js');

await mkdir(vendorDir, { recursive: true });
await copyFile(sourceHtml, outputHtml);
try {
  await access(xlsxSource, constants.R_OK);
  await copyFile(xlsxSource, xlsxOutput);
  console.log('Fichier Excel local préparé.');
} catch {
  throw new Error('La bibliothèque xlsx est absente. Exécute d’abord « npm install ».');
}
console.log('Interface NOTESTAT copiée dans www/.');
