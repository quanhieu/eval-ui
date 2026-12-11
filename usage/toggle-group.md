import { ToggleGroup, Toggle } from "@ui-sdk/react/toggle"

<ToggleGroup multiple value={channels} onValueChange={setChannels} className="eu-toggle-group">
  <Toggle value="01" className="eu-toggle">01 AMYGDALA</Toggle>
  <Toggle value="05" className="eu-toggle">05 A10 SYNAPSE</Toggle>
</ToggleGroup>