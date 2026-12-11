"use client";
/**
 * Playground controls, built from the same @ui-sdk primitives and eu-* classes
 * the reference docs use: eu-ctrl-row + eu-slider + eu-ctrl-val, eu-wrap-row
 * with eu-seg and eu-toggle.
 */
import type { ReactNode, CSSProperties } from "react";
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@ui-sdk/react/slider";
import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control";
import { Toggle } from "@ui-sdk/react/toggle";
import { Button } from "@ui-sdk/react/button";

export function Stack({ children, max = 480, style }: { children: ReactNode; max?: number | string; style?: CSSProperties }) {
  return (
    <div className="eu-stack-md" style={{ width: "100%", maxWidth: max, ...style }}>
      {children}
    </div>
  );
}

export function Row({ children }: { children: ReactNode }) {
  return <div className="eu-wrap-row">{children}</div>;
}

export function Range({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  format,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label: string;
  format?: (v: number) => ReactNode;
}) {
  return (
    <div className="eu-ctrl-row">
      <Slider
        value={value}
        onValueChange={(v: number | number[]) => onChange(Array.isArray(v) ? v[0] : v)}
        min={min}
        max={max}
        step={step}
        className="eu-slider"
        aria-label={label}
      >
        <SliderControl className="eu-slider-ctrl">
          <SliderTrack className="eu-slider-track">
            <SliderIndicator className="eu-slider-fill" />
            <SliderThumb className="eu-slider-thumb" />
          </SliderTrack>
        </SliderControl>
      </Slider>
      <span className="eu-ctrl-val">{format ? format(value) : value}</span>
    </div>
  );
}

export function Seg<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: ReactNode; tone?: string }[];
  label: string;
}) {
  return (
    <SegmentedControl value={value} onValueChange={(v) => v && onChange(v as T)} className="eu-seg" aria-label={label}>
      {options.map((o) => (
        <SegmentedControlItem key={o.value} value={o.value} className="eu-seg-item" data-tone={o.tone}>
          {o.label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}

export function Flag({ pressed, onChange, children }: { pressed: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <Toggle pressed={pressed} onPressedChange={(p: boolean) => onChange(p)} className="eu-toggle">
      {children}
    </Toggle>
  );
}

export function Btn({
  children,
  onClick,
  variant,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "nominal" | "emergency" | "ghost";
}) {
  return (
    <Button className="eu-btn" data-variant={variant} onClick={onClick}>
      {children}
    </Button>
  );
}
