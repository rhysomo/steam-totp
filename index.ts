import { randomUUID } from 'node:crypto';
import { appendFileSync } from 'node:fs';
import { authCode } from './totp.ts';

/** Steam 서버의 현재 시각을 초 단위로 읽습니다. */
async function steamTime(): Promise<number> {
  const response = await fetch('https://api.steampowered.com/ITwoFactorService/QueryTime/v1/', {
    method: 'POST',
    headers: { 'Content-Length': '0' },
  });
  if (!response.ok) throw new Error(`Steam time query failed with HTTP ${response.status}`);

  const body = (await response.json()) as { response: { server_time: string } };
  return Number(body.response.server_time);
}

async function main(): Promise<void> {
  const sharedSecret = (process.env['INPUT_SHARED-SECRET'] ?? '').trim();
  if (sharedSecret.length !== 28 || !sharedSecret.endsWith('=')) {
    throw new Error('shared-secret must be the 28-character Base64 shared_secret of a maFile.');
  }

  // 코드는 Steam 서버의 시각으로 검증되므로, 조회에 실패했을 때만 러너의 시각을 씁니다.
  const time = await steamTime().catch(() => Math.floor(Date.now() / 1000));
  const code = authCode(sharedSecret, time);

  console.log(`::add-mask::${code}`);

  const delimiter = `output-${randomUUID()}`;
  appendFileSync(process.env.GITHUB_OUTPUT!, `code<<${delimiter}\n${code}\n${delimiter}\n`);
}

main().catch((error: unknown) => {
  console.log(`::error::${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
