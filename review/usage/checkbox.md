import { Checkbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/react/checkbox"

<CheckboxGroup value={checked} onValueChange={setChecked} className="eu-check-group">
  <label className="eu-check-row">
    <Checkbox value="lcl" className="eu-check-box">
      <CheckboxIndicator className="eu-check-ind">■</CheckboxIndicator>
    </Checkbox>
    <span className="eu-check-label">LCL Pressurized</span>
  </label>
</CheckboxGroup>