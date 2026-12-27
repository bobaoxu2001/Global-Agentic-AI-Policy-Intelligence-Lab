import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

type Content = string | Buffer;

// Check and publish use the same bytes. Stage each file on its own volume so
// readers see a complete previous or next version even if writing fails.
export function syncArtifacts(root: string, files: ReadonlyMap<string, Content>, checkOnly: boolean) {
  const stale: string[] = [];
  for (const [name, content] of files) {
    const target = join(root, name);
    const bytes = typeof content === 'string' ? Buffer.from(content) : content;
    if (existsSync(target) && readFileSync(target).equals(bytes)) continue;
    stale.push(name);
    if (checkOnly) continue;
    const parent = dirname(target);
    mkdirSync(parent, { recursive: true });
    const staging = mkdtempSync(join(parent, '.artifact-'));
    try {
      const temp = join(staging, 'next');
      writeFileSync(temp, bytes);
      renameSync(temp, target);
    } finally {
      rmSync(staging, { recursive: true, force: true });
    }
  }
  return stale;
}

export function publishArtifacts(label: string, files: ReadonlyMap<string, Content>) {
  const checkOnly = process.argv.includes('--check');
  const stale = syncArtifacts(process.cwd(), files, checkOnly);
  if (checkOnly && stale.length) {
    for (const name of stale) console.error(`[${label}] stale: ${name}`);
    process.exitCode = 1;
  } else {
    console.log(`[${label}] OK — ${stale.length} updated, ${files.size} checked`);
  }
}
