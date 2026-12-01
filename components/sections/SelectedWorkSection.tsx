"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Layers } from "lucide-react"
import TumbleDeckShowcase, { type TumbleCard } from "@/components/ui/tumble-deck-showcase"
import { Magnetic } from "@/components/ui/MagneticButton"
import { soundEngine } from "@/lib/sound"
import { PROJECTS, type ProjectRecord } from "@/lib/projects"

export function SelectedWorkSection({
  requestedIndex,
}: {
  requestedIndex: number | null
}) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const controlsRef = React.useRef<{
    step: (dir: 1 | -1) => void
    goTo: (index: number) => void
  } | null>(null)

  const cards: TumbleCard[] = React.useMemo(
    () =>
      PROJECTS.map((p) => ({
        src: p.previewImage,
        alt: `${p.title} — ${p.subtitle}`,
        title: p.title,
      })),
    [],
  )

  React.useEffect(() => {
    if (requestedIndex !== null && controlsRef.current) {
      controlsRef.current.goTo(requestedIndex)
    }
  }, [requestedIndex])

  const active: ProjectRecord = PROJECTS[activeIndex] ?? PROJECTS[0]

  return (
    <section
      id="work"
      className="relative border-t border-[#282522]/15 bg-[#F5F0E8] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#282522]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.14em] uppercase text-[#8C5551]">
              01 / Selected Work — Interactive Deck
            </p>
            <h2 className="font-display text-5xl leading-[0.95] uppercase text-[#282522] sm:text-7xl">
              Flip Through{" "}
              <span className="font-editorial-serif font-normal italic lowercase text-[#8C5551]">
                real builds
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#635C54] sm:text-base">
            Scroll, drag, click, or use arrow keys inside the deck to tip through
            nine verified repositories—from 3D React Three Fiber experiences and
            cybersecurity platforms to live web apps.
          </p>
        </div>

        {/* Split Asymmetric Stage: Tumble Deck + Synchronized Inspector */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive 3D Tumble Deck */}
          <div className="flex flex-col lg:col-span-7">
            <div
              data-cursor="Drag"
              className="relative overflow-hidden rounded-xl border border-[#282522]/15 bg-[#EDE6DA]"
            >
              <TumbleDeckShowcase
                cards={cards}
                height="clamp(360px, 60svh, 560px)"
                aspect={1.6}
                depth={5}
                scrollPerCard={200}
                background="#EDE6DA"
                ariaLabel="Interactive 3D project deck"
                onActiveChange={(idx) => {
                  setActiveIndex(idx)
                  soundEngine.playTick(440)
                }}
                onRegisterControls={(c) => {
                  controlsRef.current = c
                }}
              />
              <div className="flex items-center justify-between border-t border-[#282522]/12 bg-[#FAF7F2] px-4 py-2.5 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#635C54]">
                <span>Scroll · Drag · Click · Arrow Keys</span>
                <span>
                  {active.index} / {String(PROJECTS.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Direct card index selector */}
            <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Jump to project">
              {PROJECTS.map((project, idx) => {
                const isCurrent = idx === activeIndex
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    onClick={() => controlsRef.current?.goTo(idx)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.06em] uppercase transition-colors ${
                      isCurrent
                        ? "border-[#282522] bg-[#282522] text-[#F5F0E8]"
                        : "border-[#282522]/15 bg-transparent text-[#635C54] hover:border-[#8C5551] hover:text-[#282522]"
                    }`}
                  >
                    {project.index} · {project.repoName}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Synchronized Project Inspector */}
          <aside className="flex flex-col justify-between rounded-xl border border-[#282522]/15 bg-[#FAF7F2] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#8C5551]">
                  {active.index} / {active.category}
                </span>
                <span className="rounded-full border border-[#C9BBA9] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] uppercase text-[#635C54]">
                  {active.previewKind === "live-screenshot"
                    ? "Live Screenshot"
                    : "Architecture Preview"}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl leading-[1.02] uppercase text-[#282522] sm:text-4xl">
                {active.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#8C5551]">
                {active.subtitle}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#282522]/85 sm:text-base">
                {active.shortSummary}
              </p>

              <p className="mt-3 text-xs text-[#635C54]">{active.previewNote}</p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {active.techStack.slice(0, 7).map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#282522]/15 bg-[#F5F0E8] px-2.5 py-1 text-xs font-medium text-[#282522]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-4 border-t border-[#282522]/12 pt-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <Magnetic cursorLabel="View Project">
                  <Link
                    href={`/work/${active.id}`}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#282522] px-4 py-2.5 text-xs font-bold tracking-[0.07em] uppercase text-[#F5F0E8] transition-colors hover:bg-[#8C5551]"
                  >
                    <Layers className="h-3.5 w-3.5" /> Read Case Study
                  </Link>
                </Magnetic>

                <a
                  href={active.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#282522]/25 px-4 py-2.5 text-xs font-bold tracking-[0.07em] uppercase text-[#282522] transition-colors hover:border-[#282522]"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                {active.liveUrl && (
                  <a
                    href={active.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#8C5551] px-4 py-2.5 text-xs font-bold tracking-[0.07em] uppercase text-[#8C5551] transition-colors hover:bg-[#8C5551] hover:text-[#F5F0E8]"
                  >
                    Live Demo <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-medium text-[#635C54]">
                  Step cards
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous project card"
                    onClick={() => controlsRef.current?.step(-1)}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#282522]/20 text-[#282522] transition-colors hover:border-[#8C5551] hover:text-[#8C5551]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project card"
                    onClick={() => controlsRef.current?.step(1)}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#282522]/20 text-[#282522] transition-colors hover:border-[#8C5551] hover:text-[#8C5551]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
