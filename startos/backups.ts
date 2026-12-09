import { sdk } from './sdk'

// The event store is ephemeral by design (events carry a time-to-live), so there is nothing durable
// to protect; back up the volume's non-store contents only. The split token is backed up too, so a
// restore keeps the token the web front already holds.
export const { createBackup, restoreInit } = sdk.setupBackups(
  async ({ effects }) =>
    sdk.Backups.ofVolumes('main', 'split').setOptions({ exclude: ['/events'] }),
)
