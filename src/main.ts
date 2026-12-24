import * as core from '@actions/core';
import { authCode } from './totp.js';

async function main(): Promise<void> {
  const sharedSecret = core.getInput('shared-secret', { required: true });
  core.setSecret(sharedSecret);

  if (sharedSecret.length !== 28 || !sharedSecret.endsWith('=')) {
    throw new Error('Invalid shared-secret: expected a 28-character Base64 string.');
  }

  // Use Steam server time to match Steam validation; fall back to local time on failure.
  const time = await steamTime().catch(() => Math.floor(Date.now() / 1000));
  const code = authCode(sharedSecret, time);

  core.setSecret(code);
  core.setOutput('code', code);
}

async function steamTime(): Promise<number> {
  const response = await fetch('https://api.steampowered.com/ITwoFactorService/QueryTime/v1/', {
    method: 'POST',
    headers: { 'Content-Length': '0' },
  });
  if (!response.ok) throw new Error(`Steam time query failed with HTTP ${response.status}.`);

  const body = (await response.json()) as { response: { server_time: string } };
  return Number(body.response.server_time);
}

main().catch((error: unknown) => core.setFailed(error instanceof Error ? error : String(error)));
