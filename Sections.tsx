import { HARDWARE } from '../data/hardware'
import { HOME_VIEW, VIEWS, useStore } from '../store'
import { Btn, SectionTitle } from './common'
import { ComponentList, MobileListToggle } from './ComponentList'
import { LightButtons, MiscButtons, RgbControls, ViewButtons } from './Controls'

/* ───────────────────────── HOME ───────────────────────── */
export function Home() {
  const setSection = useStore((s) => s.setSection)
  const autoRotate = useStore((s) => s.autoRotate)
  const setAutoRotate = useStore((s) => s.setAutoRotate)
  const resetCamera = useStore((s) => s.resetCamera)
  const stats = [
    ['16C / 32T', 'Ryzen 9 9950X3D'],
    ['256 GB', 'DDR5-6000'],
    ['96 GB', 'GDDR7 VRAM'],
    ['24 TB', 'NVMe + SATA'],
    ['1600 W', 'Titanium PSU'],
  ]
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 p-3 sm:p-8 pointer-events-none flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
      <div className="glass rounded-2xl p-4 sm:p-6 max-w-xl pointer-events-auto">
        <div className="text-[11px] tracking-[0.35em] text-rog-blue font-semibold">ASUS ROG HYPERION GR701 · WHITE</div>
        <h1 className="font-display font-black text-2xl sm:text-4xl leading-tight mt-1 title-grad">
          ROG HYPERION
          <br />
          ULTIMATE WORKSTATION
        </h1>
        <p className="text-sm sm:text-base text-white/70 mt-2 hidden sm:block">
          A fully interactive 3D model of the build. Drag to rotate, scroll to zoom, right-drag to pan, and click any part to inspect it.
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-3">
          {stats.map(([a, b]) => (
            <div key={a} className="rounded-lg bg-white/5 border border-white/10 px-2 py-1.5">
              <div className="font-display text-xs sm:text-sm font-bold">{a}</div>
              <div className="text-[10px] text-white/50 leading-tight">{b}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          <Btn on onClick={() => setSection('builder')}>
            Open 3D builder
          </Btn>
          <Btn onClick={() => setSection('exploded')}>Exploded view</Btn>
          <Btn onClick={() => setSection('specs')}>Hardware specs</Btn>
        </div>
      </div>
      <div className="flex gap-2 pointer-events-auto self-end">
        <Btn on={autoRotate} onClick={() => setAutoRotate(!autoRotate)}>
          Auto-rotate
        </Btn>
        <Btn onClick={resetCamera}>Reset camera</Btn>
      </div>
    </div>
  )
}

/* ───────────────────────── BUILDER ───────────────────────── */
export function Builder() {
  const panelOpen = useStore((s) => s.panelOpen)
  return (
    <>
      {panelOpen && (
        <div className="fixed z-20 left-2 top-20 w-56 sm:left-4 sm:w-64">
          <ComponentList />
        </div>
      )}
      <div className="fixed z-10 inset-x-0 bottom-0 p-2 sm:p-4 pointer-events-none">
        <div className="glass rounded-2xl p-2.5 sm:p-3 pointer-events-auto mx-auto max-w-fit overflow-x-auto max-w-full">
          <div className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-x-4 gap-y-2">
            <MobileListToggle />
            <ViewButtons />
            <MiscButtons />
            <RgbControls />
          </div>
        </div>
      </div>
    </>
  )
}

/* ───────────────────────── SPECS ───────────────────────── */
export function Specs() {
  const select = useStore((s) => s.select)
  const setSection = useStore((s) => s.setSection)
  const flyTo = useStore((s) => s.flyTo)
  const inspect = (id: string) => {
    const h = HARDWARE.find((x) => x.id === id)!
    setSection('builder')
    select(id)
    flyTo(h.focus.pos, h.focus.target)
  }
  return (
    <div className="fixed inset-0 z-10 overflow-y-auto bg-black/70 backdrop-blur-sm pt-20 pb-10 px-3 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionTitle kicker="COMPLETE BUILD SHEET" title="HARDWARE SPECS" />
        <p className="text-white/60 mt-2 max-w-2xl text-sm">
          Every component of the ROG Hyperion Ultimate Workstation. Use “Inspect in 3D” to jump to a part inside the model.
        </p>
        <div className="grid gap-4 mt-6 sm:grid-cols-2 xl:grid-cols-3">
          {HARDWARE.map((h) => (
            <article key={h.id} className="glass rounded-2xl p-5 flex flex-col" style={{ borderColor: h.accent + '40' }}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-[0.25em]" style={{ color: h.accent }}>
                  {h.category.toUpperCase()}
                </span>
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: h.accent, boxShadow: `0 0 10px ${h.accent}` }} />
              </div>
              <h3 className="font-display font-bold text-lg mt-1">{h.name}</h3>
              <div className="text-sm text-white/55">{h.manufacturer}</div>
              <div className="text-sm font-semibold mt-0.5">{h.model}</div>
              <table className="w-full text-sm mt-3">
                <tbody>
                  {h.specs.map(([k, v]) => (
                    <tr key={k} className="border-t border-white/10">
                      <td className="py-1 pr-3 text-white/50 align-top w-[40%]">{k}</td>
                      <td className="py-1">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-xs text-white/50 mt-3">
                <span className="text-white/70 font-semibold">Position: </span>
                {h.position}
              </p>
              <div className="mt-auto pt-4">
                <Btn on onClick={() => inspect(h.id)}>
                  Inspect in 3D
                </Btn>
              </div>
            </article>
          ))}
        </div>
        <p className="text-[11px] text-white/35 mt-6">
          Specifications are summarised from manufacturer-published figures; confirm exact values on each vendor’s product page.
        </p>
      </div>
    </div>
  )
}

/* ───────────────────────── EXPLODED ───────────────────────── */
export function Exploded() {
  const exploded = useStore((s) => s.exploded)
  const setExploded = useStore((s) => s.setExploded)
  const selected = useStore((s) => s.selected)
  const select = useStore((s) => s.select)
  const flyTo = useStore((s) => s.flyTo)
  return (
    <>
      <div className="fixed z-10 left-0 top-20 p-2 sm:p-4 pointer-events-none">
        <div className="glass rounded-2xl p-4 pointer-events-auto max-w-xs">
          <SectionTitle kicker="SEPARATED IN 3D SPACE" title="EXPLODED VIEW" />
          <p className="text-xs text-white/60 mt-2 hidden sm:block">
            Each part floats away from the board on its own axis. Click any part, or use the list below.
          </p>
          <div className="mt-3 flex gap-2">
            <Btn on={exploded} onClick={() => setExploded(!exploded)}>
              {exploded ? 'Assemble' : 'Explode'}
            </Btn>
            <Btn onClick={() => flyTo([-13, 8, 17], [-0.5, 3.2, 0])}>Reset camera</Btn>
          </div>
        </div>
      </div>
      <div className="fixed z-10 inset-x-0 bottom-0 p-2 sm:p-4 pointer-events-none">
        <div className="glass rounded-2xl p-2.5 pointer-events-auto mx-auto max-w-full w-fit overflow-x-auto">
          <div className="flex gap-1.5">
            {HARDWARE.filter((h) => h.id !== 'cables').map((h) => (
              <Btn key={h.id} on={selected === h.id} onClick={() => select(h.id)}>
                <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ background: h.accent }} />
                {h.category === 'Storage' || h.category === 'Cooling' ? h.name : h.category}
              </Btn>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

/* ───────────────────────── GALLERY ───────────────────────── */
type Shot = {
  name: string
  note: string
  pos: [number, number, number]
  target: [number, number, number]
  light: 'studio' | 'neon' | 'ice' | 'noir'
  color: string
  mode: 'static' | 'breath' | 'wave' | 'rainbow'
  exploded?: boolean
  glass?: boolean
  grad: string
}

const SHOTS: Shot[] = [
  { name: 'Hero three-quarter', note: 'Studio lighting', ...HOME_VIEW, light: 'studio', color: '#8b5cf6', mode: 'static', grad: 'from-white/30 to-rog-purple/40' },
  { name: 'Neon glass side', note: 'Wave RGB', pos: VIEWS.left.pos, target: VIEWS.left.target, light: 'neon', color: '#8b5cf6', mode: 'wave', grad: 'from-rog-purple/60 to-rog-blue/30' },
  { name: 'Front airflow', note: 'Ice blue', pos: VIEWS.front.pos, target: VIEWS.front.target, light: 'ice', color: '#22d3ee', mode: 'static', grad: 'from-rog-blue/50 to-blue-900/40' },
  { name: 'Top-down', note: 'Noir breathing', pos: VIEWS.top.pos, target: VIEWS.top.target, light: 'noir', color: '#ffffff', mode: 'breath', grad: 'from-white/20 to-black' },
  { name: 'CPU block macro', note: 'Pump head & RAM', pos: [-4.5, 5.0, 1.5], target: [1.1, 4.3, -1.1], light: 'studio', color: '#22d3ee', mode: 'static', grad: 'from-orange-500/40 to-rog-blue/30' },
  { name: 'GPU edge macro', note: 'Rainbow cycle', pos: [-5.5, 3.8, 3.5], target: [0.2, 3.0, -0.8], light: 'neon', color: '#8b5cf6', mode: 'rainbow', grad: 'from-lime-500/40 to-rog-purple/40' },
  { name: 'Rear I/O', note: 'Noir magenta', pos: VIEWS.back.pos, target: VIEWS.back.target, light: 'noir', color: '#ff2d6f', mode: 'breath', grad: 'from-pink-600/50 to-black' },
  { name: 'Exploded hero', note: 'Neon wave', pos: [-13, 8, 17], target: [-0.5, 3.2, 0], light: 'neon', color: '#22d3ee', mode: 'wave', exploded: true, grad: 'from-rog-blue/40 to-rog-purple/50' },
]

export function Gallery() {
  const apply = (s: Shot) => {
    useStore.setState({
      light: s.light,
      rgbColor: s.color,
      rgbMode: s.mode,
      rgbOn: true,
      exploded: !!s.exploded,
      autoRotate: false,
      selected: null,
    })
    useStore.getState().flyTo(s.pos, s.target)
  }
  return (
    <>
      <div className="fixed z-10 left-0 top-20 p-2 sm:p-4 pointer-events-none">
        <div className="glass rounded-2xl p-4 pointer-events-auto max-w-xs">
          <SectionTitle kicker="CAMERA & LIGHTING PRESETS" title="GALLERY" />
          <div className="text-[11px] tracking-[0.25em] text-white/50 mt-3 mb-1.5">LIGHTING</div>
          <LightButtons />
          <div className="text-[11px] tracking-[0.25em] text-white/50 mt-3 mb-1.5">RGB</div>
          <div className="overflow-x-auto">
            <RgbControls />
          </div>
          <div className="mt-3">
            <MiscButtons compact />
          </div>
        </div>
      </div>
      <div className="fixed z-10 inset-x-0 bottom-0 p-2 sm:p-4 pointer-events-none">
        <div className="flex gap-2 sm:gap-3 overflow-x-auto pointer-events-auto pb-1">
          {SHOTS.map((s) => (
            <button
              key={s.name}
              onClick={() => apply(s)}
              className="glass rounded-xl shrink-0 w-36 sm:w-44 text-left overflow-hidden transition-transform hover:-translate-y-1"
            >
              <div className={`h-14 sm:h-20 bg-gradient-to-br ${s.grad}`} />
              <div className="p-2.5">
                <div className="font-display text-xs font-bold">{s.name}</div>
                <div className="text-[11px] text-white/50">{s.note}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
