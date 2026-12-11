import { Input, InputGroup, InputClear } from "@ui-sdk/react/input"
import { Textarea } from "@ui-sdk/react/textarea"

<InputGroup className="eu-input-group">
  <Input value={val} onValueChange={setVal} className="eu-input" />
  <InputClear className="eu-input-clear">CLR</InputClear>
</InputGroup>