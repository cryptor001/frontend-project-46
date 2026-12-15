#!/usr/bin/env node
import { parseArgs } from 'node:util';
import genDiff from '../src/index.js';

const { values, positionals } = parseArgs({
  options: {
    format: {
      type: 'string',
      short: 'f',
      default: 'stylish',
    },
    help: {
      type: 'boolean',
      short: 'h',
    },
  },
  allowPositionals: true,
  strict: false,
});

if (values.help) {
  console.log(`Usage: gendiff [options] <filepath1> <filepath2>

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -f, --format <type>  output format (default: "stylish")
  -h, --help           display help for command`);
  process.exit(0);
}

const [filepath1, filepath2] = positionals;

if (filepath1 && filepath2) {
  console.log(genDiff(filepath1, filepath2, values.format));
}
