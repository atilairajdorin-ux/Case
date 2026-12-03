import * as THREE from 'three'

export const RGB_SLOTS = 8
export const rgbMats: THREE.MeshBasicMaterial[] = Array.from(
  { length: RGB_SLOTS },
  () => new THREE.MeshBasicMaterial({ color: '#8b5cf6', toneMapped: false }),
)
export const rgb = (i: number) => rgbMats[((Math.floor(i) % RGB_SLOTS) + RGB_SLOTS) % RGB_SLOTS]

const std = (color: string, roughness: number, metalness: number, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra })

export const M = {
  white: std('#eef0f6', 0.34, 0.35),
  whiteSoft: std('#dfe2ea', 0.5, 0.25),
  whiteGloss: std('#f7f8fc', 0.18, 0.2),
  black: std('#0b0b11', 0.45, 0.6),
  matte: std('#14141b', 0.8, 0.2),
  gun: std('#1d1e28', 0.35, 0.85),
  silver: std('#b8bccb', 0.25, 1),
  chrome: std('#e6e9f2', 0.12, 1),
  gold: std('#c9a24a', 0.3, 1),
  pcb: std('#0d0e15', 0.55, 0.3),
  copper: std('#b87333', 0.3, 1),
  rubber: std('#08080b', 0.95, 0),
  green: new THREE.MeshBasicMaterial({ color: '#76b900', toneMapped: false }),
  screenDark: new THREE.MeshStandardMaterial({ color: '#06070c', roughness: 0.15, metalness: 0.6 }),
  cableWhite: std('#eef0f6', 0.75, 0),
  cableBlack: std('#16161d', 0.8, 0),
  smoke: new THREE.MeshPhysicalMaterial({ color: '#10111a', roughness: 0.1, transparent: true, opacity: 0.28, depthWrite: false }),
  red: new THREE.MeshBasicMaterial({ color: '#ff2d3a', toneMapped: false }),
  glassPane: new THREE.MeshPhysicalMaterial({
    color: '#cfd8ee',
    roughness: 0.04,
    metalness: 0,
    transparent: true,
    opacity: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.6,
    depthWrite: false,
    side: THREE.DoubleSide,
  }),
}
