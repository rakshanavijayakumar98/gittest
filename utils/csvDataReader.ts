import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function readTestDataCsv(fileName: string) {
  const filePath = path.resolve(__dirname, '../TestData', fileName);
  const content = fs.readFileSync(filePath, 'utf8').trim();
  const [headerLine, ...rows] = content.split(/\r?\n/);
  const headers = headerLine.split(',');

  return rows.map((row) => {
    const values = row.split(',');
    return headers.reduce<Record<string, string>>((acc, header, index) => {
      acc[header] = values[index] ?? '';
      return acc;
    }, {});
  });
}
