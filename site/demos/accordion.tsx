"use client";
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "@ui-sdk/react/accordion";

const ITEMS = [
  {
    value: "at-field",
    num: "01",
    title: "A.T. Field Neutralization",
    jp: "絶対恐怖領域",
    body: "Deploy opposing phase barrier to erode hostile Pattern Blue field. Maintain harmonics within ±12 trim to prevent phase backlash.",
  },
  {
    value: "plug-depth",
    num: "02",
    title: "Entry Plug Depth & LCL Purity",
    jp: "プラグ深度",
    body: "Nominal insertion holds at +14.0. Negative depth below −20.0 risks ego-boundary dissolution and requires immediate neural dampening.",
  },
  {
    value: "internal",
    num: "03",
    title: "Internal Reserve Countdown",
    jp: "活動限界",
    body: "Once the external umbilical cable severs, battery reserve yields 05:00 at standard output or 01:00 at maximum combat draw.",
  },
];

export function Playground() {
  return (
    <Accordion defaultValue={["at-field"]} className="eu-accordion">
      {ITEMS.map((it) => (
        <AccordionItem key={it.value} value={it.value} className="eu-acc-item">
          <AccordionHeader className="eu-acc-header">
            <AccordionTrigger className="eu-acc-trigger">
              <span className="eu-acc-num">{it.num}</span>
              <span className="eu-acc-title">{it.title}</span>
              <span className="eu-acc-jp">{it.jp}</span>
              <span className="eu-acc-chevron" aria-hidden="true">▸</span>
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel className="eu-acc-panel">{it.body}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export const examples = {};
