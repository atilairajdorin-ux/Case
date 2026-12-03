import { Environment, Lightformer } from '@react-three/drei'
import { useStore, LightPreset } from '../store'

interface Preset {
  bg: string
  ambient: number
  key: { color: string; intensity: number }
  rim1: string
  rim2: string
  env: number
  envTint: string
}

const PRESETS: Record<LightPreset, Preset> = {
  studio: { bg: '#0b0c12', ambient: 0.5, key: { color: '#ffffff', intensity: 2.4 }, rim1: '#cfe0ff', rim2: '#ffe9d0', env: 2.2, envTint: '#ffffff' },
  neon: { bg: '#07060f', ambient: 0.28, key: { color: '#d8ccff', intensity: 1.5 }, rim1: '#8b5cf6', rim2: '#22d3ee', env: 1.4, envTint: '#b9a6ff' },
  ice: { bg: '#050a12', ambient: 0.35, key: { color: '#d5f2ff', intensity: 1.9 }, rim1: '#22d3ee', rim2: '#7aa7ff', env: 1.6, envTint: '#bfe9ff' },
  noir: { bg: '#030305', ambient: 0.1, key: { color: '#ffffff', intensity: 0.9 }, rim1: '#ffffff', rim2: '#8b5cf6', env: 0.7, envTint: '#ffffff' },
}

/** Local-only lighting + procedural environment (no external HDRI downloads). */
export function Lights() {
  const p = PRESETS[useStore((s) => s.light)]
  return (
    <>
      <color attach="background" args={[p.bg]} />
      <fog attach="fog" args={[p.bg, 28, 60]} />
      <ambientLight intensity={p.ambient} />
      <directionalLight
        position={[-6, 12, 9]}
        color={p.key.color}
        intensity={p.key.intensity}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={9}
        shadow-camera-bottom={-4}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-bias={-0.0004}
      />
      <pointLight position={[-7, 4, -7]} color={p.rim1} intensity={60} distance={30} decay={2} />
      <pointLight position={[8, 6, 8]} color={p.rim2} intensity={45} distance={30} decay={2} />
      <Environment resolution={256} environmentIntensity={0.9}>
        <group>
          <Lightformer form="rect" intensity={p.env} color={p.envTint} position={[0, 8, 4]} rotation={[Math.PI / 2, 0, 0]} scale={[14, 8, 1]} />
          <Lightformer form="rect" intensity={p.env * 0.8} color={p.rim1} position={[-9, 3, 0]} rotation={[0, Math.PI / 2, 0]} scale={[10, 8, 1]} />
          <Lightformer form="rect" intensity={p.env * 0.8} color={p.rim2} position={[9, 3, 3]} rotation={[0, -Math.PI / 2, 0]} scale={[10, 8, 1]} />
          <Lightformer form="ring" intensity={p.env * 1.2} color="#ffffff" position={[0, 3, 10]} scale={6} />
        </group>
      </Environment>
    </>
  )
}
