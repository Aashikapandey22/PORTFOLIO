"use client"

import * as React from "react"
import { Download, Mail } from "lucide-react"
import { PROFILE } from "@/lib/projects"
import { SITE_CONFIG } from "@/lib/site-config"

export function ResumeAction({ dark = false }: { dark?: boolean }) {
  const { available, href, filename } = SITE_CONFIG.resume

  if (available) {
    return (
      <a
        href={href}
        download={filename}
        data-cursor="Download"
        className={`inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-xs font-bold tracking-[0.07em] uppercase transition-colors ${
          dark
            ? "border-[#C9BBA9]/40 text-[#F5F0E8] hover:border-[#F5F0E8] hover:bg-[#F5F0E8] hover:text-[#282522]"
            : "border-[#282522]/25 bg-[#FAF7F2] text-[#282522] hover:border-[#8C5551] hover:bg-[#8C5551] hover:text-[#F5F0E8]"
        }`}
      >
        <Download className="h-3.5 w-3.5" />
        Download Resume (PDF)
      </a>
    )
  }

  return (
    <a
      href={`mailto:${PROFILE.email}?subject=Resume%20Request`}
      className={`inline-flex items-center gap-2 rounded-md border px-4 py-2.5 text-xs font-bold tracking-[0.07em] uppercase transition-colors ${
        dark
          ? "border-[#F5F0E8]/20 text-[#C9BBA9] hover:border-[#C9BBA9] hover:text-[#F5F0E8]"
          : "border-[#282522]/20 bg-[#FAF7F2] text-[#635C54] hover:border-[#8C5551] hover:text-[#282522]"
      }`}
      title="Resume PDF has not been attached yet — click to request directly by email"
    >
      <Mail className="h-3.5 w-3.5" />
      Request Resume PDF
    </a>
  )
}
