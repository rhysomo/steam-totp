import { createHmac } from 'node:crypto';

const alphabet = '23456789BCDFGHJKMNPQRTVWXY';

/** Steam Guard 인증 코드를 만듭니다. `sharedSecret`은 Base64, `time`은 초 단위 유닉스 시각입니다. */
export function authCode(sharedSecret: string, time: number): string {
  const counter = Buffer.alloc(8);
  counter.writeUInt32BE(Math.floor(time / 30), 4);

  const digest = createHmac('sha1', Buffer.from(sharedSecret, 'base64')).update(counter).digest();
  let value = digest.readUInt32BE(digest[19]! & 0x0f) & 0x7fffffff;

  let code = '';
  for (let index = 0; index < 5; index += 1) {
    code += alphabet[value % alphabet.length];
    value = Math.floor(value / alphabet.length);
  }

  return code;
}
