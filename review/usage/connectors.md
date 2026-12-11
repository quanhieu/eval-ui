import { EvaConnectors, connectorsPreset } from "@/components/evangelion/connectors"

const [seated, setSeated] = useState(() => connectorsPreset("critical"))
const [sweep, setSweep] = useState(0)

<EvaConnectors
  value={seated}
  onValueChange={setSeated}
  sweepKey={sweep}
/>