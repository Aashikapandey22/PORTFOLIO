"use client"

import * as React from "react"
import Image from "next/image"
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge"
import { ResumeAction } from "@/components/ui/ResumeAction"
import { PROFILE } from "@/lib/projects"

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-[#282522]/15 bg-[#F5F0E8] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Asymmetrical Stage Portrait Composition */}
          <div className="relative lg:col-span-5">
            {/* Subtle deep-indigo backdrop echoing the real stage lighting */}
            <div
              aria-hidden="true"
              className="absolute -top-4 -left-4 h-3/4 w-3/4 rounded-xl bg-[#27264D]/12"
            />
            <figure className="relative overflow-hidden rounded-xl border border-[#282522]/18 bg-[#1B1824] shadow-[0_32px_70px_-34px_rgba(39,38,77,0.55)]">
              <div className="relative aspect-[574/760] w-full">
                <Image
                  src={PROFILE.stagePhoto}
                  alt={PROFILE.stagePhotoAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                  priority={false}
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-[#F5F0E8]/12 bg-[#1B1824] px-4 py-3 text-xs text-[#C9BBA9]">
                <span className="font-editorial-serif text-base italic text-[#F5F0E8]">
                  speaking, learning, building
                </span>
                <span className="font-semibold tracking-[0.08em] uppercase">
                  On Stage
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Personal Editorial Narrative */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#8C5551]">
                04 / About Me
              </p>
              <AvailabilityBadge />
            </div>
            <h2 className="mt-3 font-display text-5xl leading-[0.95] uppercase text-[#282522] sm:text-7xl">
              Curious enough{" "}
              <span className="font-editorial-serif font-normal italic lowercase text-[#8C5551]">
                to ship it
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#282522]/90 sm:text-lg">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ResumeAction />
            </div>

            {/* Grounded Milestones */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#282522]/15 pt-8 sm:grid-cols-2">
              {PROFILE.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-[#282522]/12 bg-[#FAF7F2] p-4"
                >
                  <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#8C5551]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-base font-bold text-[#282522]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-sm text-[#635C54]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
