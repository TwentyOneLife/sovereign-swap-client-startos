import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// Convention (see versions/index.ts): bump the trailing REVISION for a package change
// (`0.2.0:0` -> `0.2.0:1`), keep `other: []`, and keep this migration a no-op. Bump the version
// proper and add a migration node only for a real data migration.
export const current = VersionInfo.of({
  version: '0.2.0:67',
  releaseNotes: {
    en_US:
      "A security patch release (daemon 0.11.1). Updates two libraries with published advisories: the JSON parser, which could crash on a crafted request (serde_json, RUSTSEC-2026-0650), and an elliptic-curve library with an arithmetic bug on AVX-512 processors (curve25519-dalek, RUSTSEC-2026-0620). No behaviour change; settings and swap state are kept.",
  },
  migrations: { up: async ({ effects }) => {}, down: IMPOSSIBLE },
})
