import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// Convention (see versions/index.ts): bump the trailing REVISION for a package change
// (`0.2.0:0` -> `0.2.0:1`), keep `other: []`, and keep this migration a no-op. Bump the version
// proper and add a migration node only for a real data migration.
export const current = VersionInfo.of({
  version: '0.2.0:66',
  releaseNotes: {
    en_US:
      "A split and swap release (daemon 0.11.0). Split: several coins in one job, one address or coin per line, sent to one destination or paired one to one, up to 20 coins, with a notice that the coins become linked (design 0034). Finding an address's coins takes seconds with a Shulcrum server set in Nodes under the new “Split lookup Electrum server”, and every coin it lists is checked again on your node; without one, the slow scan now shows its progress and can be cancelled (design 0033). Electrum servers can be given as ssl://host:port, which a StartOS Fulcrum or Shulcrum needs; on the LAN the certificate is checked against the node's Root CA. Swap: the lock's network fee follows the node's estimate, its rate and fee are shown, a hot-wallet lock that waits too long is raised, and a slow lock is flagged (design 0036). No wire change; settings and swap state are kept.",
  },
  migrations: { up: async ({ effects }) => {}, down: IMPOSSIBLE },
})
