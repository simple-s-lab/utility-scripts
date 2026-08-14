import { strict as assert } from 'node:assert';
import { parseTokens } from './parser.js';

const input = 'Hello, world! 123 test-case.';
const expected = ['Hello', 'world', '123', 'test', 'case'];

assert.deepEqual(parseTokens(input), expected);

console.log('String parser verification passed!');