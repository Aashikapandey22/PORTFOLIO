"use client"

import * as React from "react"
import { ArrowUpRight, Check, Copy, Mail, Terminal } from "lucide-react"
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge"
import { Magnetic } from "@/components/ui/MagneticButton"
import { ResumeAction } from "@/components/ui/ResumeAction"
import { PROFILE } from "@/lib/projects"

const SOCIALS = [
  { label: "GitHub", handle: "@Aashikapandey22", href: PROFILE.githubUrl },
  { label: "LinkedIn", handle: "Aashika Pandey", href: PROFILE.linkedinUrl },
  { label: "YouTube", handle: "@Aashika_pandey", href: PROFILE.youtubeUrl },
  { label: "X", handle: "@AashikaPandey11", href: PROFILE.xUrl },
  { label: "LeetCode", handle: "Aashikapandey", href: PROFILE.leetcodeUrl },
  { label: "Instagram", handle: "@aashika3366", href: PROFILE.instagramUrl },
]

export function ContactSection() {
  const [copied, setCopied] = React.useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback handled by direct mailto link
    }
  }

  return (
    <footer
      id="contact"
      className="border-t border-[#282522]/15 bg-[#282522] px-5 pt-20 pb-12 text-[#F5F0E8] sm:px-8 sm:pt-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-12 border-b border-[#F5F0E8]/14 pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C9BBA9]">
                07 / Contact
              </p>
              <AvailabilityBadge dark />
            </div>
            <h2 className="mt-4 font-display text-5xl leading-[0.94] uppercase sm:text-7xl lg:text-8xl">
              Let&apos;s build something{" "}
              <span className="font-editorial-serif font-normal italic lowercase text-[#C9BBA9]">
                worth opening.
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F5F0E8]/75">
              Open to internships, collaborative software builds, hackathons,
              and conversations around 3D web engineering, AI tools, and UI craft.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <Magnetic cursorLabel="Email">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#8C5551] px-5 py-3 text-xs font-bold tracking-[0.08em] uppercase text-[#F5F0E8] transition-colors hover:bg-[#F5F0E8] hover:text-[#282522]"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>
            </Magnetic>

            <ResumeAction dark />

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold tracking-[0.07em] uppercase text-[#C9BBA9] transition-colors hover:text-[#F5F0E8]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Email copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy email address
                </>
              )}
            </button>
          </div>
        </div>

        {/* Social Links Grid */}
        <div className="grid grid-cols-2 gap-4 py-12 sm:grid-cols-3 lg:grid-cols-6">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-lg border border-[#F5F0E8]/12 p-4 transition-colors hover:border-[#C9BBA9] hover:bg-[#F5F0E8]/5"
            >
              <div className="flex items-center justify-between text-xs font-bold tracking-[0.08em] uppercase text-[#C9BBA9]">
                <span>{social.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="mt-2 truncate text-sm font-medium text-[#F5F0E8]">
                {social.handle}
              </p>
            </a>
          ))}
        </div>

        {/* Bottom Colophon */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#F5F0E8]/12 pt-8 text-xs text-[#C9BBA9]/80 sm:flex-row sm:items-center">
          <span>
            © 2026 {PROFILE.name} · {PROFILE.institution}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-dev-terminal"))}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] text-[#C9BBA9]/80 transition-colors hover:text-[#F5F0E8]"
              title="Open developer console (shortcut: ` or Cmd/Ctrl+K)"
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>[&gt;_] console (` or ⌘K)</span>
            </button>
            <span>
              Built with Next.js, TypeScript, React Three Fiber, GSAP &amp; Tailwind CSS
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
