"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { PROFILE } from "@/lib/projects"
import { SoundToggle } from "@/components/ui/SoundToggle"

const NAV_ITEMS = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#work" },
  { label: "Cases", href: "#case-studies" },
  { label: "Timeline", href: "#timeline" },
  { label: "About", href: "#about" },
  { label: "Notes", href: "#notes" },
  { label: "Contact", href: "#contact" },
]

export function FloatingNav() {
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("top")
      if (!hero) return
      const rect = hero.getBoundingClientRect()
      setVisible(rect.bottom <= window.innerHeight * 0.9)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-4 opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between border-b border-[#282522]/12 bg-[#F5F0E8]/92 px-5 py-3 backdrop-blur-md sm:px-8">
        <a
          href="#top"
          className="text-xs font-bold tracking-[0.08em] uppercase text-[#282522] transition-colors hover:text-[#8C5551]"
        >
          {PROFILE.name}
        </a>

        <nav aria-label="Section navigation" className="hidden items-center gap-4 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-semibold tracking-[0.07em] uppercase text-[#635C54] transition-colors hover:text-[#282522]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <SoundToggle compact />
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1 text-xs font-bold tracking-[0.08em] uppercase text-[#8C5551] transition-colors hover:text-[#282522]"
          >
            Email <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  )
}
