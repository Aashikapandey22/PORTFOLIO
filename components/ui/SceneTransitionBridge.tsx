"use client"

import * as React from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/**
 * Restrained scroll-linked spatial bridge connecting the 3D showcase chapters
 * to the quieter editorial biography, timeline, and journal sections.
 */
export function SceneTransitionBridge() {
  const bridgeRef = React.useRef<HTMLDivElement>(null)
  const lineRef = React.useRef<HTMLDivElement>(null)
  const wordRef = React.useRef<HTMLParagraphElement>(null)

  React.useEffect(() => {
    const bridge = bridgeRef.current
    const line = lineRef.current
    const word = wordRef.current
    if (!bridge || !line || !word) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleX: 0.18 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: bridge,
            start: "top 85%",
            end: "bottom 25%",
            scrub: true,
          },
        },
      )
      gsap.fromTo(
        word,
        { y: 18, letterSpacing: "0.02em" },
        {
          y: -14,
          letterSpacing: "0.1em",
          ease: "none",
          scrollTrigger: {
            trigger: bridge,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      )
    }, bridge)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={bridgeRef}
      aria-hidden="true"
      className="overflow-hidden border-t border-[#282522]/12 bg-[#F5F0E8] px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-[1400px]">
        <div
          ref={lineRef}
          className="h-px w-full origin-left bg-[#8C5551]/45"
        />
        <p
          ref={wordRef}
          className="mt-5 text-center font-editorial-serif text-xl italic text-[#635C54] sm:text-2xl"
        >
          from artifacts to the person behind them
        </p>
      </div>
    </div>
  )
}
