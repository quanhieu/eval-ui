"use client";
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@ui-sdk/react/popover";

export function Playground() {
  return (
    <Popover>
      <PopoverTrigger className="eu-btn" data-variant="secondary">INSPECT SECTOR K4-05 ▾</PopoverTrigger>
      <PopoverContent className="eu-popover" sideOffset={8}>
        <div className="eu-pop-jp">胸部核隔壁</div>
        <PopoverTitle className="eu-pop-title">K4-05 · STERNAL BIO-CORE</PopoverTitle>
        <PopoverDescription className="eu-pop-desc">
          Core containment integrity at 41%. Thermal load 138.4°C. Recommend immediate coolant flood.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}

export const examples = {};
