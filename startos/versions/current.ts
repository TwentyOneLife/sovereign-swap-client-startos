import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// Convention (see versions/index.ts): bump the trailing REVISION for a package change
// (`0.2.0:0` -> `0.2.0:1`), keep `other: []`, and keep this migration a no-op. Bump the version
// proper and add a migration node only for a real data migration.
export const current = VersionInfo.of({
  version: '0.2.0:64',
  releaseNotes: {
    en_US:
      'Rebuilt on the current StartOS packaging SDK (start-sdk 4.1.0, requires StartOS 0.4.2 or newer). The swap client itself is unchanged (daemon 0.9.0): your password, settings and swap state are kept. The new SDK clears the security advisories in the packaging toolchain and fixes a slow memory growth in health checks. Settings left unused by older versions, if any, are removed from the config file.',
  },
  migrations: { up: async ({ effects }) => {}, down: IMPOSSIBLE },
})
