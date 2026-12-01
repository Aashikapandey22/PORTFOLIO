"use client"

import * as React from "react"
import { Volume2, VolumeX } from "lucide-react"
import { soundEngine } from "@/lib/sound"

const subscribe = (cb: () => void) => soundEngine.subscribe(() => cb())
const getSnapshot = () => soundEngine.isEnabled()
const getServerSnapshot = () => false

export function SoundToggle({ compact = false }: { compact?: boolean }) {
  const enabled = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  )

  return (
    <button
      type="button"
      aria-pressed={enabled}
      aria-label={
        enabled
          ? "Mute ambient and UI sound"
          : "Enable subtle ambient and UI sound"
      }
      onClick={() => soundEngine.toggle()}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#282522]/18 px-2.5 py-1 text-[11px] font-bold tracking-[0.07em] uppercase text-[#282522] transition-colors hover:border-[#8C5551] hover:text-[#8C5551]"
    >
      {enabled ? (
        <Volume2 className="h-3.5 w-3.5 text-[#8C5551]" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-[#635C54]" />
      )}
      {!compact && <span>{enabled ? "Sound On" : "Sound Off"}</span>}
    </button>
  )
}
