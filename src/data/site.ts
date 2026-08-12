import {
  ClockIcon,
  CylinderIcon,
  DiagnoseIcon,
  DropletIcon,
  ExcavatorIcon,
  FactoryIcon,
  GaugeIcon,
  GlobeIcon,
  HoseIcon,
  PowerUnitIcon,
  PumpIcon,
  ToolsIcon,
  TruckIcon,
  ValveIcon,
  WrenchIcon,
} from '@/components/icons'
import type { Advantage, Industry, NavLink, Product, Service, Stat } from '@/types'

/*
 * Everything in this file comes from HYDRAMECH's own product, service and
 * contact sheets. Please keep it that way — no invented figures, certifications
 * or claims. If a number is not on the sheet, leave it out rather than
 * estimating it.
 */

export const COMPANY = {
  name: 'HYDRAMECH',
  legal: 'HYDRAMECH Hydraulics and Industrial Supplies',
  strapline: 'Hydraulics and Industrial Supplies',
  phones: ['+966 50 100 3316', '+966 13 822 9055'],
  emails: ['hisham@hydramech.com.sa', 'ihsaan@hydramech.com.sa'],
  address: 'Al Tubaishi, Dammam, Eastern Province, Kingdom of Saudi Arabia',
  region: 'Eastern Province, KSA',
} as const

export const NAV_LINKS: NavLink[] = [
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Why us', href: '#why' },
]

export const PRODUCTS: Product[] = [
  {
    id: 'pumps',
    code: 'HM-PMP',
    name: 'Pumps & Motors',
    tagline: 'Gear, vane, axial & radial piston — up to 700 bar',
    description:
      'Gear, vane, axial and radial piston units across the full pressure range, held for immediate supply with technical support on selection and sizing.',
    specs: [
      { label: 'Types', value: 'Gear · Vane · Piston' },
      { label: 'Piston drive', value: 'Axial & radial' },
      { label: 'Max pressure', value: '700 bar' },
    ],
    icon: PumpIcon,
    image: '/products/pumps.png',
    featured: true,
  },
  {
    id: 'hose',
    code: 'HM-HSE',
    name: 'Hose & Fittings',
    tagline: 'SAE/ISO hose with on-site crimping available',
    description:
      'SAE and ISO specification hose with the full range of fittings, crimped in our workshop or at your site by a mobile unit.',
    specs: [
      { label: 'Standards', value: 'SAE / ISO' },
      { label: 'Crimping', value: 'On-site or workshop' },
      { label: 'Fittings', value: 'Full range held' },
    ],
    icon: HoseIcon,
    image: '/products/hose.png',
    featured: true,
  },
  {
    id: 'valves',
    code: 'HM-VLV',
    name: 'Valves',
    tagline: 'Directional, pressure, flow & cartridge — up to 350 bar',
    description:
      'Directional, pressure, flow control and cartridge valves for pressures up to 350 bar, supplied loose or built into a manifold to suit your circuit.',
    specs: [
      { label: 'Directional', value: 'Manual · Solenoid' },
      { label: 'Control', value: 'Pressure · Flow' },
      { label: 'Max pressure', value: '350 bar' },
    ],
    icon: ValveIcon,
    image: '/products/valves.png',
  },
  {
    id: 'hpu',
    code: 'HM-HPU',
    name: 'Power Units (HPU)',
    tagline: '1–1,200 kW, electric or diesel drive',
    description:
      'Hydraulic power units from single-kilowatt packs to 1,200 kW installations, on electric or diesel drive, designed and commissioned by our own engineers.',
    specs: [
      { label: 'Power range', value: '1–1,200 kW' },
      { label: 'Drive', value: 'Electric or diesel' },
      { label: 'Supply', value: 'Designed & commissioned' },
    ],
    icon: PowerUnitIcon,
    image: '/products/hpu.png',
    featured: true,
  },
  {
    id: 'cylinders',
    code: 'HM-CYL',
    name: 'Cylinders',
    tagline: '40–320 mm bore, up to 700 bar',
    description:
      'Hydraulic cylinders from 40 mm to 320 mm bore rated to 700 bar, supplied new or reconditioned through our repair workshop.',
    specs: [
      { label: 'Bore range', value: '40–320 mm' },
      { label: 'Max pressure', value: '700 bar' },
      { label: 'Service', value: 'New & reconditioned' },
    ],
    icon: CylinderIcon,
    image: '/products/cylinders.png',
  },
  {
    id: 'accessories',
    code: 'HM-ACC',
    name: 'Accessories',
    tagline: 'Gauges, filters, couplings, FLR units & more',
    description:
      'The supporting hardware that keeps a system running: pressure gauges, filtration, quick couplings, FLR units and the rest of the consumable range.',
    specs: [
      { label: 'Instrumentation', value: 'Gauges' },
      { label: 'Filtration', value: 'Filters · FLR units' },
      { label: 'Connection', value: 'Couplings' },
    ],
    icon: GaugeIcon,
    image: '/products/accessories.png',
  },
]

export const SERVICES: Service[] = [
  {
    id: 'crimping',
    name: 'Hose Assembly & Crimping',
    body: 'Fabricated on site or in the workshop, with fast turnaround every time.',
    icon: HoseIcon,
  },
  {
    id: 'diagnosis',
    name: 'Troubleshooting & Diagnosis',
    body: 'We identify the root cause — failures and fixtures — rather than replacing parts until the symptom goes away.',
    icon: DiagnoseIcon,
  },
  {
    id: 'hpu-design',
    name: 'HPU Design & Commissioning',
    body: 'We design, build, commission and hand over complete hydraulic power systems.',
    icon: PowerUnitIcon,
  },
  {
    id: 'repair',
    name: 'Repair & Reconditioning',
    body: 'Mobile and static equipment repair, including motor rewinding.',
    icon: WrenchIcon,
  },
]

export const INDUSTRIES: Industry[] = [
  {
    id: 'oil-gas',
    name: 'Oil & Gas',
    blurb: 'Supplying Aramco contractors, EPC firms, drilling and pipeline operators.',
    serves: ['Aramco contractors', 'EPC firms', 'Drilling operators', 'Pipeline operators'],
    icon: DropletIcon,
  },
  {
    id: 'construction',
    name: 'Construction & Earthmoving',
    blurb: 'Serving excavator, bulldozer, motor grader and backhoe operators.',
    serves: ['Excavators', 'Bulldozers', 'Motor graders', 'Backhoes'],
    icon: ExcavatorIcon,
  },
  {
    id: 'metal',
    name: 'Metal & Manufacturing',
    blurb: 'Supplying steel mills, fabrication shops and industrial plants.',
    serves: ['Steel mills', 'Fabrication shops', 'Industrial plants'],
    icon: FactoryIcon,
  },
  {
    id: 'maintenance',
    name: 'Industrial Maintenance',
    blurb: 'Supporting in-house maintenance teams at refineries and large complexes.',
    serves: ['Refineries', 'Large complexes', 'In-house maintenance teams'],
    icon: ToolsIcon,
  },
]

export const INDUSTRIES_INTRO =
  'HYDRAMECH supports the key industrial sectors driving the Eastern Province economy — from Aramco contractors to steel mills and heavy construction.'

/** Straight from the "Why HYDRAMECH?" panel. */
export const ADVANTAGES: Advantage[] = [
  {
    title: '25+ years of local field experience',
    body: 'A quarter of a century working on plant and process hydraulics in the Eastern Province, not a catalogue operation run from somewhere else.',
    icon: ClockIcon,
  },
  {
    title: 'European & Asian-sourced quality parts',
    body: 'We buy from established European and Asian manufacturers, so the specification you are quoted is the specification that arrives.',
    icon: GlobeIcon,
  },
  {
    title: 'On-site service & fast response',
    body: 'Mobile crimping and repair units come to the machine. A hose failure does not need to become a recovery job.',
    icon: TruckIcon,
  },
  {
    title: 'Full technical advisory support',
    body: 'Help with selection, sizing and circuit design before you order, and commissioning support once the system is installed.',
    icon: DiagnoseIcon,
  },
]

/** Figures taken from the product sheet — nothing estimated. */
export const STATS: Stat[] = [
  { label: 'Field experience', value: 25, suffix: '+ yrs', caption: 'Working hydraulics in the Eastern Province' },
  { label: 'Max working pressure', value: 700, suffix: ' bar', caption: 'Across pumps, motors and cylinders' },
  { label: 'Power units to', value: 1200, suffix: ' kW', caption: 'Electric or diesel drive, built to order' },
  { label: 'Cylinder bore to', value: 320, suffix: ' mm', caption: 'From 40 mm upward, new or reconditioned' },
]

/** Sectors and customer types, for the marquee. All from the industries sheet. */
export const SECTORS = [
  'Oil & Gas',
  'Aramco Contractors',
  'EPC Firms',
  'Drilling & Pipeline',
  'Construction & Earthmoving',
  'Steel Mills',
  'Fabrication Shops',
  'Refineries',
  'Industrial Plants',
  'Maintenance Teams',
]
