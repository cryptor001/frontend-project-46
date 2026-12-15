import fs from 'node:fs';
import path from 'node:path';
import parse from './parsers.js';

const getFixturePath = (filepath) => path.resolve(process.cwd(), filepath);
const getFormat = (filepath) => path.extname(filepath).slice(1);

const readFile = (filepath) => {
  const fullPath = getFixturePath(filepath);
  const content = fs.readFileSync(fullPath, 'utf-8');
  return parse(content, getFormat(filepath));
};

const genDiff = (filepath1, filepath2) => {
  const data1 = readFile(filepath1);
  const data2 = readFile(filepath2);

  return '';
};

export default genDiff;
