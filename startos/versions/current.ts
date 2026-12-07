import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// Convention (see versions/index.ts): bump the trailing REVISION for a package change
// (`0.2.0:0` -> `0.2.0:1`), keep `other: []`, and keep this migration a no-op. Bump the version
// proper and add a migration node only for a real data migration.
export const current = VersionInfo.of({
  version: '0.2.0:65',
  releaseNotes: {
    en_US:
      "A split-service release (daemon 0.10.0). The marker, the small BTC (Blake2b) coin that makes a split impossible to replay on BTC (SHA256), is now spent into the network fee instead of being returned as change (design 0035). A split has two outputs, your coin's value and the 0.5% service fee, and the marker pays the network fee first: you pay only the part it does not cover, usually nothing. The Build step says who pays it. No marker change means no output of ours links one user's split to the next. No new settings and no wire change; existing installs keep their password, their swap state and their marker pool.",
  },
  migrations: { up: async ({ effects }) => {}, down: IMPOSSIBLE },
})
