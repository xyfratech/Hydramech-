import type { SVGProps } from 'react'

const base: SVGProps<SVGSVGElement> = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function CylinderIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="2" y="8" width="12" height="8" rx="1.5" />
      <path d="M14 12h4" />
      <rect x="18" y="9.5" width="4" height="5" rx="1" />
      <path d="M5 8v8M8 8v8" opacity=".45" />
    </svg>
  )
}

export function PumpIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="2.4" />
      <path d="M12 5v2.6M12 16.4V19M5 12h2.6M16.4 12H19" />
      <path d="M7 7l1.9 1.9M15.1 15.1L17 17M17 7l-1.9 1.9M8.9 15.1L7 17" opacity=".45" />
    </svg>
  )
}

export function ValveIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="7" width="18" height="10" rx="1.5" />
      <path d="M9 7v10M15 7v10" />
      <path d="M5 12h2M11 10.5l2 3M17 12h2" opacity=".7" />
    </svg>
  )
}

export function HoseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4 18c0-6 4-6 4-12" />
      <path d="M8 6c0 5 8 3 8 8 0 3-2 4-4 4" />
      <rect x="2" y="16" width="4" height="4" rx="1" />
      <rect x="6" y="3" width="4" height="3.5" rx="1" />
    </svg>
  )
}

export function SealIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4.2" strokeDasharray="2 2" />
      <path d="M12 4v2M12 18v2M4 12h2M18 12h2" opacity=".5" />
    </svg>
  )
}

export function ManifoldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <circle cx="9" cy="10" r="1.6" />
      <circle cx="15" cy="10" r="1.6" />
      <circle cx="9" cy="15" r="1.6" />
      <circle cx="15" cy="15" r="1.6" />
    </svg>
  )
}

export function GaugeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4 17a8 8 0 1 1 16 0" />
      <path d="M12 17l4-5" />
      <circle cx="12" cy="17" r="1.3" />
    </svg>
  )
}

export function ShieldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-3z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </svg>
  )
}

export function TruckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M2 7h11v9H2zM13 10h4l3 3v3h-7z" />
      <circle cx="6.5" cy="18" r="1.8" />
      <circle cx="16.5" cy="18" r="1.8" />
    </svg>
  )
}

export function LabIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M9 3v6.5L4.5 17A2 2 0 0 0 6.3 20h11.4a2 2 0 0 0 1.8-3L15 9.5V3" />
      <path d="M8 3h8M7.5 14h9" />
    </svg>
  )
}

export function PowerUnitIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="2.5" y="12" width="19" height="8" rx="1.5" />
      <rect x="5" y="5" width="8" height="7" rx="1.5" />
      <path d="M13 8.5h3.5M16.5 6.5v4" />
      <circle cx="19" cy="8.5" r="2.2" />
      <path d="M6 16h5" opacity=".5" />
    </svg>
  )
}

export function WrenchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M15.6 3.6a5 5 0 0 0-6.4 6.2L3.6 15.4a2 2 0 0 0 0 2.8l2.2 2.2a2 2 0 0 0 2.8 0l5.6-5.6a5 5 0 0 0 6.2-6.4l-3 3-2.8-2.8z" />
    </svg>
  )
}

export function ToolsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4 4l6.5 6.5M14 4l-3 3 3 3 3-3z" />
      <path d="M6.5 13.5L4 16a2.5 2.5 0 0 0 3.5 3.5l2.5-2.5" />
      <path d="M14 10l6 6a2 2 0 0 1-2.8 2.8l-6-6" />
    </svg>
  )
}

export function DiagnoseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.3 15.3L21 21" />
      <path d="M7.5 10.5h1.8l1.2-2.4 1.4 4.4 1.1-2h1.5" />
    </svg>
  )
}

export function DropletIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.2s6 6.4 6 10.3a6 6 0 0 1-12 0c0-3.9 6-10.3 6-10.3z" />
      <path d="M9.2 14.2a2.9 2.9 0 0 0 2.8 2.9" opacity=".55" />
    </svg>
  )
}

export function ExcavatorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M3 15h8v3H3z" />
      <circle cx="5.5" cy="19.5" r="1.6" />
      <circle cx="9.5" cy="19.5" r="1.6" />
      <path d="M7 15V11h4l4-5" />
      <path d="M15 6l3.5 3.5M14 15l3-1.5 3 1.5-1 3h-4z" />
    </svg>
  )
}

export function FactoryIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M3 20V11l5 3V11l5 3V7l8 4v9z" />
      <path d="M6.5 17v1.5M11 17v1.5M15.5 17v1.5" opacity=".5" />
    </svg>
  )
}

export function ClockIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.2V12l3.2 2" />
    </svg>
  )
}

export function GlobeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.2 2.4 3.3 5.3 3.3 8.5S14.2 18.1 12 20.5c-2.2-2.4-3.3-5.3-3.3-8.5S9.8 5.9 12 3.5z" />
    </svg>
  )
}

export function PinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  )
}

export function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M3 6.5l9 6 9-6" />
    </svg>
  )
}

export function ArrowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  )
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  )
}

export function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3z" />
    </svg>
  )
}
