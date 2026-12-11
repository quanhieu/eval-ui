"use client";
import { useState } from "react";
import { Input, InputClear, InputGroup } from "@ui-sdk/react/input";
import { Textarea } from "@ui-sdk/react/textarea";

export function Playground() {
  const [code, setCode] = useState("CODE: 418-AAA");
  const [log, setLog] = useState("Pattern Blue detected at 380m. Counter-field standing by.");
  return (
    <div className="eu-stack-md" style={{ width: "100%", maxWidth: 440 }}>
      <div className="eu-field">
        <label className="eu-field-label" htmlFor="eva-code-in">DIRECTIVE ACCESS CODE</label>
        <InputGroup className="eu-input-group">
          <Input
            id="eva-code-in"
            placeholder="ENTER CODE..."
            className="eu-input"
            value={code}
            onChange={(e) => setCode(e.currentTarget.value)}
          />
          <InputClear className="eu-input-clear" onClick={() => setCode("")}>CLR</InputClear>
        </InputGroup>
      </div>
      <div className="eu-field">
        <label className="eu-field-label" htmlFor="eva-report-ta">BRIDGE OPERATOR LOG</label>
        <Textarea
          id="eva-report-ta"
          rows={3}
          className="eu-textarea"
          value={log}
          onChange={(e) => setLog(e.currentTarget.value)}
        />
      </div>
    </div>
  );
}

export const examples = {};
