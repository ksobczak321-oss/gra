import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Exercise the actual isolated UI helpers without starting the game or using
// Firebase. This section intentionally has no access to storage or the network.
const source = readFileSync(new URL('../harborlight-v1-play.js', import.meta.url), 'utf8');
const startMarker = '/* ADMIN2_TEMPORARY_HEART_BEGIN */';
const endMarker = '/* ADMIN2_TEMPORARY_HEART_END */';
const start = source.indexOf(startMarker);
const end = source.indexOf(endMarker, start + startMarker.length);
assert.ok(start >= 0 && end > start, 'The temporary UI helper section must be present.');
const context = vm.createContext({});
for (const name of ['fetch', 'localStorage', 'sessionStorage', 'XMLHttpRequest']) {
  Object.defineProperty(context, name, {
    get() { throw new Error(`Temporary message must not access ${name}.`); }
  });
}
const { eligible, mount, expiresAt } = new vm.Script(
  source.slice(start + startMarker.length, end) +
  '\n;({ eligible: temporaryAdmin2HeartEligible, mount: mountAdmin2TemporaryHeart, expiresAt: ADMIN2_TEMPORARY_HEART_EXPIRES_AT });'
).runInContext(context);

const cloud = Object.freeze({ enabled: true, preprod: true, projectId: 'harborlight-dev', local: false });
const account = Object.freeze({ uid: 'dev-admin2', login: 'admin2' });
const now = Date.parse('2026-12-15T16:44:02Z');

test('the temporary message is eligible only for authenticated PRE-PROD admin2', () => {
  assert.equal(eligible({ cloud, account, now }), true);
  for (const candidate of [null, undefined, {}, { login: 'admin2' },
    { uid: 'dev-admin1', login: 'admin2' }, { uid: 'dev-admin3' },
    { uid: 'admin2' }, { uid: 'dev-admin2-extra' }]) {
    assert.equal(eligible({ cloud, account: candidate, now }), false);
  }
});

test('local DEV, public preview, production and inactive cloud never receive the message', () => {
  for (const candidate of [null, undefined, {},
    { ...cloud, enabled: false }, { ...cloud, enabled: 'true' },
    { ...cloud, preprod: false }, { ...cloud, preprod: 'true' },
    { ...cloud, local: true },
    { ...cloud, projectId: 'harborlight-prod' },
    { ...cloud, projectId: 'harborlight-local-dev' },
    { ...cloud, projectId: undefined }]) {
    assert.equal(eligible({ cloud: candidate, account, now }), false);
  }
});

test('the temporary activation ends at its absolute deadline, even after a later login', () => {
  assert.equal(expiresAt, Date.parse('2026-12-16T16:44:02Z'));
  assert.equal(eligible({ cloud, account, now: expiresAt - 1 }), true);
  assert.equal(eligible({ cloud, account, now: expiresAt }), false);
  assert.equal(eligible({ cloud, account, now: expiresAt + 1 }), false);
  assert.equal(eligible({ cloud, account, now: expiresAt + 30 * 86400000 }), false);
});

test('invalid clocks fail closed without coercion', () => {
  for (const value of [undefined, null, NaN, Infinity, -Infinity, 0, -1, String(now), new Date(now), () => now]) {
    assert.equal(eligible({ cloud, account, now: value }), false);
  }
});

test('ineligible accounts cannot mount DOM or schedule work', () => {
  const root = new Proxy({}, { get() { throw new Error('Ineligible account must not access the DOM.'); } });
  const schedule = () => { throw new Error('Ineligible account must not schedule UI work.'); };
  for (const candidate of [{ uid: 'dev-admin1' }, { uid: 'dev-admin3' }, null]) {
    assert.equal(mount({ cloud, account: candidate, root, now: () => now, schedule }), null);
  }
  assert.equal(mount({ cloud, account, root, now: () => expiresAt, schedule }), null);
  assert.equal(mount({ cloud: { ...cloud, projectId: 'harborlight-prod' }, account, root, now: () => now, schedule }), null);
});
