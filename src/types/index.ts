import type { ComponentType, SVGProps } from 'react'

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

export interface NavLink {
  label: string
  href: string
}

export interface SpecPair {
  label: string
  value: string
}

export interface Product {
  id: string
  code: string
  name: string
  /** The one-line description from the company's own product sheet. */
  tagline: string
  description: string
  specs: SpecPair[]
  icon: IconComponent
  image: string
  featured?: boolean
}

export interface Service {
  id: string
  name: string
  body: string
  icon: IconComponent
}

export interface Industry {
  id: string
  name: string
  blurb: string
  serves: string[]
  icon: IconComponent
}

export interface Stat {
  label: string
  value: number
  suffix?: string
  prefix?: string
  decimals?: number
  caption: string
}

export interface Advantage {
  title: string
  body: string
  icon: IconComponent
}
