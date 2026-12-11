import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createSessionToken,
  extractBearerToken,
  hashPasswordScrypt,
  revokeSessionToken,
  timingSafeEqualStrings,
  verifyAdminPassword,
  verifyScryptHash,
  verifySessionToken,
} from './auth';

test('verifyAdminPassword checks against process.env.ADMIN_PASSWORD safely', () => {
  const previous = process.env.ADMIN_PASSWORD;
  process.env.ADMIN_PASSWORD = 'SecretTestPassword_123';
  try {
    assert.equal(verifyAdminPassword('SecretTestPassword_123'), true);
    assert.equal(verifyAdminPassword('WrongPassword'), false);
    assert.equal(verifyAdminPassword(''), false);
  } finally {
    if (previous === undefined) {
      delete process.env.ADMIN_PASSWORD;
    } else {
      process.env.ADMIN_PASSWORD = previous;
    }
  }
});

test('scrypt password hashing and verification works reliably', () => {
  const record = hashPasswordScrypt('MyStrongPass_2026');
  assert.equal(verifyScryptHash('MyStrongPass_2026', record), true);
  assert.equal(verifyScryptHash('AnotherPass', record), false);
});

test('session tokens sign, verify, expire, and revoke cleanly', () => {
  const now = 1_700_000_000_000;
  const token = createSessionToken(now);
  assert.equal(verifySessionToken(token, now + 1000), true);
  assert.equal(verifySessionToken(token, now + 9 * 60 * 60 * 1000), false);
  assert.equal(verifySessionToken(`${token}tampered`, now + 1000), false);

  revokeSessionToken(token);
  assert.equal(verifySessionToken(token, now + 1000), false);
});

test('extractBearerToken parses Authorization header properly', () => {
  assert.equal(extractBearerToken('Bearer abc.def'), 'abc.def');
  assert.equal(extractBearerToken('Basic xyz'), null);
  assert.equal(extractBearerToken(undefined), null);
});

test('timingSafeEqualStrings handles differing lengths accurately', () => {
  assert.equal(timingSafeEqualStrings('alpha', 'alpha'), true);
  assert.equal(timingSafeEqualStrings('alpha', 'alpha-longer'), false);
});
