import { byId } from '../data/hardware'
import { useStore } from '../store'
import { Btn, Eye } from './common'

export function InfoPanel() {
  const selected = useStore((s) => s.selected)
  const select = useStore((s) => s.select)
  const visible = useStore((s) => s.visible)
  const toggleVisible = useStore((s) => s.toggleVisible)
  const flyTo = useStore((s) => s.flyTo)
  const exploded = useStore((s) => s.exploded)
  if (!selected) return null
  const h = byId(selected)

  return (
    <aside
      className="pointer-events-auto glass rounded-2xl p-4 sm:p-5 overflow-y-auto fixed z-20
                 inset-x-2 bottom-2 max-h-[48vh]
                 sm:inset-x-auto sm:right-4 sm:top-20 sm:bottom-24 sm:w-[22rem] sm:max-h-none"
      style={{ borderColor: h.accent + '66', boxShadow: `0 0 40px ${h.accent}22, 0 8px 40px rgba(0,0,0,.5)` }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span
            className="inline-block text-[10px] font-bold tracking-[0.25em] px-2 py-0.5 rounded-full border"
            style={{ color: h.accent, borderColor: h.accent + '88' }}
          >
            {h.category.toUpperCase()}
          </span>
          <h3 className="font-display font-bold text-lg mt-2 leading-tight">{h.name}</h3>
        </div>
        <button onClick={() => select(null)} aria-label="Close" className="text-white/60 hover:text-white text-2xl leading-none">
          ×
        </button>
      </div>

      <dl className="mt-3 text-sm grid grid-cols-[6.5rem_1fr] gap-y-1.5">
        <dt className="text-white/50">Manufacturer</dt>
        <dd className="font-semibold">{h.manufacturer}</dd>
        <dt className="text-white/50">Model</dt>
        <dd className="font-semibold">{h.model}</dd>
        <dt className="text-white/50">Position</dt>
        <dd>{h.position}</dd>
      </dl>

      <p className="mt-3 text-sm text-white/75 leading-relaxed">{h.description}</p>

      <div className="mt-4 text-[11px] tracking-[0.25em] text-rog-blue font-semibold">SPECIFICATIONS</div>
      <table className="mt-1 w-full text-sm">
        <tbody>
          {h.specs.map(([k, v]) => (
            <tr key={k} className="border-t border-white/10">
              <td className="py-1.5 pr-3 text-white/50 align-top w-[40%]">{k}</td>
              <td className="py-1.5 font-medium">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 flex flex-wrap gap-2">
        {!exploded && (
          <Btn onClick={() => flyTo(h.focus.pos, h.focus.target)}>Focus camera</Btn>
        )}
        <Btn onClick={() => toggleVisible(h.id)} className="flex items-center gap-1.5">
          <Eye open={visible[h.id]} /> {visible[h.id] ? 'Hide' : 'Show'}
        </Btn>
      </div>
    </aside>
  )
}
