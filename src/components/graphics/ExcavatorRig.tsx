import { ExcavatorArm } from './ExcavatorArm'
import { ExcavatorPhoto } from './ExcavatorPhoto'
import { PHOTO_RIG } from './rigPhoto'

interface ExcavatorRigProps {
  /** 0 = arm curled and tucked, 1 = reached out and dumped. */
  progress: number
}

/**
 * Renders the scroll-driven machine. Both renderers share `computePose`, so
 * dropping photo cut-outs into `rigPhoto.ts` swaps the drawn machine for real
 * photography without touching the animation.
 */
export function ExcavatorRig({ progress }: ExcavatorRigProps) {
  if (PHOTO_RIG) return <ExcavatorPhoto progress={progress} rig={PHOTO_RIG} />
  return <ExcavatorArm progress={progress} />
}
