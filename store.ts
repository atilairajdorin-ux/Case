import { create } from 'zustand'
import { HARDWARE, Vec3 } from './data/hardware'

export type Section = 'home' | 'builder' | 'specs' | 'exploded' | 'gallery'
export type LightPreset = 'studio' | 'neon' | 'ice' | 'noir'
export type RgbMode = 'static' | 'rainbow' | 'breath' | 'wave'

export interface CameraCmd {
  pos: Vec3
  target: Vec3
  nonce: number
}

export const HOME_VIEW = { pos: [-10, 5.5, 12.5] as Vec3, target: [0, 3.1, 0] as Vec3 }

export const VIEWS: Record<string, { label: string; pos: Vec3; target: Vec3 }> = {
  iso: { label: 'Iso', ...HOME_VIEW },
  front: { label: 'Front', pos: [0, 3.4, 17], target: [0, 3.1, 0] },
  back: { label: 'Back', pos: [0, 3.4, -17], target: [0, 3.1, 0] },
  left: { label: 'Glass side', pos: [-17, 3.4, 0], target: [0, 3.1, 0] },
  right: { label: 'Tray side', pos: [17, 3.4, 0], target: [0, 3.1, 0] },
  top: { label: 'Top', pos: [0, 21, 0.01], target: [0, 3.1, 0] },
}

interface State {
  section: Section
  selected: string | null
  hovered: string | null
  visible: Record<string, boolean>
  rgbOn: boolean
  rgbColor: string
  rgbMode: RgbMode
  exploded: boolean
  autoRotate: boolean
  bloom: boolean
  light: LightPreset
  cameraCmd: CameraCmd
  panelOpen: boolean

  setSection: (s: Section) => void
  select: (id: string | null) => void
  hover: (id: string | null) => void
  toggleVisible: (id: string) => void
  setAllVisible: (v: boolean) => void
  setRgbOn: (v: boolean) => void
  setRgbColor: (c: string) => void
  setRgbMode: (m: RgbMode) => void
  setExploded: (v: boolean) => void
  setAutoRotate: (v: boolean) => void
  setBloom: (v: boolean) => void
  setLight: (l: LightPreset) => void
  flyTo: (pos: Vec3, target: Vec3) => void
  resetCamera: () => void
  setPanelOpen: (v: boolean) => void
}

const allVisible = () => Object.fromEntries(HARDWARE.map((h) => [h.id, true]))
const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

export const useStore = create<State>((set, get) => ({
  section: 'home',
  selected: null,
  hovered: null,
  visible: allVisible(),
  rgbOn: true,
  rgbColor: '#8b5cf6',
  rgbMode: 'wave',
  exploded: false,
  autoRotate: true,
  bloom: !isMobile,
  light: 'neon',
  cameraCmd: { ...HOME_VIEW, nonce: 0 },
  panelOpen: !isMobile,

  setSection: (section) => {
    const s = get()
    set({ section })
    if (section === 'home') {
      set({ exploded: false, autoRotate: true, selected: null })
      s.resetCamera()
    } else if (section === 'builder') {
      set({ exploded: false, autoRotate: false })
    } else if (section === 'exploded') {
      set({ exploded: true, autoRotate: false, selected: null })
      s.flyTo([-13, 8, 17], [-0.5, 3.2, 0])
    } else if (section === 'gallery') {
      set({ exploded: false, autoRotate: false })
    }
  },
  select: (selected) => set({ selected }),
  hover: (hovered) => set({ hovered }),
  toggleVisible: (id) => set((s) => ({ visible: { ...s.visible, [id]: !s.visible[id] } })),
  setAllVisible: (v) => set({ visible: Object.fromEntries(HARDWARE.map((h) => [h.id, v])) }),
  setRgbOn: (rgbOn) => set({ rgbOn }),
  setRgbColor: (rgbColor) => set({ rgbColor }),
  setRgbMode: (rgbMode) => set({ rgbMode }),
  setExploded: (exploded) => {
    set({ exploded })
    if (exploded) get().flyTo([-13, 8, 17], [-0.5, 3.2, 0])
    else get().resetCamera()
  },
  setAutoRotate: (autoRotate) => set({ autoRotate }),
  setBloom: (bloom) => set({ bloom }),
  setLight: (light) => set({ light }),
  flyTo: (pos, target) => set((s) => ({ cameraCmd: { pos, target, nonce: s.cameraCmd.nonce + 1 } })),
  resetCamera: () => get().flyTo(HOME_VIEW.pos, HOME_VIEW.target),
  setPanelOpen: (panelOpen) => set({ panelOpen }),
}))
