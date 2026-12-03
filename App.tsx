import { Scene } from './three/Scene'
import { Nav } from './ui/Nav'
import { InfoPanel } from './ui/InfoPanel'
import { Builder, Exploded, Gallery, Home, Specs } from './ui/Sections'
import { useStore } from './store'
import { byId } from './data/hardware'

export default function App() {
  const section = useStore((s) => s.section)
  const hovered = useStore((s) => s.hovered)
  return (
    <div className="fixed inset-0 bg-anim">
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>
      <div className="absolute inset-0 z-[1] pointer-events-none bg-anim opacity-70 mix-blend-screen" />
      <Nav />
      {section === 'home' && <Home />}
      {section === 'builder' && <Builder />}
      {section === 'specs' && <Specs />}
      {section === 'exploded' && <Exploded />}
      {section === 'gallery' && <Gallery />}
      {section !== 'specs' && <InfoPanel />}
      {hovered && section !== 'specs' && <HoverTag id={hovered} />}
    </div>
  )
}

function HoverTag({ id }: { id: string }) {
  const h = byId(id)
  return (
    <div className="fixed z-30 top-[4.5rem] left-1/2 -translate-x-1/2 glass rounded-full px-4 py-1.5 text-xs font-semibold pointer-events-none">
      <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ background: h.accent }} />
      {h.name} <span className="text-white/50">· {h.manufacturer}</span>
    </div>
  )
}
