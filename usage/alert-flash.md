import { EvaAlertFlash } from "@/components/evangelion/alert-flash"

// full screen, closes itself; a change of open to true restarts it
<EvaAlertFlash variant="emergency" open={tripped} duration={2400} onDone={() => setTripped(false)} />

// your own words; danger corners and the alert caution bar use tag
<EvaAlertFlash variant="danger" word="OVERHEAT" jp="過熱" tag="CORE" />

// one centred word instead of the marquee
<EvaAlertFlash variant="danger" align="center" />
<EvaAlertFlash variant="alert" word="LOCKDOWN" tag="SECTOR 7" speed={0.2} rate={1} />