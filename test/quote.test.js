import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const desk = fileURLToPath(new URL('../src/desk.js', import.meta.url));

test('given a code not in the catalogue, when it is quoted, then the code and the valid codes are shown and the command fails', () => {
  const code = 'nosuchtool';

  const result = spawnSync(process.execPath, [desk, 'quote', code, '3'], { encoding: 'utf8' });

  assert.equal(result.stderr, 'Unknown tool: nosuchtool\nTools: breaker, mixer, tower, sander\n');
  assert.equal(result.stdout, '');
  assert.equal(result.status, 1);
});
