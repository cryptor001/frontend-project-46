import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from 'vitest';
import genDiff from '../src/index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);
const readFile = (filename) => fs.readFileSync(getFixturePath(filename), 'utf-8').trim();

test.each([
  ['file1.json', 'file2.json', 'stylish', 'expected_stylish.txt'],
  ['file1.yml', 'file2.yaml', 'stylish', 'expected_stylish.txt'],
  ['file1.json', 'file2.json', 'plain', 'expected_plain.txt'],
  ['file1.yml', 'file2.yaml', 'plain', 'expected_plain.txt'],
  ['file1.json', 'file2.json', 'json', 'expected_json.txt'],
  ['file1.yml', 'file2.yaml', 'json', 'expected_json.txt'],
])('diff (%s, %s) in %s format', (file1, file2, formatName, expectedFile) => {
  const filepath1 = getFixturePath(file1);
  const filepath2 = getFixturePath(file2);
  const expected = readFile(expectedFile);

  expect(genDiff(filepath1, filepath2, formatName)).toEqual(expected);
});

test.each([
  ['file1.json', 'file2.json'],
  ['file1.yml', 'file2.yaml'],
])('default format (%s, %s)', (file1, file2) => {
  const filepath1 = getFixturePath(file1);
  const filepath2 = getFixturePath(file2);
  const expected = readFile('expected_stylish.txt');

  expect(genDiff(filepath1, filepath2)).toEqual(expected);
});
