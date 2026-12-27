import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { it, expect } from 'vitest';
import { syncArtifacts } from '../../../scripts/artifacts';

it('checks without writing and preserves unchanged binary artifacts', () => {
  const root = mkdtempSync(join(tmpdir(), 'policy-'));
  try {
    const files = new Map<string, Buffer | string>([['a/file', Buffer.from([0, 255])], ['b', '政策']]);
    expect(syncArtifacts(root, files, true)).toEqual(['a/file', 'b']);
    expect(existsSync(join(root, 'a'))).toBe(false);
    syncArtifacts(root, files, false);
    const target = join(root, 'a/file');
    const inode = statSync(target).ino;
    files.set('b', '更新');
    expect(syncArtifacts(root, files, true)).toEqual(['b']);
    expect(readFileSync(join(root, 'b'), 'utf8')).toBe('政策');
    expect(syncArtifacts(root, files, false)).toEqual(['b']);
    expect(statSync(target).ino).toBe(inode);
    expect(syncArtifacts(root, files, true)).toEqual([]);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
