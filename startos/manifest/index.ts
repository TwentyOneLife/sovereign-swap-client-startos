import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'sovereign-swap-client',
  title: 'Sovereign Swap',
  license: 'AGPL-3.0-or-later',
  packageRepo: 'https://github.com/TwentyOneLife/sovereign-swap-client-startos',
  upstreamRepo: 'https://github.com/TwentyOneLife/sovereign-swap',
  marketingUrl: 'https://twentyone.life',
  donationUrl: 'https://twentyone.life',
  description: { short, long },
  // `split` holds only the split token file (web design 0004 Decision 8), so the web package can
  // mount it read-only without seeing `main` (the wallet and the operator token).
  volumes: ['main', 'split'],
  images: {
    client: {
      source: { dockerBuild: { dockerfile: 'Dockerfile', workdir: '.' } },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
