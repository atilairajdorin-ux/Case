import { HARDWARE } from '../data/hardware'
import { useStore } from '../store'
import { Btn, Eye } from './common'

export function ComponentList({ className = '' }: { className?: string }) {
  const visible = useStore((s) => s.visible)
  const selected = useStore((s) => s.selected)
  const hovered = useStore((s) => s.hovered)
  const select = useStore((s) => s.select)
  const hover = useStore((s) => s.hover)
  const toggleVisible = useStore((s) => s.toggleVisible)
  const setAllVisible = useStore((s) => s.setAllVisible)

  return (
    <div className={`glass rounded-2xl p-3 pointer-events-auto ${className}`}>
      <div className="flex items-center justify-between px-1 pb-2">
        <span className="text-[11px] tracking-[0.3em] text-rog-blue font-semibold">COMPONENTS</span>
        <div className="flex gap-1">
          <button className="text-[11px] text-white/60 hover:text-white px-1" onClick={() => setAllVisible(true)}>
            All
          </button>
          <button className="text-[11px] text-white/60 hover:text-white px-1" onClick={() => setAllVisible(false)}>
            None
          </button>
        </div>
      </div>
      <ul className="space-y-1 max-h-[46vh] overflow-y-auto pr-1">
        {HARDWARE.map((h) => (
          <li
            key={h.id}
            onMouseEnter={() => hover(h.id)}
            onMouseLeave={() => hover(null)}
            className={`flex items-center gap-2 rounded-lg px-2 py-1.5 border transition-colors ${
              selected === h.id
                ? 'border-rog-purple bg-rog-purple/25'
                : hovered === h.id
                  ? 'border-white/20 bg-white/5'
                  : 'border-transparent'
            }`}
          >
            <button
              onClick={() => toggleVisible(h.id)}
              aria-label={`${visible[h.id] ? 'Hide' : 'Show'} ${h.name}`}
              className="text-white/80 hover:text-rog-blue"
            >
              <Eye open={visible[h.id]} />
            </button>
            <button onClick={() => select(h.id)} className="flex-1 text-left leading-tight">
              <span className="block text-sm font-semibold">{h.name}</span>
              <span className="block text-[11px] text-white/45">{h.manufacturer}</span>
            </button>
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: h.accent, boxShadow: `0 0 8px ${h.accent}` }} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function MobileListToggle() {
  const open = useStore((s) => s.panelOpen)
  const set = useStore((s) => s.setPanelOpen)
  return (
    <Btn className="sm:hidden pointer-events-auto" on={open} onClick={() => set(!open)}>
      Components
    </Btn>
  )
}
