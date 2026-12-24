import assert from 'node:assert/strict';
import { test } from 'node:test';
import { authCode } from './totp.ts';

test('steam-totp 패키지와 같은 코드를 만든다', () => {
  assert.equal(authCode('ajaAo1u5desqHNM408MgONoEIas=', 3732167038), 'Q3WJN');
  assert.equal(authCode('VRAYKdz9bQdUmVPrH/uCGAeF12Q=', 1884048046), 'NVWTV');
  assert.equal(authCode('vxsixbEuPT4zo+mwmb0JHFX9FUo=', 1628239219), 'WB2NQ');
});

test('30초 구간 안에서는 같은 코드다', () => {
  const secret = 'ajaAo1u5desqHNM408MgONoEIas=';

  assert.equal(authCode(secret, 1800000000), authCode(secret, 1800000029));
  assert.notEqual(authCode(secret, 1800000000), authCode(secret, 1800000030));
});
