# Steam TOTP

Steam Guard 공유 비밀값으로 인증 코드를 만듭니다. 워크플로에서 Steam에 로그인할 때 씁니다.

의존성이 없고 빌드 단계도 없습니다. 러너가 실행하는 코드는 이 저장소의 [`index.ts`](index.ts)와 [`totp.ts`](totp.ts) 두 파일이 전부입니다.

## 사용법

```yaml
deploy-steam:
  runs-on: ubuntu-latest
  steps:
    - uses: rhysomo/steam-totp@v1
      id: totp
      with:
        shared-secret: ${{ secrets.STEAM_SHARED_SECRET }}

    - uses: game-ci/steam-deploy@v3
      with:
        username: ${{ secrets.STEAM_USERNAME }}
        password: ${{ secrets.STEAM_PASSWORD }}
        totp: ${{ steps.totp.outputs.code }}
        appId: 1234560
        rootPath: build
        depot1Path: StandaloneWindows64
```

## 입력값

| 이름            | 설명                                                             |
| --------------- | ---------------------------------------------------------------- |
| `shared-secret` | Steam Guard 공유 비밀값 (Base64). maFile의 `shared_secret`입니다 |

## 출력값

| 이름   | 설명                       |
| ------ | -------------------------- |
| `code` | 30초 동안 유효한 인증 코드 |

## 요구 사항 및 동작

- 러너의 Node 24가 TypeScript 파일을 그대로 실행합니다. `node24` 액션을 지원하는 러너가 필요합니다.
- 코드는 Steam 서버의 시각으로 계산합니다. 시각 조회에 실패했을 때만 러너의 시계를 씁니다.
- 만든 코드는 로그에서 가려집니다.
- 코드는 30초 구간마다 바뀌므로, 코드를 쓰는 스텝 바로 앞에서 만들어 주세요.

> 공유 비밀값이 있으면 인증 코드를 계속 만들 수 있습니다. 빌드 업로드 권한만 가진 전용 Steam 계정의 값을 쓰기를 권장합니다.

## 라이선스

[MIT](LICENSE)
