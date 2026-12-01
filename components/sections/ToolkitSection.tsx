"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { PROJECTS, TOOLKIT, type ToolkitItem } from "@/lib/projects"

const GROUPS: ToolkitItem["group"][] = [
  "Frontend & 3D",
  "Backend & Systems",
  "ML, Data & DSA",
]

export function ToolkitSection() {
  const [selectedTool, setSelectedTool] = React.useState<ToolkitItem>(TOOLKIT[2])

  const linkedProjects = React.useMemo(
    () =>
      PROJECTS.filter((p) => selectedTool.projects.includes(p.id)),
    [selectedTool],
  )

  return (
    <section
      id="toolkit"
      className="border-t border-[#282522]/15 bg-[#EDE6DA] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#282522]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.14em] uppercase text-[#8C5551]">
              06 / Skills &amp; Toolkit
            </p>
            <h2 className="font-display text-5xl leading-[0.95] uppercase text-[#282522] sm:text-7xl">
              Tools proven{" "}
              <span className="font-editorial-serif font-normal italic lowercase text-[#8C5551]">
                by repositories
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#635C54] sm:text-base">
            No arbitrary percentages or progress bars—select any technology below
            to see the actual codebase where it is used.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Tool Matrix */}
          <div className="space-y-8 lg:col-span-7">
            {GROUPS.map((group) => {
              const items = TOOLKIT.filter((t) => t.group === group)
              return (
                <div key={group}>
                  <h3 className="mb-3 text-xs font-bold tracking-[0.12em] uppercase text-[#635C54]">
                    {group}
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {items.map((item) => {
                      const active = selectedTool.name === item.name
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setSelectedTool(item)}
                          className={`cursor-pointer rounded-lg border p-4 text-left transition-all ${
                            active
                              ? "border-[#282522] bg-[#282522] text-[#F5F0E8] shadow-sm"
                              : "border-[#282522]/15 bg-[#FAF7F2] text-[#282522] hover:border-[#8C5551]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold">{item.name}</span>
                            <span
                              className={`text-[11px] font-semibold uppercase ${
                                active ? "text-[#C9BBA9]" : "text-[#8C5551]"
                              }`}
                            >
                              {item.projects.length}{" "}
                              {item.projects.length === 1 ? "repo" : "repos"}
                            </span>
                          </div>
                          <p
                            className={`mt-1.5 text-xs leading-relaxed ${
                              active ? "text-[#F5F0E8]/80" : "text-[#635C54]"
                            }`}
                          >
                            {item.note}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Linked Repositories Drawer */}
          <aside className="flex flex-col justify-between rounded-xl border border-[#282522]/15 bg-[#FAF7F2] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#8C5551]">
                Applied In
              </p>
              <h3 className="mt-2 font-display text-3xl uppercase text-[#282522] sm:text-4xl">
                {selectedTool.name}
              </h3>
              <p className="mt-2 text-sm text-[#635C54]">{selectedTool.note}</p>

              <div className="mt-6 space-y-3">
                {linkedProjects.map((project) => (
                  <a
                    key={project.id}
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-lg border border-[#282522]/12 bg-[#F5F0E8] p-4 transition-colors hover:border-[#8C5551]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#282522] group-hover:text-[#8C5551]">
                        {project.title}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#635C54] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8C5551]" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#635C54]">
                      {project.subtitle}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-[#282522]/12 pt-5 text-xs text-[#635C54]">
              Every skill listed here corresponds directly to source files on{" "}
              <a
                href="https://github.com/Aashikapandey22"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#8C5551] underline underline-offset-4"
              >
                github.com/Aashikapandey22
              </a>
              .
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
