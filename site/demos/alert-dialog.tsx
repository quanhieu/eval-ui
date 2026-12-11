"use client";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui-sdk/react/alert-dialog";
import { Button } from "@ui-sdk/react/button";

export function Playground() {
  const [open, setOpen] = useState(false);
  const [severed, setSevered] = useState(false);
  return (
    <div className="eu-stack-md eu-center">
      <div className="eu-inline-meta">
        CABLE STATE:{" "}
        <strong className={severed ? "eu-txt-alert" : "eu-txt-mint"}>
          {severed ? "SEVERED (INTERNAL 05:00)" : "EXTERNAL UMBILICAL LINKED"}
        </strong>
      </div>
      <AlertDialog open={open} onOpenChange={(o) => setOpen(o)}>
        <AlertDialogTrigger className="eu-btn" data-variant="emergency">
          {severed ? "RECONNECT UMBILICAL" : "SEVER UMBILICAL CABLE"}
        </AlertDialogTrigger>
        <AlertDialogBackdrop className="eu-dialog-backdrop" />
        <AlertDialogContent className="eu-dialog" data-variant="emergency">
          <div className="eu-dialog-hazard" aria-hidden="true" />
          <div className="eu-dialog-inner">
            <div className="eu-dialog-jp" aria-hidden="true">
              {severed ? "外部電源復旧確認" : "電源供給切断確認"}
            </div>
            <AlertDialogTitle className="eu-dialog-title">
              {severed ? "RESTORE EXTERNAL POWER CONDUIT?" : "CONFIRM UMBILICAL CABLE SEVERANCE?"}
            </AlertDialogTitle>
            <AlertDialogDescription className="eu-dialog-desc">
              {severed
                ? "Re-engaging GeoFront external conduits terminates internal reserve countdown."
                : "Unit KESTREL-04 will drop immediately to internal battery reserve (05:00 standard / 01:00 max output)."}
            </AlertDialogDescription>
            <div className="eu-dialog-actions">
              <AlertDialogClose className="eu-btn" data-variant="secondary">
                ABORT
              </AlertDialogClose>
              <Button
                className="eu-btn"
                data-variant="emergency"
                onClick={() => {
                  setSevered((s) => !s);
                  setOpen(false);
                }}
              >
                {severed ? "CONFIRM LINK" : "CONFIRM SEVER"}
              </Button>
            </div>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export const examples = {};
