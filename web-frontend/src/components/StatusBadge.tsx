import React from "react";
import type { ComplaintStatus } from "../types";

interface StatusBadgeProps {
  status: ComplaintStatus | string;
  size?: "sm" | "md";
}

// Notion-style pill tags: soft tinted fill + darkened text of the same hue
const STATUS_MAP: Record<string, { bg: string; color: string; label: string }> = {
  SUBMITTED:    { bg: "#f1f0ef", color: "#3f3f3c", label: "Submitted" },
  ASSIGNED:     { bg: "#e6f3fe", color: "#0075de", label: "Assigned" },
  ACKNOWLEDGED: { bg: "#fff3d1", color: "#9a6b00", label: "Acknowledged" },
  IN_PROGRESS:  { bg: "#feeae6", color: "#c73b25", label: "In Progress" },
  RESOLVED:     { bg: "#dbeed9", color: "#2c7d4f", label: "Resolved" },
  CLOSED:       { bg: "#f1f0ef", color: "#757575", label: "Closed" },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = "md" }) => {
  const s = (status || "SUBMITTED").toUpperCase();
  const { bg, color, label } = STATUS_MAP[s] || { bg: "#f1f0ef", color: "#3f3f3c", label: s };
  const px = size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-xs";
  return (
    <span className={`inline-flex items-center rounded-full font-medium tracking-wide ${px}`} style={{ backgroundColor: bg, color }}>
      {label}
    </span>
  );
};
