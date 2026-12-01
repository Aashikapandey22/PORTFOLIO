"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Terminal, X } from "lucide-react"
import { PROFILE, PROJECTS } from "@/lib/projects"
import { soundEngine } from "@/lib/sound"

type OutputLine = {
  id: number
  kind: "cmd" | "info" | "accent"
  text: string
}

const INITIAL_LINES: OutputLine[] = [
  { id: 1, kind: "accent", text: "aashika@studio ~ interactive console (optional)" },
  { id: 2, kind: "info", text: "Type `help` to inspect commands, or press Esc to close." },
]

export function DevTerminalEgg() {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const [input, setInput] = React.useState("")
  const [lines, setLines] = React.useState<OutputLine[]>(INITIAL_LINES)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const nextId = React.useRef(10)

  const toggleOpen = React.useCallback((force?: boolean) => {
    setOpen((prev) => {
      const next = typeof force === "boolean" ? force : !prev
      if (next) soundEngine.playChime()
      return next
    })
  }, [])

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const typingInInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable

      if (e.key === "Escape" && open) {
        e.preventDefault()
        setOpen(false)
        return
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        toggleOpen()
        return
      }
      if (e.key === "`" && !typingInInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault()
        toggleOpen()
      }
    }

    const onCustomTrigger = () => toggleOpen(true)

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("open-dev-terminal", onCustomTrigger)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("open-dev-terminal", onCustomTrigger)
    }
  }, [open, toggleOpen])

  React.useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [open])

  const append = (entries: Omit<OutputLine, "id">[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => ({ ...entry, id: ++nextId.current })),
    ])
  }

  const runCommand = (raw: string) => {
    const trimmed = raw.trim()
    if (!trimmed) return
    soundEngine.playTick(480)
    append([{ kind: "cmd", text: `$ ${trimmed}` }])

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/)
    const arg = args.join(" ")

    switch (cmd) {
      case "help":
        append([
          { kind: "info", text: "Available commands:" },
          { kind: "info", text: "  whoami         — background & institution" },
          { kind: "info", text: "  projects       — list featured & archive builds" },
          { kind: "info", text: "  open <slug>    — open case study (e.g. open quantex)" },
          { kind: "info", text: "  stack          — core languages & frameworks" },
          { kind: "info", text: "  sound          — toggle ambient & UI audio" },
          { kind: "info", text: "  clear / exit   — clear log or close console" },
        ])
        break
      case "whoami":
        append([
          { kind: "accent", text: `${PROFILE.name} (${PROFILE.handle})` },
          { kind: "info", text: `${PROFILE.role} · ${PROFILE.institution}` },
          { kind: "info", text: "Idea 2.0 Hackathon (Top 2%) · Sports Club · YouTube Vlogs" },
        ])
        break
      case "projects":
        append(
          PROJECTS.map((p) => ({
            kind: "info" as const,
            text: `  ${p.index}  ${p.id.padEnd(15, " ")} ${p.title}${p.liveUrl ? " [LIVE]" : ""}`,
          })),
        )
        break
      case "open": {
        const match = PROJECTS.find(
          (p) => p.id === arg || p.repoName.toLowerCase() === arg,
        )
        if (!match) {
          append([
            {
              kind: "info",
              text: `No project matched "${arg}". Try: electrolarynxx, zombie-api, quantex`,
            },
          ])
        } else {
          append([{ kind: "accent", text: `Opening /work/${match.id}…` }])
          setOpen(false)
          router.push(`/work/${match.id}`)
        }
        break
      }
      case "stack":
        append([
          {
            kind: "info",
            text: "TypeScript, React, Next.js, Three.js / R3F, GSAP, Python, Flask, FastAPI, Java, Spring Boot, C++",
          },
        ])
        break
      case "sound": {
        const nowOn = soundEngine.toggle()
        append([
          { kind: "accent", text: `Audio ${nowOn ? "enabled (ambient + clicks)" : "muted"}.` },
        ])
        break
      }
      case "clear":
        setLines(INITIAL_LINES)
        break
      case "exit":
      case "close":
        setOpen(false)
        break
      default:
        append([{ kind: "info", text: `Command not found: ${cmd}. Try \`help\`.` }])
    }
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Developer console"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-[#282522]/60 p-4 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[#C9BBA9]/30 bg-[#1B1917] text-[#F5F0E8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#F5F0E8]/12 px-4 py-3 text-xs font-bold tracking-[0.08em] uppercase text-[#C9BBA9]">
          <span className="inline-flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-[#8C5551]" />
            aashika.dev — hidden console
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close developer console"
            className="cursor-pointer rounded p-1 text-[#C9BBA9] transition-colors hover:bg-[#F5F0E8]/10 hover:text-[#F5F0E8]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-72 space-y-1.5 overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed">
          {lines.map((line) => (
            <div
              key={line.id}
              className={
                line.kind === "cmd"
                  ? "text-[#C9BBA9]"
                  : line.kind === "accent"
                    ? "text-[#E6A29B]"
                    : "whitespace-pre-wrap text-[#F5F0E8]/85"
              }
            >
              {line.text}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            runCommand(input)
            setInput("")
          }}
          className="flex items-center gap-2 border-t border-[#F5F0E8]/12 px-4 py-3 font-mono text-xs"
        >
          <span className="text-[#8C5551]">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type `help` or `projects`..."
            aria-label="Console command input"
            className="w-full bg-transparent text-[#F5F0E8] placeholder-[#C9BBA9]/45 outline-none"
          />
        </form>
      </div>
    </div>
  )
}
