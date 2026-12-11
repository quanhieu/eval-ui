"use client";
import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control";

export function Playground() {
  return (
    <div className="eu-stack-md eu-center">
      <div className="eu-stack-xs eu-center">
        <span className="eu-field-label">ALERT CONDITION // 戦闘態勢</span>
        <SegmentedControl defaultValue="critical" className="eu-seg" aria-label="Alert condition">
          <SegmentedControlItem value="standby" className="eu-seg-item" data-tone="mint">STANDBY</SegmentedControlItem>
          <SegmentedControlItem value="contact" className="eu-seg-item">PATTERN BLUE</SegmentedControlItem>
          <SegmentedControlItem value="critical" className="eu-seg-item" data-tone="alert">CRITICAL</SegmentedControlItem>
          <SegmentedControlItem value="berserk" className="eu-seg-item" data-tone="alert">BERSERK 400%</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="eu-stack-xs eu-center">
        <span className="eu-field-label">TRIAD CONSENSUS ORDER // 三層決議</span>
        <SegmentedControl defaultValue="lock" className="eu-seg" aria-label="Triad consensus order">
          <SegmentedControlItem value="lock" className="eu-seg-item">LOCK</SegmentedControlItem>
          <SegmentedControlItem value="release" className="eu-seg-item">RELEASE</SegmentedControlItem>
          <SegmentedControlItem value="purge" className="eu-seg-item" data-tone="alert">PURGE</SegmentedControlItem>
        </SegmentedControl>
      </div>
    </div>
  );
}

export const examples = {};
