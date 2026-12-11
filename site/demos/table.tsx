"use client";

type Variant = "mint" | "amber" | "emergency";
const ROWS: [string, string, string, string, Variant, string][] = [
  ["K4-01", "CRANIAL / A10 LINK", "46.2°C", "86%", "mint", "NOMINAL"],
  ["K4-03", "PORT RESTRAINT PYLON", "118.4°C", "34%", "emergency", "CRITICAL"],
  ["K4-05", "STERNAL BIO-CORE", "139.6°C", "41%", "emergency", "CRITICAL"],
  ["K4-06", "THORACIC LCL DUCT", "74.1°C", "68%", "amber", "ALERT"],
  ["K4-08", "PELVIC GIMBAL SERVO", "42.0°C", "90%", "mint", "NOMINAL"],
];

export function Playground() {
  return (
    <div className="eu-table-wrap">
      <table className="eu-table">
        <thead>
          <tr>
            <th>CODE</th>
            <th>SECTOR</th>
            <th>TEMP</th>
            <th>INT</th>
            <th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([code, sector, temp, int, variant, status]) => (
            <tr key={code}>
              <td className="eu-td-mono">{code}</td>
              <td>{sector}</td>
              <td className="eu-td-mono">{temp}</td>
              <td className="eu-td-mono">{int}</td>
              <td>
                <span className="eu-badge" data-variant={variant}>
                  {status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const examples = {};
