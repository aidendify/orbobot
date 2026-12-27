// First-load 500s on /clinic: parallel cold starts re-ran GRANT / ALTER ROLE and hit "tuple concurrently updated".
// applyGrants now checks (read-only) whether the app login already has its rights, and skips the writes when it does.
import test from 'node:test';
import assert from 'node:assert/strict';
import { sqlStore, appRoleSql, applyGrants, appGrantsInPlace, isTransient } from '../lib/db.js';

let PGlite = null; try { ({ PGlite } = await import('@electric-sql/pglite')); } catch { /* skipped below */ }
const skip = !PGlite && 'install devDependencies (@electric-sql/pglite)';

test('applyGrants skips catalog writes once the app login already has its rights', { skip }, async () => {
  const pg = new PGlite();
  const log = [];
  const q = async (text, params = []) => { log.push(String(text)); return (await pg.query(text, params)).rows; };
  const owner = sqlStore(q, {}); await owner.init();
  for (const text of appRoleSql('orbobot_app')) await q(text);
  assert.equal(await appGrantsInPlace(q, 'orbobot_app'), false, 'fresh role has no rights yet');
  log.length = 0;
  assert.equal(await applyGrants(q, 'orbobot_app'), true);
  assert.ok(log.some((t) => /^grant /i.test(t.trim())), 'first run grants');
  assert.equal(await appGrantsInPlace(q, 'orbobot_app'), true, 'rights are in place after granting');
  log.length = 0;
  assert.equal(await applyGrants(q, 'orbobot_app'), true);
  assert.equal(log.filter((t) => /^\s*grant /i.test(t)).length, 0, 'later starts do not re-run GRANT');
  await pg.close();
});

test('tuple concurrently updated is retried as a transient catalog conflict', () => {
  assert.equal(isTransient(Object.assign(new Error('tuple concurrently updated'), { code: 'XX000' })), true);
  assert.equal(isTransient(Object.assign(new Error('duplicate key value'), { code: '23505' })), false);
});

test('checkout references use the ORB prefix and old AID references are shown as ORB', async () => {
  const src = await (await import('node:fs/promises')).readFile(new URL('../lib/payments.js', import.meta.url), 'utf8');
  assert.match(src, /const newRef = \(\) => 'ORB'/);
  assert.doesNotMatch(src, /'AID' \+/);
});
