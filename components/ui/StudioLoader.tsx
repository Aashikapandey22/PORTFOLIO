"use client"

import * as React from "react"
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion"

/**
 * StudioLoader — brief, understated editorial loading curtain tracking real
 * browser readiness (fonts + document complete) without fake percentages.
 * Includes an immediate skip button and remembers dismissal per session.
 */
export function StudioLoader() {
  const reduced = usePrefersReducedMotion()
  const [visible, setVisible] = React.useState(false)
  const [fading, setFading] = React.useState(false)
  const [stageLabel, setStageLabel] = React.useState("Preparing typography")
  const [progressRatio, setProgressRatio] = React.useState(0.35)

  const dismiss = React.useCallback(() => {
    setFading(true)
    try {
      window.sessionStorage.setItem("ap_studio_loaded", "1")
    } catch {
      // ignore storage restrictions
    }
    window.setTimeout(() => setVisible(false), reduced ? 80 : 420)
  }, [reduced])

  React.useEffect(() => {
    if (reduced) return
    try {
      if (window.sessionStorage.getItem("ap_studio_loaded") === "1") return
    } catch {
      // ignore
    }

    const startTimer = window.setTimeout(() => setVisible(true), 0)
    let cancelled = false

    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) dismiss()
    }, 1650)

    const waitReady = async () => {
      if (typeof document !== "undefined" && document.fonts?.ready) {
        await document.fonts.ready.catch(() => undefined)
      }
      if (cancelled) return
      setStageLabel("Composing 3D stage")
      setProgressRatio(0.72)

      if (document.readyState !== "complete") {
        await new Promise<void>((resolve) => {
          const onLoad = () => resolve()
          window.addEventListener("load", onLoad, { once: true })
          window.setTimeout(resolve, 650)
        })
      }
      if (cancelled) return
      setStageLabel("Ready")
      setProgressRatio(1)
      window.setTimeout(() => {
        if (!cancelled) dismiss()
      }, 280)
    }

    waitReady()

    return () => {
      cancelled = true
      window.clearTimeout(startTimer)
      window.clearTimeout(safetyTimer)
    }
  }, [dismiss, reduced])

  if (!visible) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio experience"
      className={`fixed inset-0 z-[70] flex flex-col justify-between bg-[#282522] px-6 py-8 text-[#F5F0E8] transition-opacity duration-400 sm:px-10 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex items-center justify-between text-xs font-bold tracking-[0.12em] uppercase text-[#C9BBA9]">
        <span>Aashika Pandey · Studio</span>
        <button
          type="button"
          onClick={dismiss}
          className="cursor-pointer rounded-full border border-[#F5F0E8]/20 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#F5F0E8] transition-colors hover:border-[#C9BBA9] hover:bg-[#F5F0E8]/10"
        >
          Skip intro
        </button>
      </div>

      <div className="mx-auto flex w-full max-w-2xl flex-col items-start">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 rotate-45 border border-[#C9BBA9] bg-[#8C5551]"
          />
          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C9BBA9]">
            {stageLabel}
          </span>
        </div>

        <p className="mt-4 font-display text-5xl leading-[0.94] uppercase sm:text-7xl">
          Built with{" "}
          <span className="font-editorial-serif font-normal italic lowercase text-[#C9BBA9]">
            intention.
          </span>
        </p>

        {/* Genuine readiness bar tied to fonts + document load phases */}
        <div className="mt-8 h-[2px] w-full overflow-hidden bg-[#F5F0E8]/15">
          <div
            className="h-full bg-[#C9BBA9] transition-transform duration-300 ease-out"
            style={{
              transform: `scaleX(${progressRatio})`,
              transformOrigin: "left center",
            }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] tracking-[0.08em] uppercase text-[#C9BBA9]/75">
        <span>ITM Skills University · Kharghar</span>
        <span>Interactive 3D &amp; Editorial</span>
      </div>
    </div>
  )
}
