"use client"

import * as React from "react"
import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero"
import { FloatingNav } from "@/components/ui/FloatingNav"
import { StudioLoader } from "@/components/ui/StudioLoader"
import { CustomCursor } from "@/components/ui/CustomCursor"
import { DevTerminalEgg } from "@/components/ui/DevTerminalEgg"
import { SceneTransitionBridge } from "@/components/ui/SceneTransitionBridge"
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection"
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection"
import { TimelineSection } from "@/components/sections/TimelineSection"
import { AboutSection } from "@/components/sections/AboutSection"
import { NotesSection } from "@/components/sections/NotesSection"
import { ToolkitSection } from "@/components/sections/ToolkitSection"
import { ContactSection } from "@/components/sections/ContactSection"
import { PROFILE, PROJECTS } from "@/lib/projects"

export function PortfolioShell() {
  const [requestedIndex, setRequestedIndex] = React.useState<number | null>(null)

  const helixProjects: HelixProject[] = React.useMemo(
    () =>
      PROJECTS.map((project) => ({
        src: project.previewImage,
        title: project.repoName,
        tag: project.category.split("&")[0].trim(),
        href: "#work",
      })),
    [],
  )

  const handleSelectProject = React.useCallback((_project: HelixProject, index: number) => {
    setRequestedIndex(index)
    const workEl = document.getElementById("work")
    if (workEl) {
      workEl.scrollIntoView({ behavior: "smooth" })
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#F5F0E8] text-[#282522]">
      <StudioLoader />
      <CustomCursor />
      <DevTerminalEgg />
      <FloatingNav />

      <main>
        <HelixRibbonHero
          greeting="Hey, I'm"
          name={PROFILE.shortName}
          portrait={PROFILE.stagePhoto}
          portraitAlt={PROFILE.stagePhotoAlt}
          projects={helixProjects}
          brand={PROFILE.name}
          links={[
            { label: "Home", href: "#top" },
            { label: "Work", href: "#work" },
            { label: "About", href: "#about" },
            { label: "Contact", href: "#contact" },
          ]}
          cta={{ label: "Explore Work ↓", href: "#work" }}
          count={`( ${PROJECTS.length} Builds )`}
          bio="IT student at ITM Skills University crafting 3D web experiences, AI systems, and full-stack software."
          scrollHint="Scroll to explore ↓"
          background="#F5F0E8"
          foreground="#282522"
          accent="#8C5551"
          fontHref={null}
          screens={4}
          onSelectProject={handleSelectProject}
        />

        <SelectedWorkSection requestedIndex={requestedIndex} />
        <CaseStudiesSection />
        <SceneTransitionBridge />
        <TimelineSection />
        <AboutSection />
        <NotesSection />
        <ToolkitSection />
      </main>

      <ContactSection />
    </div>
  )
}
