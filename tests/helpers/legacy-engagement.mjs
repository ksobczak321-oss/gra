// The restored practical course is optional. Exercise its historical blocking
// invitation policy in an isolated module; the nonblocking default has its own
// tests. No production query parameter or global override is introduced.
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export async function legacyEngagementModule() {
  const directory = await mkdtemp(join(tmpdir(), 'harborlight-legacy-engagement-'));
  try {
    const policy = await readFile(new URL('../../harborlight-v1-learning-policy.js', import.meta.url), 'utf8');
    const availability = 'export const PRACTICAL_TUTORIAL_ENABLED = true;';
    const flag = 'export const PRACTICAL_TUTORIAL_BLOCKS_PROGRESS = false;';
    if (policy.split(availability).length !== 2 || policy.split(flag).length !== 2) {
      throw new Error('Expected one available, nonblocking practical-course policy');
    }
    await writeFile(join(directory, 'policy.mjs'), policy.replace(flag, 'export const PRACTICAL_TUTORIAL_BLOCKS_PROGRESS = true;'));
    const source = await readFile(new URL('../../harborlight-v1-engagement.js', import.meta.url), 'utf8');
    const dependency = /from '\.\/harborlight-v1-learning-policy\.js\?v=frontend-v32-\d+'/;
    if (!dependency.test(source)) throw new Error('Expected the pure practical course policy import');
    await writeFile(join(directory, 'engagement.mjs'), source.replace(dependency, "from './policy.mjs'"));
    return await import(pathToFileURL(join(directory, 'engagement.mjs')).href);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}
