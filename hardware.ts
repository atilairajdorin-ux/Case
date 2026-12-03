export type Vec3 = [number, number, number]

export interface HardwareItem {
  id: string
  name: string
  manufacturer: string
  model: string
  category: string
  accent: string
  specs: [string, string][]
  position: string
  description: string
  /** exploded-view offset (scene units) */
  explode: Vec3
  /** camera focus: position + target */
  focus: { pos: Vec3; target: Vec3 }
}

export const HARDWARE: HardwareItem[] = [
  {
    id: 'case',
    name: 'Full-Tower Chassis',
    manufacturer: 'ASUS ROG',
    model: 'ROG Hyperion GR701 Tempered Glass eATX Full Tower – White',
    category: 'Case',
    accent: '#f4f4fb',
    specs: [
      ['Form factor', 'Full tower'],
      ['Motherboard support', 'E-ATX / ATX / micro-ATX / Mini-ITX'],
      ['Finish', 'White painted steel + ventilated mesh'],
      ['Side panel', 'Tempered glass'],
      ['Radiator support', 'Top & front 360 mm'],
      ['PSU bay', 'Isolated basement with shroud'],
      ['Front I/O', 'USB, audio, power button'],
    ],
    position: 'Outer shell — encloses every other component',
    description:
      'A white full-tower with a ventilated steel frame, isolated PSU basement and a wide-open main chamber built to hold an E-ATX board, a dual-slot workstation GPU and a 360 mm radiator.',
    explode: [3.2, 0, 0],
    focus: { pos: [-10, 5.5, 12.5], target: [0, 3.1, 0] },
  },
  {
    id: 'glass',
    name: 'Tempered Glass Side Panel',
    manufacturer: 'ASUS ROG',
    model: 'GR701 tempered glass side panel',
    category: 'Case',
    accent: '#22d3ee',
    specs: [
      ['Material', 'Tempered glass'],
      ['Tint', 'Light smoke'],
      ['Mounting', 'Hinge-free, thumbscrew retained'],
      ['Purpose', 'Showcase the main chamber and RGB'],
    ],
    position: 'Left side of the case (viewed from the front)',
    description:
      'The transparent side window that exposes the motherboard, GPU and cooling hardware. Toggle it off to look straight at the components.',
    explode: [-4.6, 0, 0],
    focus: { pos: [-13, 4, 4], target: [-1.4, 3.1, 0] },
  },
  {
    id: 'motherboard',
    name: 'Motherboard',
    manufacturer: 'MSI',
    model: 'MEG X870E GODLIKE X EDITION',
    category: 'Motherboard',
    accent: '#8b5cf6',
    specs: [
      ['Socket', 'AMD AM5'],
      ['Chipset', 'AMD X870E'],
      ['Form factor', 'E-ATX'],
      ['Memory', '4 × DDR5 DIMM'],
      ['Expansion', 'PCIe 5.0 x16'],
      ['Storage', 'Multiple M.2 (PCIe 5.0 capable) + SATA'],
      ['Connectivity', 'USB4, Wi-Fi 7, multi-gig LAN'],
    ],
    position: 'Mounted on the right-hand tray, facing the glass panel',
    description:
      'Flagship E-ATX X870E platform with heavy VRM heatsinks, full-length PCIe slots, M.2 shields and an integrated I/O cover.',
    explode: [0.4, 0, 0],
    focus: { pos: [-8, 4.2, 5.5], target: [1.1, 3.5, -0.6] },
  },
  {
    id: 'cpu',
    name: 'Processor',
    manufacturer: 'AMD',
    model: 'Ryzen 9 9950X3D',
    category: 'CPU',
    accent: '#ff6b2c',
    specs: [
      ['Cores / threads', '16 / 32'],
      ['Architecture', 'Zen 5 with 3D V-Cache'],
      ['Boost clock', 'Up to 5.7 GHz'],
      ['Base clock', '4.3 GHz'],
      ['Total cache', '144 MB (L2 + L3)'],
      ['TDP', '170 W'],
      ['Socket', 'AM5'],
    ],
    position: 'AM5 socket, upper-centre of the motherboard (under the AIO block)',
    description:
      'Sixteen Zen 5 cores with stacked 3D V-Cache for workstation compute and gaming alike.',
    explode: [-1.5, 0.3, -0.6],
    focus: { pos: [-4.5, 5.0, 1.5], target: [1.1, 4.3, -1.1] },
  },
  {
    id: 'cooler',
    name: 'AIO Liquid Cooler',
    manufacturer: 'TRYX',
    model: 'PANORAMA SE 360mm ARGB – White',
    category: 'Cooling',
    accent: '#22d3ee',
    specs: [
      ['Radiator', '360 mm'],
      ['Fans', '3 × 120 mm ARGB'],
      ['Pump head', 'LCD display block'],
      ['Colour', 'White'],
      ['Sockets', 'AM5 / AM4 / Intel LGA1700 / LGA1851'],
      ['Lighting', 'Addressable RGB'],
    ],
    position: 'Pump head on the CPU, 360 mm radiator on the roof',
    description:
      'A white 360 mm all-in-one liquid cooler with a screen on the pump head and a top-mounted radiator carrying three ARGB fans.',
    explode: [-1.7, 1.9, 0],
    focus: { pos: [-6, 7.5, 5], target: [0.4, 5.2, 0.2] },
  },
  {
    id: 'ram',
    name: 'System Memory',
    manufacturer: 'G.Skill',
    model: 'Trident Z5 Neo RGB 256GB (4×64GB) DDR5-6000 CL36 – Black',
    category: 'Memory',
    accent: '#ff2d6f',
    specs: [
      ['Capacity', '256 GB (4 × 64 GB)'],
      ['Type', 'DDR5'],
      ['Speed', '6000 MT/s'],
      ['Latency', 'CL36'],
      ['Profile', 'AMD EXPO'],
      ['Lighting', 'Addressable RGB light bar'],
    ],
    position: 'DIMM slots to the right of the CPU socket',
    description:
      'Four black Trident Z5 Neo modules with angular heat spreaders and a lit RGB bar along the top edge.',
    explode: [-2.4, 0.9, 0.2],
    focus: { pos: [-4, 5.3, 1.6], target: [1.1, 4.2, -0.4] },
  },
  {
    id: 'gpu',
    name: 'Graphics Card',
    manufacturer: 'NVIDIA',
    model: 'RTX PRO 6000 Blackwell Workstation Edition 96GB GDDR7',
    category: 'GPU',
    accent: '#76b900',
    specs: [
      ['Memory', '96 GB GDDR7 ECC'],
      ['Memory bus', '512-bit'],
      ['CUDA cores', '24,064'],
      ['Tensor cores', '752 (5th gen)'],
      ['RT cores', '188 (4th gen)'],
      ['Board power', '600 W'],
      ['Interface', 'PCIe 5.0 x16'],
      ['Outputs', '4 × DisplayPort 2.1'],
      ['Power connector', '1 × 12V-2x6'],
    ],
    position: 'Primary PCIe x16 slot, mid-height of the motherboard',
    description:
      'A dual-slot Blackwell workstation GPU with a 96 GB frame buffer for AI, rendering and simulation workloads.',
    explode: [-3.1, -0.2, 0.7],
    focus: { pos: [-5.5, 3.8, 3.5], target: [0.2, 3.0, -0.8] },
  },
  {
    id: 'nvme',
    name: 'NVMe SSD',
    manufacturer: 'Sabrent',
    model: 'Rocket 4 Plus 8TB M.2 NVMe',
    category: 'Storage',
    accent: '#f59e0b',
    specs: [
      ['Capacity', '8 TB'],
      ['Form factor', 'M.2 2280'],
      ['Interface', 'PCIe 4.0 x4 / NVMe'],
      ['Sequential read', 'Up to ~7,000 MB/s'],
      ['Cooling', 'Heatsink installed'],
    ],
    position: 'M.2 slot below the CPU socket, under the heatsink shield',
    description:
      'High-capacity PCIe 4.0 NVMe drive for the operating system, active projects and scratch data.',
    explode: [-1.6, -0.6, -0.6],
    focus: { pos: [-4, 3.8, 0.8], target: [1.1, 3.55, -1.2] },
  },
  {
    id: 'ssd',
    name: 'SATA SSD',
    manufacturer: 'Mushkin',
    model: 'Source HC 16TB 2.5-inch SATA SSD',
    category: 'Storage',
    accent: '#38bdf8',
    specs: [
      ['Capacity', '16 TB'],
      ['Form factor', '2.5-inch'],
      ['Interface', 'SATA III 6 Gb/s'],
      ['Throughput', '~550 MB/s class'],
      ['Use', 'Bulk / archive storage'],
    ],
    position: 'Drive bracket on the PSU shroud, front of the main chamber',
    description:
      'A very high-capacity 2.5-inch SATA SSD for bulk datasets, media and backups.',
    explode: [-1.1, -0.5, 1.9],
    focus: { pos: [-6, 3.2, 6.5], target: [-0.3, 1.7, 1.5] },
  },
  {
    id: 'psu',
    name: 'Power Supply',
    manufacturer: 'ASUS ROG',
    model: 'ROG THOR 1600T2 1600W Titanium',
    category: 'Power',
    accent: '#ef4444',
    specs: [
      ['Output', '1600 W'],
      ['Efficiency', '80 PLUS Titanium'],
      ['Standard', 'ATX 3.1 / PCIe 5.1'],
      ['Modularity', 'Fully modular'],
      ['GPU connector', '12V-2x6'],
      ['Display', 'Real-time OLED power readout'],
    ],
    position: 'Basement chamber at the bottom rear of the case',
    description:
      'A 1600 W Titanium-rated supply with an OLED power meter, powering the 600 W workstation GPU with headroom.',
    explode: [0.8, 0, -3.2],
    focus: { pos: [-6, 1.5, 3], target: [0, 0.6, -1.4] },
  },
  {
    id: 'fans',
    name: 'Case Fans',
    manufacturer: 'Lian Li',
    model: 'UNI FAN SL Wireless LCD 120mm – White ARGB',
    category: 'Cooling',
    accent: '#ffffff',
    specs: [
      ['Size', '120 mm'],
      ['Quantity', '4 (3 front intake + 1 rear exhaust)'],
      ['Colour', 'White'],
      ['Lighting', 'ARGB infinity ring'],
      ['Display', 'Centre LCD hub'],
      ['Control', 'Wireless via L-Connect'],
    ],
    position: 'Front intake column (3) and rear exhaust (1)',
    description:
      'White daisy-chain-free wireless fans with a central LCD hub and an addressable RGB ring.',
    explode: [0, 0, 2.6],
    focus: { pos: [-5, 3.8, 11], target: [0, 3.5, 2.4] },
  },
  {
    id: 'cables',
    name: 'Power & Data Cables',
    manufacturer: 'ASUS ROG',
    model: '24-pin ATX, 8-pin EPS, 12V-2x6 and SATA',
    category: 'Cabling',
    accent: '#c4b5fd',
    specs: [
      ['Motherboard', '24-pin ATX'],
      ['CPU', '8-pin EPS'],
      ['GPU', '12V-2x6 (16-pin)'],
      ['Storage', 'SATA power + data'],
      ['Sleeving', 'White braided'],
    ],
    position: 'Routed from the PSU basement up the front and rear of the board',
    description:
      'Braided power and data runs from the PSU to the board, CPU, GPU and SATA drive. They fade out in the exploded view.',
    explode: [0, 0, 0],
    focus: { pos: [-6, 3, 5], target: [0.4, 2.4, 0.2] },
  },
]

export const byId = (id: string) => HARDWARE.find((h) => h.id === id)!
