import { EvaPhasePlot } from "@/components/evangelion/sync/phase-plot"
import { useSyncModel } from "@/components/evangelion/sync/model"

// alone: the plot runs its own clock
<EvaPhasePlot channels={channels} scenario="drifting" threshold={30} />

// shared: one model drives several parts
const model = useSyncModel(channels, { scenario })
<EvaPhasePlot model={model} />