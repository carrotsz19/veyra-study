/**
 * The arithmetic behind cropping a photo: moving and resizing the crop box on screen,
 * then turning it into the pixels to cut from the full-size picture. No DOM here, so it can be tested.
 */

export type Rect = { x: number; y: number; w: number; h: number }
/** Which edge or corner is being dragged ('n' top, 'se' bottom-right, ...). */
export type Handle = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi))

/** The box moved by (dx, dy), kept inside a W × H picture. */
export function moveRect(r: Rect, dx: number, dy: number, W: number, H: number): Rect {
  return { x: clamp(r.x + dx, 0, W - r.w), y: clamp(r.y + dy, 0, H - r.h), w: r.w, h: r.h }
}

/**
 * The box after dragging one of its edges or corners by (dx, dy), at least `min` wide and tall
 * and inside the picture. With an `aspect` (width ÷ height) it keeps that shape.
 */
export function resizeRect(r: Rect, handle: Handle, dx: number, dy: number, W: number, H: number, min = 24, aspect?: number): Rect {
  const minW = Math.min(min, W)
  const minH = Math.min(min, H)
  let left = r.x
  let top = r.y
  let right = r.x + r.w
  let bottom = r.y + r.h
  if (handle.includes('w')) left = clamp(left + dx, 0, right - minW)
  if (handle.includes('e')) right = clamp(right + dx, left + minW, W)
  if (handle.includes('n')) top = clamp(top + dy, 0, bottom - minH)
  if (handle.includes('s')) bottom = clamp(bottom + dy, top + minH, H)
  if (!aspect) return { x: left, y: top, w: right - left, h: bottom - top }

  // Keep the shape: the dragged side decides the size; the opposite side (or the middle) stays put.
  const horiz = /[ew]/.test(handle)
  const vert = /[ns]/.test(handle)
  let w = right - left
  let h = bottom - top
  if (horiz && vert) {
    if (w / h > aspect) h = w / aspect
    else w = h * aspect
  } else if (horiz) h = w / aspect
  else w = h * aspect
  const cx = r.x + r.w / 2
  const cy = r.y + r.h / 2
  const ax = handle.includes('w') ? 'right' : handle.includes('e') ? 'left' : 'center'
  const ay = handle.includes('n') ? 'bottom' : handle.includes('s') ? 'top' : 'center'
  const fixedX = ax === 'right' ? right : ax === 'left' ? left : cx
  const fixedY = ay === 'bottom' ? bottom : ay === 'top' ? top : cy
  const maxW = ax === 'right' ? fixedX : ax === 'left' ? W - fixedX : 2 * Math.min(fixedX, W - fixedX)
  const maxH = ay === 'bottom' ? fixedY : ay === 'top' ? H - fixedY : 2 * Math.min(fixedY, H - fixedY)
  w = Math.min(w, maxW, maxH * aspect)
  h = w / aspect
  const x = ax === 'right' ? fixedX - w : ax === 'left' ? fixedX : fixedX - w / 2
  const y = ay === 'bottom' ? fixedY - h : ay === 'top' ? fixedY : fixedY - h / 2
  return { x, y, w, h }
}

/** The biggest box of this shape (width ÷ height) that fits the picture, in the middle; the whole picture without one. */
export function fitAspect(W: number, H: number, aspect?: number): Rect {
  if (!aspect) return { x: 0, y: 0, w: W, h: H }
  const w = Math.min(W, H * aspect)
  const h = w / aspect
  return { x: (W - w) / 2, y: (H - h) / 2, w, h }
}

/** A box between two points (dragging out a new one), inside the picture. */
export function rectFromPoints(ax: number, ay: number, bx: number, by: number, W: number, H: number): Rect {
  const x1 = clamp(Math.min(ax, bx), 0, W)
  const y1 = clamp(Math.min(ay, by), 0, H)
  const x2 = clamp(Math.max(ax, bx), 0, W)
  const y2 = clamp(Math.max(ay, by), 0, H)
  return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 }
}

/** The box on screen (picture shown dispW × dispH) as whole pixels of the full-size picture (srcW × srcH). */
export function toSourceRect(r: Rect, dispW: number, dispH: number, srcW: number, srcH: number): Rect {
  const sx = srcW / dispW
  const sy = srcH / dispH
  const x = clamp(Math.round(r.x * sx), 0, srcW - 1)
  const y = clamp(Math.round(r.y * sy), 0, srcH - 1)
  const w = clamp(Math.round((r.x + r.w) * sx), x + 1, srcW) - x
  const h = clamp(Math.round((r.y + r.h) * sy), y + 1, srcH) - y
  return { x, y, w, h }
}

/** Is this box (nearly) the whole picture? Then there's nothing to crop. */
export const isWhole = (r: Rect, W: number, H: number) => r.x < 0.5 && r.y < 0.5 && r.w > W - 1 && r.h > H - 1

/** What the cropped picture is saved as: PNG, JPEG and WebP stay as they are; others become PNG. */
export function cropOutput(mime: string, name: string): { mime: string; name: string; quality?: number } {
  const keep = mime === 'image/png' ? 'png' : mime === 'image/jpeg' || mime === 'image/jpg' ? 'jpg' : mime === 'image/webp' ? 'webp' : null
  const out = keep ?? 'png'
  const outMime = out === 'jpg' ? 'image/jpeg' : `image/${out}`
  const base = name.replace(/\.[a-z0-9]{1,5}$/i, '') || 'Photo'
  const hasExt = keep && /\.[a-z0-9]{1,5}$/i.test(name)
  return { mime: outMime, name: hasExt ? name : `${base}.${out}`, quality: out === 'png' ? undefined : 0.92 }
}

/** Can this kind of picture be cropped? (Not SVG drawings, which would lose their sharpness, or GIFs, which would stop moving.) */
export const canCropMime = (mime: string) => /^image\/(png|jpe?g|webp|bmp|avif)$/.test(mime)
