import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getProjectById, PROJECTS } from "@/lib/projects"
import { CaseStudyDetailClient } from "@/components/sections/CaseStudyDetailClient"

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.id,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectById(slug)
  if (!project) {
    return { title: "Case Study Not Found — Aashika Pandey" }
  }
  return {
    title: `${project.title} — Case Study · Aashika Pandey`,
    description: project.shortSummary,
  }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const idx = PROJECTS.findIndex((p) => p.id === slug)
  if (idx === -1) notFound()

  const project = PROJECTS[idx]
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length]

  return (
    <CaseStudyDetailClient
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  )
}
