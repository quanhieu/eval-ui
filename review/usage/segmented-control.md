import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control"

<SegmentedControl value={state} onValueChange={setState} className="eu-seg">
  <SegmentedControlItem value="standby" className="eu-seg-item">STANDBY</SegmentedControlItem>
  <SegmentedControlItem value="critical" className="eu-seg-item" data-tone="alert">CRITICAL</SegmentedControlItem>
</SegmentedControl>