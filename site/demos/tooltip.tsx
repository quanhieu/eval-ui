"use client";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip";

const TIPS = [
  { label: "A10 NERVE", variant: "secondary", tip: "Mesolimbic neural pathway linking pilot psyche to biomechanical core." },
  { label: "A.T. FIELD", variant: "nominal", tip: "Absolute Terror Field — octagonal phase barrier neutralizing hostile force." },
  { label: "S² ENGINE", variant: "emergency", tip: "Super Solenoid perpetual organ removing the 05:00 internal battery limit." },
];

export function Playground() {
  return (
    <div className="eu-wrap-row">
      {TIPS.map((t) => (
        <Tooltip key={t.label}>
          <TooltipTrigger className="eu-btn" data-variant={t.variant}>
            {t.label}
          </TooltipTrigger>
          <TooltipContent className="eu-tooltip" sideOffset={8}>
            {t.tip}
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

export const examples = {};
