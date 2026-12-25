import React from "react";
import { AlertCircle, CheckCircle, Info, AlertTriangle } from "lucide-react";

interface SeverityBadgeProps {
  severity: string;
  size?: "sm" | "md" | "lg";
}

export const SeverityBadge: React.FC<SeverityBadgeProps> = ({ severity, size = "md" }) => {
  const sev = (severity || "LOW").toUpperCase();
  let bg = "#2c7d4f", text = "Low Hazard", Icon = CheckCircle;
  if (sev === "HIGH") { bg = "#e32d14"; text = "High Severity"; Icon = AlertCircle; }
  else if (sev === "MEDIUM") { bg = "#e89d01"; text = "Medium Severity"; Icon = AlertTriangle; }
  else if (sev === "NONE") { bg = "#757575"; text = "No Damage"; Icon = Info; }

  const px = size === "sm" ? "px-2 py-0.5 text-[10px]" : size === "lg" ? "px-3 py-1.5 text-sm" : "px-2.5 py-1 text-xs";
  const iconSize = size === "sm" ? 10 : size === "lg" ? 16 : 12;

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium text-white tracking-wide ${px}`} style={{ backgroundColor: bg }}>
      <Icon size={iconSize} />
      {text}
    </span>
  );
};
