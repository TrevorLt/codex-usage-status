# Codex Usage Status v0.1.5

This maintenance release improves badge readability, reset safety, and macOS startup reliability.

- Refined Double Ring and Large Readout badges, credit/expiry states, reset animations, and three-digit optical centering.
- Strengthened account-scoped reset retry protection and expiry handling. Failed cleanup is now visible and preserves the same safe retry record.
- Reloads changed login-item profiles and restores the previous profile if activation fails.
- Improved native-architecture startup, installation migration, and package architecture/version checks.
- Release versions now come from the tag or explicit manual input and must match package.json. Local builds use package.json by default.
- Expanded native integration, rendering, and packaging regression tests; removed unused code and refreshed documentation/media.

## Downloads

- Apple Silicon: `CodexUsageStatus-0.1.5-macos-arm64.dmg` or `.zip`
- Intel: `CodexUsageStatus-0.1.5-macos-x86_64.dmg` or `.zip`
- Verify downloads with `SHA256SUMS.txt`.

The apps are ad-hoc signed, not Developer ID signed or notarized. macOS Gatekeeper may warn when opening downloaded apps. Intel artifacts are cross-built and structurally verified on Apple Silicon; they have not been tested on physical Intel hardware.
