"use client"

import * as React from "react"
import { AVAILABILITY_LABELS, SITE_CONFIG } from "@/lib/site-config"

export function AvailabilityBadge({ dark = false }: { dark?: boolean }) {
  const { status } = SITE_CONFIG.availability
  const meta = AVAILABILITY_LABELS[status]

  return (
    <div
      aria-label={`Availability: ${meta.label}`}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.06em] uppercase ${
        dark
          ? "border-[#F5F0E8]/18 bg-[#F5F0E8]/6 text-[#F5F0E8]"
          : "border-[#282522]/16 bg-[#FAF7F2] text-[#282522]"
      }`}
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: meta.dotColor }}
      />
      <span>{meta.label}</span>
    </div>
  )
}
