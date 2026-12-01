"use client"

import * as React from "react"
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion"

/**
 * CustomCursor — understated warm-editorial cursor for fine pointers only.
 * Automatically disabled on touch devices and when prefers-reduced-motion is set.
 * Reads `data-cursor="..."` attributes on hovered ancestors.
 */
export function CustomCursor() {
  const reduced = usePrefersReducedMotion()
  const cursorRef = React.useRef<HTMLDivElement>(null)
  const [label, setLabel] = React.useState("")
  const [pressed, setPressed] = React.useState(false)
  const [visible, setVisible] = React.useState(false)
  const [enabled, setEnabled] = React.useState(false)

  React.useEffect(() => {
    if (reduced || typeof window === "undefined") return
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)")
    const sync = () => setEnabled(fine.matches)
    sync()
    fine.addEventListener("change", sync)
    return () => fine.removeEventListener("change", sync)
  }, [reduced])

  React.useEffect(() => {
    if (!enabled) return
    const el = cursorRef.current
    if (!el) return

    let x = -100
    let y = -100
    let cx = -100
    let cy = -100
    let raf = 0

    const loop = () => {
      cx += (x - cx) * 0.24
      cy += (y - cy) * 0.24
      el.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`
      raf = window.requestAnimationFrame(loop)
    }

    const onMove = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      setVisible(true)
      const target = e.target as HTMLElement | null
      const marker = target?.closest("[data-cursor]") as HTMLElement | null
      const nextLabel = marker?.getAttribute("data-cursor") ?? ""
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel))
    }

    const onLeave = () => setVisible(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener("mousemove", onMove, { passive: true })
    document.addEventListener("mouseleave", onLeave)
    window.addEventListener("mousedown", onDown)
    window.addEventListener("mouseup", onUp)
    raf = window.requestAnimationFrame(loop)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener("mousemove", onMove)
      document.removeEventListener("mouseleave", onLeave)
      window.removeEventListener("mousedown", onDown)
      window.removeEventListener("mouseup", onUp)
    }
  }, [enabled])

  if (!enabled || reduced) return null

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[80] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {label ? (
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border border-[#282522]/25 bg-[#282522] px-3 py-1 text-[10px] font-bold tracking-[0.1em] whitespace-nowrap uppercase text-[#F5F0E8] shadow-md transition-transform duration-150 ${
            pressed ? "scale-90" : "scale-100"
          }`}
        >
          {label}
        </div>
      ) : (
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8C5551]/70 bg-[#8C5551]/12 transition-all duration-150 ${
            pressed ? "h-3 w-3 bg-[#8C5551]/45" : "h-5 w-5"
          }`}
        />
      )}
    </div>
  )
}
