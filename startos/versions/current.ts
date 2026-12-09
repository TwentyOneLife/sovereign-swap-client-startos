import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// Convention (see versions/index.ts): bump the trailing REVISION for a package change
// (`0.2.0:0` -> `0.2.0:1`), keep `other: []`, and keep this migration a no-op. Bump the version
// proper and add a migration node only for a real data migration.
export const current = VersionInfo.of({
  version: '0.2.0:69',
  releaseNotes: {
    en_US:
      'Prepares the public split page: a new storage volume, split, holds a second token that opens only the split calls. The daemon creates it on first start. Nothing uses it yet: the web package reads it only once it is switched to live mode, which is a later release. Your wallet, settings and swaps are not touched, and both volumes are in the backup.',
  },
  migrations: { up: async ({ effects }) => {}, down: IMPOSSIBLE },
})
