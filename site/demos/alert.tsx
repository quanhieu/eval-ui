"use client";

type Variant = "nominal" | "warning" | "emergency";

function Alert({
  variant,
  jp,
  title,
  desc,
  style,
}: {
  variant: Variant;
  jp: string;
  title: string;
  desc: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className="eu-alert" data-variant={variant} role={variant === "nominal" ? "status" : "alert"} style={style}>
      <div className={variant === "emergency" ? "eu-alert-hazard" : "eu-alert-rail"} aria-hidden="true" />
      <div className="eu-alert-body">
        <div className="eu-alert-head">
          <span className="eu-alert-jp">{jp}</span>
          <span className="eu-alert-title">{title}</span>
        </div>
        <p className="eu-alert-desc">{desc}</p>
      </div>
    </div>
  );
}

export function Playground() {
  return (
    <div className="eu-stack-md" style={{ width: "100%", maxWidth: 560 }}>
      <Alert
        variant="nominal"
        jp="通常待機"
        title="EXTERNAL UMBILICAL NOMINAL"
        desc="Main energy supply grid synchronized at 99.998% LCL purity. All restraint pylons locked."
      />
      <Alert
        variant="warning"
        jp="警戒態勢"
        title="BLOOD TYPE: PATTERN BLUE DETECTED"
        desc="Unidentified airborne entity approaching Sector 07. Elevate A.T. Field phase scanners."
      />
      <Alert
        variant="emergency"
        jp="非常事態"
        title="EMERGENCY · INTERNAL BATTERY ONLY"
        desc="Umbilical conduit severed. Active operational limit 04:58 remaining."
      />
    </div>
  );
}

const W = { width: "100%", maxWidth: 460 };

export const examples = {
  nominal: () => (
    <Alert variant="nominal" jp="通常" title="UMBILICAL NOMINAL" desc="External power grid synchronized." style={W} />
  ),
  emergency: () => (
    <Alert variant="emergency" jp="非常事態" title="INTERNAL BATTERY ONLY" desc="Active limit 04:58 remaining." style={W} />
  ),
};
