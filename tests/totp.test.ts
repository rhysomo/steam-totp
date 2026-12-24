import { describe, expect, it } from 'vitest';
import { authCode } from '../src/totp.js';

describe('authCode', () => {
  it('matches reference steam-totp test vectors', () => {
    expect(authCode('ajaAo1u5desqHNM408MgONoEIas=', 3732167038)).toBe('Q3WJN');
    expect(authCode('VRAYKdz9bQdUmVPrH/uCGAeF12Q=', 1884048046)).toBe('NVWTV');
    expect(authCode('vxsixbEuPT4zo+mwmb0JHFX9FUo=', 1628239219)).toBe('WB2NQ');
  });

  it('produces the same code within a 30-second window', () => {
    const secret = 'ajaAo1u5desqHNM408MgONoEIas=';

    expect(authCode(secret, 1800000000)).toBe(authCode(secret, 1800000029));
    expect(authCode(secret, 1800000000)).not.toBe(authCode(secret, 1800000030));
  });
});
