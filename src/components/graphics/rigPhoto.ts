/**
 * Photo-cutout rig configuration.
 * ---------------------------------------------------------------------------
 * The scroll animation articulates three joints, so it cannot be driven by a
 * single flat photograph — the boom, dipper and bucket have to rotate
 * independently. What it CAN be driven by is a set of cut-out layers: four
 * transparent PNGs of one real machine, each holding one segment.
 *
 * Supply those four files and the rig switches from the drawn machine to your
 * photographs automatically. No other code changes.
 *
 * ---------------------------------------------------------------------------
 * WHAT TO SHOOT / SOURCE
 *
 * One side-on photograph of a machine, ideally with the arm part-extended so
 * no segment overlaps another. Then cut it into four transparent PNGs:
 *
 *   body.png    undercarriage, tracks, house and cab — everything that does
 *               not move, up to and including the boom foot casting
 *   boom.png    boom only, from the boom-foot pin to the boom-tip pin
 *   dipper.png  dipper/arm only, boom-tip pin to bucket pin
 *   bucket.png  bucket only, including teeth
 *
 * Put them in `public/rig/`. Cut generously around the pins — the pivot ends
 * of each layer are overlapped by the next part, so a rough edge there is
 * hidden. Match the lighting direction across all four, or the machine will
 * look assembled from different photographs (because it was).
 *
 * ---------------------------------------------------------------------------
 * MEASURING THE NUMBERS
 *
 * For each moving layer, open the PNG in any editor and read off two points in
 * image pixels: the NEAR pin (what it rotates about) and the FAR pin (where the
 * next segment attaches). Then:
 *
 *   pivotPx   = near pin, in pixels
 *   farPx     = far pin, in pixels
 *
 * Everything else — scale and rest angle — is derived from those two points, so
 * the machine can be photographed in any pose.
 *
 * ---------------------------------------------------------------------------
 * LICENSING
 *
 * Use photographs you own or have a licence for. Manufacturer press images are
 * not free to use on a commercial site, and this one states in its own footer
 * that it is not affiliated with any OEM — shipping their marketing photography
 * would contradict that and create a real trademark problem. Photograph a
 * machine on your own yard, or buy a stock licence.
 */

export interface Px {
  x: number
  y: number
}

export interface PhotoLayer {
  /** Path under `public/`, e.g. "/rig/boom.png". */
  src: string
  /** Natural pixel size of the PNG. */
  width: number
  height: number
  /** The pin this segment rotates about, in image pixels. */
  pivotPx: Px
  /** The pin where the next segment attaches, in image pixels. */
  farPx: Px
}

export interface PhotoRig {
  /** Static chassis layer. */
  body: {
    src: string
    width: number
    height: number
    /** Where the boom-foot pin sits in the body image, in image pixels. */
    boomPinPx: Px
    /** Rendered width of the body in SVG user units. */
    renderWidth: number
  }
  boom: PhotoLayer
  dipper: PhotoLayer
  bucket: PhotoLayer
}

/**
 * Set this to a populated object to switch the rig to photo mode.
 * Left null, the site renders the drawn machine instead.
 *
 * Example once your cut-outs are in place:
 *
 *   export const PHOTO_RIG: PhotoRig | null = {
 *     body:   { src: '/rig/body.png',   width: 1400, height: 700,
 *               boomPinPx: { x: 1180, y: 300 }, renderWidth: 420 },
 *     boom:   { src: '/rig/boom.png',   width: 900,  height: 420,
 *               pivotPx: { x: 70, y: 350 }, farPx: { x: 840, y: 90 } },
 *     dipper: { src: '/rig/dipper.png', width: 700,  height: 320,
 *               pivotPx: { x: 60, y: 60 },  farPx: { x: 650, y: 250 } },
 *     bucket: { src: '/rig/bucket.png', width: 420,  height: 400,
 *               pivotPx: { x: 60, y: 60 },  farPx: { x: 340, y: 330 } },
 *   }
 */
export const PHOTO_RIG: PhotoRig | null = null
