# Steam TOTP

Generates a Steam Guard code from a shared secret. Intended for workflows that sign in to Steam.

## Usage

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

## Inputs

| Name            | Description                                                               |
| --------------- | ------------------------------------------------------------------------- |
| `shared-secret` | Steam Guard shared secret (Base64). The `shared_secret` value of a maFile |

## Outputs

| Name   | Description                            |
| ------ | -------------------------------------- |
| `code` | Steam Guard code, valid for 30 seconds |

## Requirements and behavior

- The code is computed from the time of the Steam servers. The runner's clock is used only when the time query fails.
- The generated code is masked in the logs.
- The code changes every 30 seconds, so generate it right before the step that uses it.

> Anyone with the shared secret can keep generating codes. Use the secret of a dedicated Steam account that is only allowed to upload builds.

## License

[MIT](LICENSE)
