import { sdk } from './sdk'

// The node connection is config, not a hard dependency, so the client can also point at an
// external node. A dependency-wired node selection (like electrs) is a planned refinement.
export const dependencies = sdk.Dependencies.of()
