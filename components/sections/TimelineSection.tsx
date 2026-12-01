"use client"

import * as React from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowUpRight } from "lucide-react"
import { PROFILE } from "@/lib/projects"
import { TIMELINE_MILESTONES } from "@/lib/site-config"

gsap.registerPlugin(ScrollTrigger)

export function TimelineSection() {
  const sectionRef = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".tl-item").forEach((item) => {
        gsap.from(item, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 86%",
            once: true,
          },
        })
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="border-t border-[#282522]/15 bg-[#EDE6DA] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#282522]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.14em] uppercase text-[#8C5551]">
              03 / Personal Timeline
            </p>
            <h2 className="font-display text-5xl leading-[0.95] uppercase text-[#282522] sm:text-7xl">
              From first commits{" "}
              <span className="font-editorial-serif font-normal italic lowercase text-[#8C5551]">
                to 3D worlds
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#635C54] sm:text-base">
            Every milestone below is traced directly from public repository
            history and verified campus events—documenting how each layer of
            craft was added.
          </p>
        </div>

        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-3 before:w-px before:bg-[#282522]/18 md:before:left-1/2">
          {TIMELINE_MILESTONES.map((item, idx) => {
            const leftSide = idx % 2 === 0
            return (
              <div
                key={item.id}
                className={`tl-item relative flex flex-col pl-10 md:w-1/2 md:pl-0 ${
                  leftSide ? "md:pr-12" : "md:ml-auto md:pl-12"
                }`}
              >
                {/* Node Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-[7px] h-2.5 w-2.5 rounded-full border-2 border-[#EDE6DA] bg-[#8C5551] md:top-7 ${
                    leftSide ? "md:right-[-5.5px] md:left-auto" : "md:left-[-5.5px]"
                  }`}
                />

                <article className="overflow-hidden rounded-xl border border-[#282522]/15 bg-[#FAF7F2] p-6 transition-colors hover:border-[#8C5551]">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold tracking-[0.1em] uppercase">
                    <span className="text-[#8C5551]">{item.period}</span>
                    <span className="rounded-full border border-[#C9BBA9] px-2.5 py-0.5 text-[10px] text-[#635C54]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl leading-tight uppercase text-[#282522] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#635C54] sm:text-base">
                    {item.detail}
                  </p>

                  {item.hasStagePhoto && (
                    <div className="mt-4 flex items-center gap-4 rounded-lg border border-[#282522]/12 bg-[#1B1824] p-3 text-[#F5F0E8]">
                      <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded">
                        <Image
                          src={PROFILE.stagePhoto}
                          alt={PROFILE.stagePhotoAlt}
                          fill
                          sizes="64px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="text-xs leading-relaxed">
                        <p className="font-editorial-serif text-base italic text-[#F5F0E8]">
                          On stage — speaking, learning, becoming
                        </p>
                        <p className="mt-0.5 text-[#C9BBA9]">
                          ITM Skills University · Idea 2.0 Hackathon (Top 2%)
                        </p>
                      </div>
                    </div>
                  )}

                  {item.repoUrl && (
                    <div className="mt-4 pt-2">
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold tracking-[0.07em] uppercase text-[#282522] transition-colors hover:text-[#8C5551]"
                      >
                        View milestone repo <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
