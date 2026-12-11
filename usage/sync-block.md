import { EvaSyncBlock } from "@/components/evangelion/sync/sync-block"
import { syncPreset, useSyncModel, type SyncChannel } from "@/components/evangelion/sync/model"

// what it is for: several signals that should move in step with a reference.
// Each channel's offset is drawn three ways: where it lands on the ± scale
// (EvaPhasePlot), how its wave sits on the reference (EvaScope), and its
// history against the limit (EvaOffsetStrips), with EvaStatTile readouts and
// an EvaStatusPlate, all on one useSyncModel clock.
const channels: SyncChannel[] = [
  { id: "a", label: "LINK 01", target: 9, drift: 8 },
  { id: "b", label: "LINK 02", target: -17, drift: -12, noise: 2 },
  { id: "c", label: "LINK 03", target: 47, drift: 18 },
]

// scripted: every scenario change eases from where the channels are now
<EvaSyncBlock channels={channels} scenario="drifting" duration={6000} threshold={30} />

// by alert level
<EvaSyncBlock {...syncPreset("critical")} />

// controlled: exact offsets in degrees
<EvaSyncBlock channels={channels} offsets={{ a: 2, b: -4, c: 36 }} />

// your own layout from the parts: see the block's source in the code tab
const model = useSyncModel(channels, { scenario: "drifting" })