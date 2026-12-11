import { RadioGroup, Radio, RadioIndicator } from "@ui-sdk/react/radio"

<RadioGroup value={mode} onValueChange={setMode} className="eu-radio-group">
  <label className="eu-radio-row">
    <Radio value="internal" className="eu-radio-btn">
      <RadioIndicator className="eu-radio-dot" />
    </Radio>
    <span className="eu-check-label">Internal Battery</span>
  </label>
</RadioGroup>