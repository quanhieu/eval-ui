"use client";
import { useRef, useState } from "react";
import { Btn, Row, Stack } from "./kit";

type Variant = "mint" | "amber" | "emergency";
interface Telop {
  id: number;
  variant: Variant;
  jp: string;
  msg: string;
}

const PRESETS: Record<Variant, Omit<Telop, "id">> = {
  mint: { variant: "mint", jp: "冷却完了", msg: "COOLANT FLOOD COMPLETE (96%)" },
  amber: { variant: "amber", jp: "使徒接近", msg: "TARGET CLOSING · RANGE 280M" },
  emergency: { variant: "emergency", jp: "非常事態", msg: "SYNC EXCEEDS 400% · BERSERK" },
};

export function Playground() {
  const next = useRef(1);
  const [toasts, setToasts] = useState<Telop[]>([
    { id: 0, variant: "amber", jp: "使徒識別", msg: "BLOOD TYPE CONFIRMED: PATTERN BLUE" },
  ]);
  const push = (v: Variant) => setToasts((t) => [{ id: next.current++, ...PRESETS[v] }, ...t].slice(0, 3));
  const dismiss = (id: number) => setToasts((t) => t.filter((x) => x.id !== id));
  return (
    <Stack max={500}>
      <Row>
        <Btn variant="nominal" onClick={() => push("mint")}>NOMINAL TELOP</Btn>
        <Btn variant="primary" onClick={() => push("amber")}>WARNING TELOP</Btn>
        <Btn variant="emergency" onClick={() => push("emergency")}>EMERGENCY TELOP</Btn>
      </Row>
      <div className="eu-toast-stack" aria-live="polite" style={{ minHeight: 172 }}>
        {toasts.map((t) => (
          <div key={t.id} className="eu-toast" data-variant={t.variant}>
            <span className="eu-toast-jp">{t.jp}</span>
            <span className="eu-toast-msg">{t.msg}</span>
            <button type="button" className="eu-toast-x" aria-label="Dismiss notification" onClick={() => dismiss(t.id)}>
              ×
            </button>
          </div>
        ))}
      </div>
    </Stack>
  );
}

export const examples = {};
