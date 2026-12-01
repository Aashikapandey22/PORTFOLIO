"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react"
import { type ProjectRecord } from "@/lib/projects"
import { CustomCursor } from "@/components/ui/CustomCursor"
import { DevTerminalEgg } from "@/components/ui/DevTerminalEgg"
import { Magnetic } from "@/components/ui/MagneticButton"
import { SoundToggle } from "@/components/ui/SoundToggle"

const ProjectArtifactCanvas = dynamic(
  () => import("@/components/3d/ProjectArtifactCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[360px] w-full items-center justify-center rounded-lg border border-[#282522]/15 bg-[#EDE6DA] text-xs font-semibold tracking-[0.1em] uppercase text-[#635C54] sm:h-[420px]">
        Loading 3D Artifact…
      </div>
    ),
  },
)

export function CaseStudyDetailClient({
  project,
  prevProject,
  nextProject,
}: {
  project: ProjectRecord
  prevProject: ProjectRecord
  nextProject: ProjectRecord
}) {
  return (
    <div className="min-h-screen bg-[#F5F0E8] text-[#282522]">
      <CustomCursor />
      <DevTerminalEgg />

      {/* Minimal Case Study Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#282522]/12 bg-[#F5F0E8]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-3.5 sm:px-8">
          <Link
            href="/#case-studies"
            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.08em] uppercase text-[#282522] transition-colors hover:text-[#8C5551]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-semibold tracking-[0.08em] uppercase text-[#635C54] sm:inline">
              Case {project.index} · {project.repoName}
            </span>
            <SoundToggle compact />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-20">
        {/* Title & Links */}
        <div className="border-b border-[#282522]/15 pb-12">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-[0.12em] uppercase text-[#8C5551]">
            <span>Case {project.index}</span>
            <span className="h-1 w-1 rounded-full bg-[#C9BBA9]" />
            <span>{project.category}</span>
          </div>

          <h1 className="mt-4 font-display text-5xl leading-[0.94] uppercase text-[#282522] sm:text-7xl lg:text-8xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-medium text-[#635C54] sm:text-xl">
            {project.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic cursorLabel="GitHub">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#282522] px-5 py-3 text-xs font-bold tracking-[0.07em] uppercase text-[#F5F0E8] transition-colors hover:bg-[#8C5551]"
              >
                GitHub Repository <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>

            {project.liveUrl ? (
              <Magnetic cursorLabel="Live">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#8C5551] px-5 py-3 text-xs font-bold tracking-[0.07em] uppercase text-[#8C5551] transition-colors hover:bg-[#8C5551] hover:text-[#F5F0E8]"
                >
                  Open Live Demo <ExternalLink className="h-4 w-4" />
                </a>
              </Magnetic>
            ) : (
              <span className="rounded-full border border-[#C9BBA9] px-3.5 py-1.5 text-xs font-medium text-[#635C54]">
                Source repository only — no public deployment URL
              </span>
            )}
          </div>
        </div>

        {/* Visual Showcase: 3D Artifact (if featured) + Preview Plate */}
        <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {project.sceneType && (
            <div className="lg:col-span-6" data-cursor="Orbit 3D">
              <ProjectArtifactCanvas sceneType={project.sceneType} />
            </div>
          )}

          <div className={project.sceneType ? "lg:col-span-6" : "lg:col-span-12"}>
            <div className="overflow-hidden rounded-lg border border-[#282522]/15 bg-[#EDE6DA]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={project.previewImage}
                  alt={`${project.title} preview`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#282522]/12 bg-[#FAF7F2] px-4 py-2.5 text-xs text-[#635C54]">
                <span>{project.previewNote}</span>
                <span className="font-semibold uppercase">
                  {project.previewKind === "live-screenshot"
                    ? "Live Screenshot"
                    : "Architecture Preview"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Overview / Idea / Contribution */}
        <section className="mt-16 grid grid-cols-1 gap-10 border-t border-[#282522]/15 pt-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="text-xs font-bold tracking-[0.14em] uppercase text-[#8C5551]">
                01 / Overview &amp; Purpose
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#282522]/90 sm:text-lg">
                {project.whatItIs}
              </p>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-[0.14em] uppercase text-[#8C5551]">
                02 / Problem &amp; Idea
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#282522]/85">
                {project.idea}
              </p>
            </div>

            <div>
              <h2 className="text-xs font-bold tracking-[0.14em] uppercase text-[#8C5551]">
                03 / My Contribution
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#282522]/85">
                {project.contribution}
              </p>
            </div>
          </div>

          <aside className="rounded-xl border border-[#282522]/15 bg-[#FAF7F2] p-6 sm:p-8 lg:col-span-5">
            <h2 className="text-xs font-bold tracking-[0.14em] uppercase text-[#8C5551]">
              Technologies &amp; Tools
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#282522]/15 bg-[#F5F0E8] px-3 py-1.5 text-xs font-semibold text-[#282522]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <h3 className="mt-8 text-xs font-bold tracking-[0.14em] uppercase text-[#635C54]">
              Implementation Decisions
            </h3>
            <ul className="mt-3 space-y-2.5 border-l-2 border-[#C9BBA9] pl-4">
              {project.implementationDetails.map((item) => (
                <li
                  key={item}
                  className="text-sm leading-relaxed text-[#282522]/85"
                >
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </section>

        {/* Technical Challenges & How They Were Addressed */}
        {project.challenges && project.challenges.length > 0 && (
          <section className="mt-16 border-t border-[#282522]/15 pt-14">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#8C5551]">
              04 / Engineering Challenges &amp; Resolutions
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.challenges.map((c, idx) => (
                <article
                  key={idx}
                  className="rounded-xl border border-[#282522]/15 bg-[#FAF7F2] p-6 sm:p-7"
                >
                  <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#8C5551]">
                    Challenge 0{idx + 1}
                  </p>
                  <p className="mt-2 text-base font-semibold leading-snug text-[#282522]">
                    {c.problem}
                  </p>
                  <div className="mt-4 border-t border-[#282522]/10 pt-4">
                    <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#635C54]">
                      How it was addressed
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#635C54]">
                      {c.resolution}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Next / Previous Case Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-20 grid grid-cols-1 gap-4 border-t border-[#282522]/15 pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/work/${prevProject.id}`}
            data-cursor="Previous"
            className="group rounded-xl border border-[#282522]/15 bg-[#FAF7F2] p-6 transition-colors hover:border-[#8C5551]"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.08em] uppercase text-[#635C54]">
              <ArrowLeft className="h-3.5 w-3.5" /> Previous Case
            </span>
            <p className="mt-2 font-display text-2xl uppercase text-[#282522] group-hover:text-[#8C5551]">
              {prevProject.title}
            </p>
          </Link>

          <Link
            href={`/work/${nextProject.id}`}
            data-cursor="Next"
            className="group rounded-xl border border-[#282522]/15 bg-[#FAF7F2] p-6 text-left transition-colors hover:border-[#8C5551] sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.08em] uppercase text-[#635C54]">
              Next Case <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <p className="mt-2 font-display text-2xl uppercase text-[#282522] group-hover:text-[#8C5551]">
              {nextProject.title}
            </p>
          </Link>
        </nav>
      </main>
    </div>
  )
}
