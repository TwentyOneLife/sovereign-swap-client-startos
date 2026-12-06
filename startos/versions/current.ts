import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

// Convention (see versions/index.ts): bump the trailing REVISION for a package change
// (`0.2.0:0` -> `0.2.0:1`), keep `other: []`, and keep this migration a no-op. Bump the version
// proper and add a migration node only for a real data migration.
export const current = VersionInfo.of({
  version: '0.2.0:63',
  releaseNotes: {
    en_US:
      'A split-service and signing release (daemon 0.9.0). The Split tab, which separates a coin from before the fork so it can never be replayed between BTC (SHA256) and BTC (Blake2b), is now safer to use: Check takes a specific coin as txid:vout and refuses a txid without its output number instead of guessing (#338); the network fee follows the node\'s own estimate instead of a fixed floor (#339); a coin too small to clear the dust limit is refused at Build with the minimum it needs (#340); every field shows its own green or red frame with the reason, and Build stays off until all of them pass (#342); an unsubmitted split can be cancelled, which frees its marker at once, and the marker supply is shown (#341); a Chain status card shows each chain\'s height, time since the last block and mempool size, so a slow BTC (Blake2b) block is visible rather than looking like a broken service (#344). With a hot funding wallet the node signs its own split input; with a cold wallet it co-signs (#320, #322). Funding PSBTs can be shown as an animated UR QR code and scanned back with the camera, for air-gapped signers (#316, #328, #329); the funding view checks a coin for replay before you sign (#315, #318). For takers: a stalled maker chain is detected before you lock (#327), claims show a progress stepper (#326), offers can be filtered (#325), the effective confirmation depth is shown (#324), and the reference rate can be fetched live (#332). Silent offers drop off the market within about an hour (#331), and an SPV proof endpoint is added (#333). Background tabs no longer poll the node (#343). No new settings and no wire change; existing installs keep their password, their swap state, and their current behaviour on every default.',
  },
  migrations: { up: async ({ effects }) => {}, down: IMPOSSIBLE },
})
