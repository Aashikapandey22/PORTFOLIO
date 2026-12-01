"use client"

import * as React from "react"
import { soundEngine } from "@/lib/sound"
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion"

type MagneticProps = {
  children: React.ReactNode
  className?: string
  strength?: number
  cursorLabel?: string
}

export function Magnetic({
  children,
  className = "",
  strength = 0.22,
  cursorLabel,
}: MagneticProps) {
  const reduced = usePrefersReducedMotion()
  const ref = React.useRef<HTMLDivElement>(null)

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`
  }

  const onLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "translate3d(0px, 0px, 0)"
    }
  }

  const onEnter = () => {
    soundEngine.playTick(560)
  }

  return (
    <div
      ref={ref}
      data-cursor={cursorLabel}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerEnter={onEnter}
      className={`inline-block transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}
