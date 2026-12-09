import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// Convention (see versions/index.ts): bump the trailing REVISION for a package change
// (`0.2.0:0` -> `0.2.0:1`), keep `other: []`, and keep this migration a no-op. Bump the version
// proper and add a migration node only for a real data migration.
export const current = VersionInfo.of({
  version: '0.2.0:68',
  releaseNotes: {
    en_US:
      'Groundwork for a public split page (daemon 0.12.0), switched off: nothing changes for the operator unless a split token is configured, which this package does not do yet. Built in: a second token that opens only the split calls, short reservations and a cap for public jobs, an Electrum-only address lookup for public callers, a proof-of-work stamp on the public calls that cost work, and rules so a public caller can name only its own pre-fork coins and never sees an internal error. For everyone: a split marker can no longer be named as a coin to split. Settings and swap state are kept.',
  },
  migrations: { up: async ({ effects }) => {}, down: IMPOSSIBLE },
})
