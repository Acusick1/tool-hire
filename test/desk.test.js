import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

test('given the catalogue, when the tool list is printed, then it ends with the kinds of tool and the items held', () => {
  const desk = new URL('../src/desk.js', import.meta.url).pathname;

  const output = execFileSync('node', [desk, 'list'], { encoding: 'utf8' });

  assert.equal(output.trimEnd().split('\n').at(-1), '4 tools, 8 items');
});
