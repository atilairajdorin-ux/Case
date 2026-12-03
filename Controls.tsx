import { LightPreset, RgbMode, VIEWS, useStore } from '../store'
import { Btn } from './common'

const SWATCHES = ['#8b5cf6', '#22d3ee', '#ffffff', '#ff2d6f', '#22c55e', '#f59e0b', '#3b82f6']
const MODES: { id: RgbMode; label: string }[] = [
  { id: 'static', label: 'Static' },
  { id: 'breath', label: 'Breathing' },
  { id: 'wave', label: 'Wave' },
  { id: 'rainbow', label: 'Rainbow' },
]
export const LIGHTS: { id: LightPreset; label: string }[] = [
  { id: 'studio', label: 'Studio' },
  { id: 'neon', label: 'Neon' },
  { id: 'ice', label: 'Ice' },
  { id: 'noir', label: 'Noir' },
]

export function ViewButtons() {
  const flyTo = useStore((s) => s.flyTo)
  return (
    <div className="flex gap-1.5">
      {Object.entries(VIEWS).map(([k, v]) => (
        <Btn key={k} onClick={() => flyTo(v.pos, v.target)} title={`${v.label} view`}>
          {v.label}
        </Btn>
      ))}
    </div>
  )
}

export function RgbControls() {
  const { rgbOn, rgbColor, rgbMode, setRgbOn, setRgbColor, setRgbMode } = useStore()
  return (
    <div className="flex items-center gap-1.5">
      <Btn on={rgbOn} onClick={() => setRgbOn(!rgbOn)}>
        RGB {rgbOn ? 'ON' : 'OFF'}
      </Btn>
      {SWATCHES.map((c) => (
        <button
          key={c}
          aria-label={`RGB colour ${c}`}
          onClick={() => {
            setRgbColor(c)
            if (!rgbOn) setRgbOn(true)
            if (rgbMode === 'rainbow') setRgbMode('static')
          }}
          className={`w-6 h-6 rounded-full border transition-transform hover:scale-110 ${
            rgbColor.toLowerCase() === c ? 'border-white scale-110' : 'border-white/30'
          }`}
          style={{ background: c, boxShadow: `0 0 10px ${c}88` }}
        />
      ))}
      <label className="w-7 h-7 rounded-full overflow-hidden border border-white/40 cursor-pointer relative" title="Custom colour">
        <input
          type="color"
          value={rgbColor}
          onChange={(e) => {
            setRgbColor(e.target.value)
            setRgbOn(true)
            if (rgbMode === 'rainbow') setRgbMode('static')
          }}
          className="absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
        />
        <span className="block w-full h-full bg-[conic-gradient(red,yellow,lime,cyan,blue,magenta,red)]" />
      </label>
      <select
        value={rgbMode}
        onChange={(e) => setRgbMode(e.target.value as RgbMode)}
        className="btn bg-transparent text-sm py-1.5 outline-none"
        aria-label="RGB effect"
      >
        {MODES.map((m) => (
          <option key={m.id} value={m.id} className="bg-[#0e0e1a]">
            {m.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export function LightButtons() {
  const light = useStore((s) => s.light)
  const setLight = useStore((s) => s.setLight)
  return (
    <div className="flex gap-1.5">
      {LIGHTS.map((l) => (
        <Btn key={l.id} on={light === l.id} onClick={() => setLight(l.id)}>
          {l.label}
        </Btn>
      ))}
    </div>
  )
}

export function MiscButtons({ compact = false }: { compact?: boolean }) {
  const { visible, toggleVisible, autoRotate, setAutoRotate, bloom, setBloom, exploded, setExploded, resetCamera } = useStore()
  return (
    <div className="flex gap-1.5">
      <Btn on={visible.glass} onClick={() => toggleVisible('glass')} title="Toggle tempered glass panel">
        Glass {visible.glass ? 'ON' : 'OFF'}
      </Btn>
      <Btn on={exploded} onClick={() => setExploded(!exploded)}>
        {exploded ? 'Assemble' : 'Explode'}
      </Btn>
      {!compact && (
        <>
          <Btn on={autoRotate} onClick={() => setAutoRotate(!autoRotate)}>
            Auto-rotate
          </Btn>
          <Btn on={bloom} onClick={() => setBloom(!bloom)} title="Glow post-processing">
            Bloom
          </Btn>
        </>
      )}
      <Btn onClick={resetCamera}>Reset camera</Btn>
    </div>
  )
}
