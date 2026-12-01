// Isolated blocking legacy-course policy for Node-generated browser worlds.
// This preload is never imported by product code or a default-experience test.
// The restored course is available by default without blocking progression.
// Change only the blocking declaration, as the browser fixture does, before
// model import; never edit an existing world, campaign, progress or reward.
import { registerHooks } from 'node:module';

const availability = 'export const PRACTICAL_TUTORIAL_ENABLED = true;';
const declaration = 'export const PRACTICAL_TUTORIAL_BLOCKS_PROGRESS = false;';
registerHooks({
  load(url, context, nextLoad) {
    const loaded = nextLoad(url, context);
    const parsed = new URL(url);
    if (parsed.protocol !== 'file:' || !parsed.pathname.endsWith('/harborlight-v1-learning-policy.js')) return loaded;
    const source = typeof loaded.source === 'string' ? loaded.source : Buffer.from(loaded.source).toString('utf8');
    if (source.split(availability).length !== 2 || source.split(declaration).length !== 2) {
      throw new Error('Expected one available, nonblocking practical-course fixture policy');
    }
    return { ...loaded, source: source.replace(declaration, 'export const PRACTICAL_TUTORIAL_BLOCKS_PROGRESS = true;') };
  }
});
