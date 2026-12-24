# Steam TOTP

Generates a Steam Guard TOTP code from a shared secret for workflows that sign in to Steam.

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

| Name            | Description                                                                     |
| --------------- | ------------------------------------------------------------------------------- |
| `shared-secret` | Required. 28-character Base64 Steam Guard shared secret (`shared_secret` field) |

## Outputs

| Name   | Description                           |
| ------ | ------------------------------------- |
| `code` | Steam Guard code valid for 30 seconds |

## Requirements and behavior

- Codes are generated using Steam server time via `ITwoFactorService/QueryTime`, falling back to the runner clock if the request fails.
- Both `shared-secret` and the generated `code` are masked in workflow logs.
- Codes rotate every 30 seconds; run this step immediately before the step that consumes `code`.

> Anyone with `shared-secret` can generate valid Steam Guard codes. Use a dedicated Steam account restricted to build uploads.

## License

[MIT](LICENSE)
