import { EvaEmergency, EvaEmergencyTrigger, useEvaEmergency } from "@/components/evangelion/emergency"

// controlled
<EvaEmergency open={open} onOpenChange={setOpen} code="K4-ALM-0712" />

// or a self-contained trigger button
<EvaEmergencyTrigger className="eu-btn" data-variant="emergency" />

// or raise it from any handler
const alarm = useEvaEmergency()
<button onClick={() => alarm.raise({ message: "Cage pressure lost." })}>RAISE</button>
<EvaEmergency {...alarm.props} />