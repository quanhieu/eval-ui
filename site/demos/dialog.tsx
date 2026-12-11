"use client";
import { useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import { Button } from "@ui-sdk/react/button";
import { Input } from "@ui-sdk/react/input";

export function Playground() {
  const [open, setOpen] = useState(false);
  const [unit, setUnit] = useState("KESTREL-04");
  const [draft, setDraft] = useState(unit);
  return (
    <div className="eu-stack-md eu-center">
      <div className="eu-inline-meta">
        ACTIVE DESIGNATION: <strong>{unit}</strong>
      </div>
      <Dialog
        open={open}
        onOpenChange={(o) => {
          if (o) setDraft(unit);
          setOpen(o);
        }}
      >
        <DialogTrigger className="eu-btn" data-variant="primary">
          OPEN PLUG CONFIG
        </DialogTrigger>
        <DialogBackdrop className="eu-dialog-backdrop" />
        <DialogContent className="eu-dialog">
          <div className="eu-dialog-inner">
            <div className="eu-dialog-jp" aria-hidden="true">挿入管設定</div>
            <DialogTitle className="eu-dialog-title">ENTRY PLUG CONFIGURATION</DialogTitle>
            <DialogDescription className="eu-dialog-desc">
              Update unit callsign and neural dampening offset before launch confirmation.
            </DialogDescription>
            <div className="eu-stack-sm" style={{ marginBottom: 18 }}>
              <label className="eu-field-label" htmlFor="eva-dlg-unit">UNIT DESIGNATION</label>
              <Input id="eva-dlg-unit" className="eu-input" value={draft} onChange={(e) => setDraft(e.currentTarget.value)} />
            </div>
            <div className="eu-dialog-actions">
              <DialogClose className="eu-btn" data-variant="secondary">CLOSE</DialogClose>
              <Button
                className="eu-btn"
                data-variant="primary"
                onClick={() => {
                  setUnit(draft.trim() || unit);
                  setOpen(false);
                }}
              >
                COMMIT
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export const examples = {};
