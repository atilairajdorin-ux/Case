import { Section, useStore } from '../store'

const TABS: { id: Section; label: string; short: string }[] = [
  { id: 'home', label: 'HOME', short: 'Home' },
  { id: 'builder', label: '3D BUILDER', short: 'Builder' },
  { id: 'specs', label: 'HARDWARE SPECS', short: 'Specs' },
  { id: 'exploded', label: 'EXPLODED VIEW', short: 'Exploded' },
  { id: 'gallery', label: 'GALLERY', short: 'Gallery' },
]

export function Nav() {
  const section = useStore((s) => s.section)
  const setSection = useStore((s) => s.setSection)
  return (
    <header className="fixed top-0 inset-x-0 z-30 pointer-events-none">
      <div className="glass mx-2 mt-2 sm:mx-4 sm:mt-3 rounded-xl px-3 sm:px-5 py-2 flex items-center gap-3 pointer-events-auto">
        <button onClick={() => setSection('home')} className="flex items-center gap-2 shrink-0">
          <span className="inline-block w-7 h-7 rounded-md bg-gradient-to-br from-rog-purple to-rog-blue shadow-[0_0_18px_rgba(139,92,246,.7)]" />
          <span className="font-display font-black tracking-widest text-sm hidden sm:inline">ROG HYPERION</span>
        </button>
        <nav className="flex-1 flex justify-end gap-1 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setSection(t.id)}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold tracking-[0.12em] whitespace-nowrap transition-all ${
                section === t.id
                  ? 'bg-rog-purple/30 text-white shadow-[inset_0_-2px_0_#22d3ee]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="hidden md:inline">{t.label}</span>
              <span className="md:hidden">{t.short}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
