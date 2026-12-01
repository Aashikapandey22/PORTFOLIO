"use client"

import * as React from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { ContactShadows, OrbitControls } from "@react-three/drei"
import * as THREE from "three"
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion"

export type ArtifactSceneType = "electrolarynx" | "zombie-lattice" | "quantex-surface"

const FINISHES = [
  { id: "titanium", name: "Titanium Silver", body: "#C4C4CC", grip: "#82828C", metalness: 0.9, roughness: 0.22 },
  { id: "graphite", name: "Graphite Black", body: "#262529", grip: "#45454F", metalness: 0.85, roughness: 0.25 },
  { id: "arctic", name: "Arctic White", body: "#ECEFF4", grip: "#94A3B8", metalness: 0.45, roughness: 0.36 },
  { id: "medical", name: "Medical Blue", body: "#3B5F8A", grip: "#2E4A6E", metalness: 0.55, roughness: 0.32 },
] as const

function canCreateWebGLContext(): boolean {
  if (typeof document === "undefined") return false
  try {
    const canvas = document.createElement("canvas")
    return !!(
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl")
    )
  } catch {
    return false
  }
}

class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

/** Pure three-point studio light rig (zero external HDR fetches). */
function StudioEnvironment() {
  return (
    <>
      <hemisphereLight args={["#FAF7F2", "#3E3B7A", 1.15]} />
      <directionalLight position={[-5, 3, 4]} intensity={0.85} color="#FFF7ED" />
      <directionalLight position={[0, -4, -5]} intensity={0.65} color="#8C5551" />
    </>
  )
}

function ElectrolarynxScene({
  exploded,
  finishIdx,
  reducedMotion,
}: {
  exploded: boolean
  finishIdx: number
  reducedMotion: boolean
}) {
  const rootRef = React.useRef<THREE.Group>(null)
  const topShellRef = React.useRef<THREE.Group>(null)
  const speakerRef = React.useRef<THREE.Mesh>(null)
  const motorRef = React.useRef<THREE.Mesh>(null)
  const batteryRef = React.useRef<THREE.Mesh>(null)
  const bottomShellRef = React.useRef<THREE.Group>(null)
  const pulseRef = React.useRef<THREE.Mesh>(null)

  const finish = FINISHES[finishIdx] ?? FINISHES[0]
  const bodyColor = React.useMemo(() => new THREE.Color(finish.body), [finish.body])
  const gripColor = React.useMemo(() => new THREE.Color(finish.grip), [finish.grip])

  useFrame((state, delta) => {
    const t = Math.min(delta * 5, 1)
    if (rootRef.current && !reducedMotion) {
      rootRef.current.rotation.y += delta * 0.28
    }
    const factor = exploded ? 1 : 0
    if (topShellRef.current) {
      topShellRef.current.position.y = THREE.MathUtils.lerp(topShellRef.current.position.y, factor * 0.72, t)
    }
    if (speakerRef.current) {
      speakerRef.current.position.y = THREE.MathUtils.lerp(speakerRef.current.position.y, 0.52 + factor * 0.36, t)
    }
    if (motorRef.current) {
      motorRef.current.position.y = THREE.MathUtils.lerp(motorRef.current.position.y, 0.08 + factor * 0.05, t)
    }
    if (batteryRef.current) {
      batteryRef.current.position.y = THREE.MathUtils.lerp(batteryRef.current.position.y, -0.52 - factor * 0.34, t)
    }
    if (bottomShellRef.current) {
      bottomShellRef.current.position.y = THREE.MathUtils.lerp(bottomShellRef.current.position.y, -factor * 0.72, t)
    }
    if (pulseRef.current) {
      pulseRef.current.visible = exploded && !reducedMotion
      if (pulseRef.current.visible) {
        const u = (state.clock.elapsedTime * 0.75) % 1
        pulseRef.current.position.y = THREE.MathUtils.lerp(-0.85, 0.85, u)
      }
    }
  })

  return (
    <group ref={rootRef} rotation={[0.18, -0.4, -0.18]}>
      <group ref={topShellRef}>
        <mesh position={[0, 0.88, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.42, 0.48, 36]} />
          <meshStandardMaterial color={bodyColor} metalness={finish.metalness} roughness={finish.roughness} />
        </mesh>
        <mesh position={[0, 1.15, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.38, 0.14, 36]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.65} metalness={0.3} roughness={0.2} />
        </mesh>
      </group>

      <mesh ref={speakerRef} position={[0, 0.52, 0]} castShadow>
        <cylinderGeometry args={[0.29, 0.24, 0.28, 32]} />
        <meshStandardMaterial color="#8C5551" metalness={0.65} roughness={0.35} />
      </mesh>

      <mesh ref={motorRef} position={[0, 0.08, 0]} castShadow>
        <cylinderGeometry args={[0.23, 0.23, 0.42, 24]} />
        <meshStandardMaterial color="#C9BBA9" metalness={0.85} roughness={0.28} />
      </mesh>

      <mesh ref={batteryRef} position={[0, -0.52, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.25, 0.55, 24]} />
        <meshStandardMaterial color="#27264D" metalness={0.4} roughness={0.45} />
      </mesh>

      <group ref={bottomShellRef}>
        <mesh position={[0, -0.15, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.4, 0.95, 36, 1, true]} />
          <meshStandardMaterial
            color={gripColor}
            metalness={0.15}
            roughness={0.82}
            transparent
            opacity={exploded ? 0.28 : 0.94}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, -0.82, 0]} castShadow>
          <cylinderGeometry args={[0.4, 0.34, 0.42, 36]} />
          <meshStandardMaterial color={bodyColor} metalness={finish.metalness} roughness={finish.roughness} />
        </mesh>
      </group>

      <mesh ref={pulseRef} position={[0.28, 0, 0]} visible={false}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={3} toneMapped={false} />
      </mesh>
    </group>
  )
}

function ZombieLatticeScene({ reducedMotion }: { reducedMotion: boolean }) {
  const globeRef = React.useRef<THREE.Group>(null)

  const { arcs, nodes } = React.useMemo(() => {
    const coords: [number, number, string][] = [
      [38.9, -77.4, "#8C5551"],
      [48.8, 2.3, "#27264D"],
      [19.07, 72.87, "#8C5551"],
      [35.67, 139.65, "#3E3B7A"],
      [1.35, 103.8, "#8C5551"],
      [-33.86, 151.2, "#282522"],
      [37.77, -122.41, "#8C5551"],
      [51.5, -0.12, "#27264D"],
    ]
    const toVec = (lat: number, lon: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180)
      const theta = (lon + 180) * (Math.PI / 180)
      return new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta),
      )
    }
    const radius = 1.18
    const pts = coords.map(([lat, lon, color]) => ({ pos: toVec(lat, lon, radius), color }))
    const pairs = [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
      [4, 5],
      [6, 3],
      [7, 0],
    ]
    const arcGeos = pairs.map(([a, b]) => {
      const p1 = pts[a].pos
      const p2 = pts[b].pos
      const mid = p1.clone().add(p2).multiplyScalar(0.5).normalize().multiplyScalar(radius * 1.32)
      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2)
      return {
        geo: new THREE.TubeGeometry(curve, 32, 0.014, 8, false),
        color: a % 2 === 0 ? "#8C5551" : "#27264D",
      }
    })
    return { arcs: arcGeos, nodes: pts }
  }, [])

  React.useEffect(() => {
    return () => {
      arcs.forEach((a) => a.geo.dispose())
    }
  }, [arcs])

  useFrame((_, delta) => {
    if (globeRef.current && !reducedMotion) {
      globeRef.current.rotation.y += delta * 0.22
    }
  })

  return (
    <group ref={globeRef} rotation={[0.2, 0.5, -0.1]}>
      <mesh>
        <sphereGeometry args={[1.16, 32, 32]} />
        <meshStandardMaterial color="#EDE6DA" roughness={0.75} metalness={0.08} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.18, 22, 16]} />
        <meshBasicMaterial color="#282522" wireframe transparent opacity={0.16} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.45, 0.008, 12, 80]} />
        <meshBasicMaterial color="#8C5551" transparent opacity={0.45} />
      </mesh>
      {nodes.map((node, idx) => (
        <mesh key={idx} position={node.pos}>
          <sphereGeometry args={[0.048, 14, 14]} />
          <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.45} />
        </mesh>
      ))}
      {arcs.map((arc, idx) => (
        <mesh key={idx} geometry={arc.geo}>
          <meshStandardMaterial color={arc.color} roughness={0.4} metalness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

function QuantexSurfaceScene({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = React.useRef<THREE.Group>(null)

  const bars = React.useMemo(() => {
    const heights = [0.6, 0.85, 0.72, 1.15, 0.96, 1.38, 1.56, 1.24, 1.72, 1.48, 1.85, 1.62]
    return heights.map((h, i) => ({
      x: (i - 5.5) * 0.24,
      h,
      bullish: i === 0 || h >= heights[i - 1],
    }))
  }, [])

  useFrame((state) => {
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.24 - 0.35
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.04 - 0.15
    } else if (groupRef.current) {
      groupRef.current.rotation.y = -0.35
      groupRef.current.position.y = -0.15
    }
  })

  return (
    <group ref={groupRef} rotation={[0.22, -0.35, 0]}>
      <mesh position={[0, -0.68, 0]} receiveShadow>
        <boxGeometry args={[3.2, 0.08, 1.3]} />
        <meshStandardMaterial color="#282522" metalness={0.2} roughness={0.65} />
      </mesh>
      {bars.map((b, i) => (
        <group key={i} position={[b.x, -0.64 + b.h / 2, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.16, b.h, 0.24]} />
            <meshStandardMaterial
              color={b.bullish ? "#27264D" : "#8C5551"}
              metalness={0.35}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, 0, -0.38]} castShadow>
            <boxGeometry args={[0.12, b.h * 0.62, 0.14]} />
            <meshStandardMaterial color="#C9BBA9" metalness={0.2} roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function ArtifactFallback({
  sceneType,
  exploded,
  finishIdx,
}: {
  sceneType: ArtifactSceneType
  exploded: boolean
  finishIdx: number
}) {
  const finish = FINISHES[finishIdx] ?? FINISHES[0]
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#EDE6DA] p-6 text-[#282522]">
      {sceneType === "electrolarynx" && (
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center gap-1.5">
            <div className="h-8 w-16 rounded-t-full border border-[#282522]/25" style={{ backgroundColor: finish.body }} />
            <div className={`h-5 w-11 rounded border border-[#282522]/25 bg-[#8C5551] transition-transform ${exploded ? "-translate-y-1" : ""}`} />
            <div className="h-9 w-9 rounded border border-[#282522]/25 bg-[#C9BBA9]" />
            <div className={`h-10 w-10 rounded border border-[#282522]/25 bg-[#27264D] transition-transform ${exploded ? "translate-y-1" : ""}`} />
            <div className="h-7 w-16 rounded-b-full border border-[#282522]/25" style={{ backgroundColor: finish.body }} />
          </div>
          <div className="space-y-1 text-xs font-semibold tracking-wider uppercase text-[#635C54]">
            <p className="text-[#282522]">Electrolarynx Layer Study</p>
            <p>Finish: {finish.name}</p>
            <p>State: {exploded ? "Exploded" : "Assembled"}</p>
          </div>
        </div>
      )}
      {sceneType === "zombie-lattice" && (
        <svg viewBox="0 0 280 200" className="h-52 w-72">
          <circle cx="140" cy="100" r="76" fill="none" stroke="#282522" strokeOpacity="0.22" strokeWidth="1.2" />
          <ellipse cx="140" cy="100" rx="76" ry="28" fill="none" stroke="#282522" strokeOpacity="0.18" />
          <ellipse cx="140" cy="100" rx="34" ry="76" fill="none" stroke="#282522" strokeOpacity="0.18" />
          <path d="M84,84 Q140,26 196,80" fill="none" stroke="#8C5551" strokeWidth="2.2" />
          <path d="M92,126 Q142,58 192,120" fill="none" stroke="#27264D" strokeWidth="2" />
          <circle cx="84" cy="84" r="4.5" fill="#8C5551" />
          <circle cx="196" cy="80" r="4.5" fill="#8C5551" />
          <circle cx="92" cy="126" r="4" fill="#27264D" />
          <circle cx="192" cy="120" r="4" fill="#27264D" />
        </svg>
      )}
      {sceneType === "quantex-surface" && (
        <div className="flex h-36 items-end gap-2 border-b-2 border-[#282522] px-4 pb-2">
          {[42, 58, 48, 76, 64, 90, 102, 82, 114, 96, 122, 108].map((h, idx) => (
            <div
              key={idx}
              className="w-3 rounded-t-sm"
              style={{
                height: `${h}px`,
                backgroundColor: idx % 3 === 2 ? "#8C5551" : "#27264D",
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function ProjectArtifactCanvas({ sceneType }: { sceneType: ArtifactSceneType }) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [inView, setInView] = React.useState(false)
  const [hasEntered, setHasEntered] = React.useState(false)
  const [webglReady, setWebglReady] = React.useState<boolean | null>(null)
  const reducedMotion = usePrefersReducedMotion()
  const [exploded, setExploded] = React.useState(true)
  const [finishIdx, setFinishIdx] = React.useState(0)

  React.useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[entries.length - 1]?.isIntersecting ?? false
        setInView(visible)
        if (visible) {
          setHasEntered(true)
          setWebglReady((prev) => (prev === null ? canCreateWebGLContext() : prev))
        }
      },
      { rootMargin: "220px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const fallback = <ArtifactFallback sceneType={sceneType} exploded={exploded} finishIdx={finishIdx} />

  return (
    <div
      ref={containerRef}
      className="relative h-[340px] w-full overflow-hidden rounded-lg border border-[#282522]/15 bg-[#EDE6DA] sm:h-[400px]"
    >
      {hasEntered && webglReady ? (
        <WebGLErrorBoundary fallback={fallback}>
          <Canvas
            shadows
            dpr={[1, 1.75]}
            frameloop={inView ? "always" : "demand"}
            camera={{ position: [0, 0.55, 3.7], fov: 38 }}
          >
            <ambientLight intensity={0.75} />
            <directionalLight position={[4, 6, 4]} intensity={1.35} castShadow />
            <directionalLight position={[-4, -2, -3]} intensity={0.4} color="#3E3B7A" />
            <StudioEnvironment />

            {sceneType === "electrolarynx" && (
              <ElectrolarynxScene exploded={exploded} finishIdx={finishIdx} reducedMotion={reducedMotion} />
            )}
            {sceneType === "zombie-lattice" && <ZombieLatticeScene reducedMotion={reducedMotion} />}
            {sceneType === "quantex-surface" && <QuantexSurfaceScene reducedMotion={reducedMotion} />}

            <ContactShadows position={[0, -1.35, 0]} opacity={0.28} scale={6} blur={2.4} far={3} />
            <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI * 0.68} minPolarAngle={Math.PI * 0.25} />
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        fallback
      )}

      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between text-[11px] font-semibold tracking-[0.08em] uppercase text-[#635C54]">
        <span>{webglReady ? "Interactive 3D · Drag to orbit" : "Architectural Layer Study"}</span>
        <span className="rounded-full border border-[#282522]/15 bg-[#F5F0E8]/85 px-2.5 py-0.5 text-[#282522]">
          {webglReady ? "WebGL" : "2D Study"}
        </span>
      </div>

      {sceneType === "electrolarynx" && (
        <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#282522]/15 bg-[#F5F0E8]/90 px-3 py-2 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setExploded((v) => !v)}
            className="cursor-pointer rounded bg-[#282522] px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase text-[#F5F0E8] transition-colors hover:bg-[#8C5551]"
          >
            {exploded ? "Assemble Shell" : "Explode Layers"}
          </button>
          <div className="flex items-center gap-1.5" aria-label="Anodized finish variants">
            {FINISHES.map((f, idx) => (
              <button
                key={f.id}
                type="button"
                title={f.name}
                aria-label={f.name}
                onClick={() => setFinishIdx(idx)}
                className={`h-5 w-5 cursor-pointer rounded-full border transition-transform ${
                  finishIdx === idx ? "scale-110 border-[#8C5551] ring-2 ring-[#8C5551]/40" : "border-[#282522]/30"
                }`}
                style={{ backgroundColor: f.body }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
