"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react"
import { Magnetic } from "@/components/ui/MagneticButton"
import { PROJECTS, type ProjectRecord } from "@/lib/projects"

gsap.registerPlugin(ScrollTrigger)

const ProjectArtifactCanvas = dynamic(
  () => import("@/components/3d/ProjectArtifactCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] w-full items-center justify-center rounded-lg border border-[#282522]/15 bg-[#EDE6DA] text-xs font-semibold tracking-[0.1em] uppercase text-[#635C54] sm:h-[400px]">
        Loading 3D Artifact…
      </div>
    ),
  },
)

export function CaseStudiesSection() {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const featured = React.useMemo(() => PROJECTS.filter((p) => p.featured), [])
  const archive = React.useMemo(() => PROJECTS.filter((p) => !p.featured), [])

  React.useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".cs-reveal").forEach((block) => {
        gsap.from(block, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: block,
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
      id="case-studies"
      ref={containerRef}
      className="border-t border-[#282522]/15 bg-[#FAF7F2] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-[#282522]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.14em] uppercase text-[#8C5551]">
              02 / Case Studies &amp; Dimensional Environments
            </p>
            <h2 className="font-display text-5xl leading-[0.95] uppercase text-[#282522] sm:text-7xl">
              Three Builds{" "}
              <span className="font-editorial-serif font-normal italic lowercase text-[#8C5551]">
                in depth
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#635C54] sm:text-base">
            Each flagship project pairs a factual engineering breakdown from the
            source repository with an interactive Three.js study inspired by its
            system architecture.
          </p>
        </div>

        {/* Flagship 3 Case Studies */}
        <div className="space-y-24 sm:space-y-32">
          {featured.map((project: ProjectRecord, idx: number) => {
            const reversed = idx % 2 === 1
            return (
              <article
                key={project.id}
                id={`case-${project.id}`}
                className="cs-reveal grid grid-cols-1 gap-10 border-b border-[#282522]/12 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:items-start lg:gap-12"
              >
                {/* Interactive 3D Environment + Preview Plate */}
                <div
                  className={`space-y-4 lg:col-span-6 ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  {project.sceneType && (
                    <div data-cursor="Orbit 3D">
                      <ProjectArtifactCanvas sceneType={project.sceneType} />
                    </div>
                  )}

                  <div className="overflow-hidden rounded-lg border border-[#282522]/15 bg-[#EDE6DA]">
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={project.previewImage}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between border-t border-[#282522]/12 bg-[#F5F0E8] px-4 py-2 text-[11px] font-medium text-[#635C54]">
                      <span>{project.previewNote}</span>
                    </div>
                  </div>
                </div>

                {/* Editorial Breakdown */}
                <div
                  className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#8C5551]">
                      Case {project.index}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-[#C9BBA9]" />
                    <span className="text-xs font-semibold tracking-[0.08em] uppercase text-[#635C54]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-4xl leading-[0.98] uppercase text-[#282522] sm:text-5xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-base font-medium text-[#8C5551]">
                    {project.subtitle}
                  </p>

                  <div className="mt-8 space-y-6">
                    <div>
                      <h4 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#635C54]">
                        What it is
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#282522]/90 sm:text-base">
                        {project.whatItIs}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <h4 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#635C54]">
                          The idea
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#282522]/85">
                          {project.idea}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#635C54]">
                          My contribution
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#282522]/85">
                          {project.contribution}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#635C54]">
                        Implementation details
                      </h4>
                      <ul className="mt-2 space-y-2 border-l-2 border-[#C9BBA9] pl-4">
                        {project.implementationDetails.map((detail) => (
                          <li
                            key={detail}
                            className="text-sm leading-relaxed text-[#282522]/85"
                          >
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#635C54]">
                        Technologies
                      </h4>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[#282522]/15 bg-[#F5F0E8] px-2.5 py-1 text-xs font-medium text-[#282522]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Magnetic cursorLabel="View Case">
                        <Link
                          href={`/work/${project.id}`}
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#282522] px-4 py-2.5 text-xs font-bold tracking-[0.07em] uppercase text-[#F5F0E8] transition-colors hover:bg-[#8C5551]"
                        >
                          Full Case Study <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Magnetic>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#282522]/25 px-4 py-2.5 text-xs font-bold tracking-[0.07em] uppercase text-[#282522] transition-colors hover:border-[#282522]"
                      >
                        GitHub Repo <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-[#8C5551] px-4 py-2.5 text-xs font-bold tracking-[0.07em] uppercase text-[#8C5551] transition-colors hover:bg-[#8C5551] hover:text-[#F5F0E8]"
                        >
                          Live Demo <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="text-xs font-medium text-[#635C54]">
                          Source-only repository
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Additional Verified Repositories */}
        <div className="cs-reveal mt-24 border-t border-[#282522]/15 pt-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#8C5551]">
                Further Builds &amp; Live Apps
              </p>
              <h3 className="mt-2 font-display text-3xl uppercase text-[#282522] sm:text-5xl">
                More from the archive
              </h3>
            </div>
            <p className="max-w-sm text-sm text-[#635C54]">
              Including live deployed web apps and systems projects in Python,
              Java, Node.js, and C++.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {archive.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#282522]/15 bg-[#F5F0E8] transition-colors hover:border-[#8C5551]"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#282522]/12 bg-[#EDE6DA]">
                    <Image
                      src={item.previewImage}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#8C5551]">
                      <span>
                        {item.index} / {item.category}
                      </span>
                      {item.liveUrl && (
                        <span className="rounded-full bg-[#8C5551]/12 px-2 py-0.5 text-[10px] text-[#8C5551]">
                          Live
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2 font-display text-2xl uppercase text-[#282522]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#635C54]">
                      {item.shortSummary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {item.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#282522]/12 bg-[#FAF7F2] px-2 py-0.5 text-[11px] font-medium text-[#282522]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 border-t border-[#282522]/10 pt-3 text-xs font-bold tracking-[0.07em] uppercase">
                    <Link
                      href={`/work/${item.id}`}
                      data-cursor="View Case"
                      className="inline-flex items-center gap-1 text-[#282522] transition-colors hover:text-[#8C5551]"
                    >
                      Case Study <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#635C54] transition-colors hover:text-[#282522]"
                    >
                      GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#8C5551] transition-colors hover:text-[#282522]"
                      >
                        Live <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
