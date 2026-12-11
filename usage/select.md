import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectList,
  SelectItem,
  SelectItemText,
} from "@ui-sdk/react/select"

<Select value={unit} onValueChange={setUnit}>
  <SelectTrigger className="eu-select-trigger">
    <SelectValue>{label}</SelectValue>
  </SelectTrigger>
  <SelectContent className="eu-select-content">
    <SelectList className="eu-select-list">
      <SelectItem value="kestrel-04" className="eu-select-item">
        <SelectItemText>UNIT KESTREL-04</SelectItemText>
      </SelectItem>
    </SelectList>
  </SelectContent>
</Select>