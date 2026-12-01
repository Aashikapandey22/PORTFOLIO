"use client"

import * as React from "react"
import { ArrowUpRight, BookOpen } from "lucide-react"
import { SITE_CONFIG } from "@/lib/site-config"

export function NotesSection() {
  const { notes, currentExplorations } = SITE_CONFIG

  return (
    <section
      id="notes"
      className="border-t border-[#282522]/15 bg-[#FAF7F2] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#282522]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.14em] uppercase text-[#8C5551]">
              05 / Notes &amp; Experiments
            </p>
            <h2 className="font-display text-5xl leading-[0.95] uppercase text-[#282522] sm:text-7xl">
              Digital{" "}
              <span className="font-editorial-serif font-normal italic lowercase text-[#8C5551]">
                notebook
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#635C54] sm:text-base">
            A quiet place for build notes, experiments, and technical write-ups—
            only published entries appear here, with zero fabricated posts.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Entries or Honest Editorial Empty State */}
          <div className="lg:col-span-8">
            {notes.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {notes.map((entry) => (
                  <article
                    key={entry.id}
                    className="flex flex-col justify-between rounded-xl border border-[#282522]/15 bg-[#F5F0E8] p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.1em] uppercase text-[#8C5551]">
                        <span>{entry.tag}</span>
                        <span className="text-[#635C54]">{entry.date}</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl uppercase text-[#282522]">
                        {entry.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#635C54]">
                        {entry.excerpt}
                      </p>
                    </div>
                    {entry.href && (
                      <a
                        href={entry.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-1 text-xs font-bold tracking-[0.07em] uppercase text-[#282522] hover:text-[#8C5551]"
                      >
                        Read note <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="flex h-full flex-col justify-between rounded-xl border border-dashed border-[#282522]/25 bg-[#F5F0E8] p-8 sm:p-10">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#C9BBA9] bg-[#FAF7F2] px-3 py-1 text-[11px] font-bold tracking-[0.08em] uppercase text-[#8C5551]">
                    <BookOpen className="h-3.5 w-3.5" />
                    Notebook Ready · No Published Entries Yet
                  </div>
                  <h3 className="mt-5 font-display text-3xl uppercase text-[#282522] sm:text-4xl">
                    Blank pages waiting for field notes.
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#635C54] sm:text-base">
                    Rather than filling this journal with placeholder essays, the
                    archive stays intentionally open until real write-ups, shader
                    studies, and architecture breakdowns are added to{" "}
                    <code className="rounded bg-[#EDE6DA] px-1.5 py-0.5 text-xs text-[#282522]">
                      lib/site-config.ts
                    </code>
                    .
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#282522]/12 pt-6 text-xs font-semibold tracking-[0.06em] uppercase text-[#635C54]">
                  <span>Schema ready: title · date · tag · excerpt · link</span>
                </div>
              </div>
            )}
          </div>

          {/* Currently Exploring Sidebar (grounded in GitHub profile README) */}
          <aside className="rounded-xl border border-[#282522]/15 bg-[#F5F0E8] p-6 sm:p-8 lg:col-span-4">
            <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#8C5551]">
              Currently Exploring
            </p>
            <h3 className="mt-2 font-display text-3xl uppercase text-[#282522]">
              Active Study Threads
            </h3>
            <ul className="mt-6 space-y-3">
              {currentExplorations.map((topic, i) => (
                <li
                  key={topic}
                  className="flex items-baseline gap-3 border-b border-[#282522]/10 pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="text-xs font-bold text-[#8C5551]">
                    0{i + 1}
                  </span>
                  <span className="text-sm font-medium text-[#282522]">
                    {topic}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
