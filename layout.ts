/** Shared layout constants (1 unit = 10 cm). Front of case = +Z, glass side = -X, board tray = +X. */
export const BX = 1.36 // motherboard component-mounting surface (components extend toward -X)
export const BOARD = { y0: 1.9, y1: 5.2, z0: -2.3, z1: 0.75 }
export const CPU_POS: [number, number, number] = [BX, 4.35, -1.15]
export const GPU_Y = 3.0
export const RAM_Z = [-0.56, -0.47, -0.38, -0.29]
