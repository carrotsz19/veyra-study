import { cropOutput, fitAspect, isWhole, moveRect, rectFromPoints, resizeRect, toSourceRect, type Handle, type Rect } from './cropMath'

export type CropResult = { bytes: Uint8Array; mime: string; name: string }

const HANDLES: Handle[] = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w']
const SHAPES: { label: string; aspect?: number }[] = [
  { label: 'Free' },
  { label: 'Square', aspect: 1 },
  { label: '4:3', aspect: 4 / 3 },
  { label: '3:4', aspect: 3 / 4 },
  { label: '16:9', aspect: 16 / 9 }
]

/**
 * Shows a photo full-screen with a crop box to drag and resize. Resolves with the
 * cropped picture, or null if you cancel (or leave it uncropped).
 * `close()` on the returned handle takes it away (e.g. when the note is closed).
 */
export function openCropper(picture: Blob, name: string, mime: string): { done: Promise<CropResult | null>; close: () => void } {
  let finish: (r: CropResult | null) => void = () => {}
  let fail: (e: Error) => void = () => {}
  const done = new Promise<CropResult | null>((res, rej) => {
    finish = res
    fail = rej
  })
  const url = URL.createObjectURL(picture)

  const root = document.createElement('div')
  root.className = 'crop-overlay'
  root.setAttribute('role', 'dialog')
  root.setAttribute('aria-modal', 'true')
  root.setAttribute('aria-label', `Crop ${name}`)
  root.innerHTML = `<div class="crop-stage"><div class="crop-frame"><img alt="" draggable="false" /><div class="crop-clip"><div class="crop-shade"></div></div><div class="crop-box">${HANDLES.map((h) => `<span class="crop-h crop-h-${h}" data-h="${h}"></span>`).join('')}<span class="crop-size num"></span></div></div></div><div class="crop-bar"><div class="crop-shapes" role="radiogroup" aria-label="Shape"></div><span class="crop-gap"></span><button type="button" class="crop-btn crop-reset">Reset</button><button type="button" class="crop-btn crop-cancel">Cancel</button><button type="button" class="crop-btn crop-apply">Crop</button></div>`
  const frame = root.querySelector('.crop-frame') as HTMLDivElement
  const img = root.querySelector('img') as HTMLImageElement
  const box = root.querySelector('.crop-box') as HTMLDivElement
  const shade = root.querySelector('.crop-shade') as HTMLDivElement
  const sizeEl = root.querySelector('.crop-size') as HTMLSpanElement
  const shapes = root.querySelector('.crop-shapes') as HTMLDivElement
  const applyBtn = root.querySelector('.crop-apply') as HTMLButtonElement

  let W = 0
  let H = 0
  let rect: Rect = { x: 0, y: 0, w: 0, h: 0 }
  let aspect: number | undefined

  const paint = () => {
    box.style.transform = `translate(${rect.x}px, ${rect.y}px)`
    box.style.width = `${rect.w}px`
    box.style.height = `${rect.h}px`
    shade.style.cssText = box.style.cssText
    const src = toSourceRect(rect, W, H, img.naturalWidth, img.naturalHeight)
    sizeEl.textContent = `${src.w} × ${src.h}`
    applyBtn.disabled = isWhole(rect, W, H)
  }
  const shapeBtns = SHAPES.map((s, i) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'crop-shape'
    b.textContent = s.label
    b.setAttribute('role', 'radio')
    b.setAttribute('aria-checked', String(i === 0))
    b.addEventListener('click', () => {
      aspect = s.aspect
      shapeBtns.forEach((o, j) => o.setAttribute('aria-checked', String(j === i)))
      rect = fitAspect(W, H, aspect)
      paint()
    })
    shapes.append(b)
    return b
  })

  // Fit the picture to the window, then start with the whole picture selected.
  const layout = () => {
    if (!img.naturalWidth) return
    const before = { W, H }
    const maxW = Math.max(120, window.innerWidth - 56)
    const maxH = Math.max(120, window.innerHeight - 160)
    const s = Math.min(1, maxW / img.naturalWidth, maxH / img.naturalHeight)
    W = Math.round(img.naturalWidth * s)
    H = Math.round(img.naturalHeight * s)
    img.style.width = `${W}px`
    img.style.height = `${H}px`
    frame.style.width = `${W}px`
    frame.style.height = `${H}px`
    if (!before.W) rect = { x: 0, y: 0, w: W, h: H }
    else {
      const k = W / before.W
      rect = { x: rect.x * k, y: rect.y * k, w: rect.w * k, h: rect.h * k }
    }
    paint()
  }
  img.addEventListener('load', layout)
  img.addEventListener('error', () => close(null, 'Couldn’t open that picture.'))
  img.src = url
  window.addEventListener('resize', layout)

  // Dragging: a handle resizes, inside the box moves it, elsewhere on the picture draws a new box.
  let drag: { kind: 'move' | 'draw' | Handle; sx: number; sy: number; start: Rect; id: number } | null = null
  const local = (e: PointerEvent) => {
    const b = frame.getBoundingClientRect()
    return { x: e.clientX - b.left, y: e.clientY - b.top }
  }
  frame.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return
    e.preventDefault()
    const h = (e.target as HTMLElement).dataset?.h as Handle | undefined
    const p = local(e)
    const inBox = p.x >= rect.x && p.x <= rect.x + rect.w && p.y >= rect.y && p.y <= rect.y + rect.h
    drag = { kind: h ?? (inBox ? 'move' : 'draw'), sx: p.x, sy: p.y, start: rect, id: e.pointerId }
    frame.setPointerCapture(e.pointerId)
    root.classList.add('crop-dragging')
  })
  frame.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return
    const p = local(e)
    const dx = p.x - drag.sx
    const dy = p.y - drag.sy
    if (drag.kind === 'move') rect = moveRect(drag.start, dx, dy, W, H)
    else if (drag.kind === 'draw') {
      if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return
      if (aspect) {
        // Draw out from the start corner, in the chosen shape.
        const corner: Handle = `${dy < 0 ? 'n' : 's'}${dx < 0 ? 'w' : 'e'}` as Handle
        rect = resizeRect({ x: drag.sx, y: drag.sy, w: 0, h: 0 }, corner, dx, dy, W, H, 1, aspect)
      } else rect = rectFromPoints(drag.sx, drag.sy, p.x, p.y, W, H)
    } else rect = resizeRect(drag.start, drag.kind, dx, dy, W, H, 24, aspect)
    paint()
  })
  const endDrag = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return
    drag = null
    root.classList.remove('crop-dragging')
    // A tiny box from a stray click goes back to what it was.
    if (rect.w < 8 || rect.h < 8) rect = fitAspect(W, H, aspect)
    paint()
  }
  frame.addEventListener('pointerup', endDrag)
  frame.addEventListener('pointercancel', endDrag)

  const apply = async () => {
    if (isWhole(rect, W, H)) return close(null)
    applyBtn.disabled = true
    applyBtn.textContent = 'Cropping…'
    try {
      const src = toSourceRect(rect, W, H, img.naturalWidth, img.naturalHeight)
      const out = cropOutput(mime, name)
      const canvas = document.createElement('canvas')
      canvas.width = src.w
      canvas.height = src.h
      const ctx = canvas.getContext('2d')
      if (!ctx) throw new Error('No canvas')
      if (out.mime === 'image/jpeg') {
        ctx.fillStyle = '#fff'
        ctx.fillRect(0, 0, src.w, src.h)
      }
      ctx.drawImage(img, src.x, src.y, src.w, src.h, 0, 0, src.w, src.h)
      const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, out.mime, out.quality))
      if (!blob) throw new Error('Couldn’t make the picture')
      // Some systems can't write WebP: whatever came back decides the type.
      const real = cropOutput(blob.type || out.mime, out.name)
      close({ bytes: new Uint8Array(await blob.arrayBuffer()), mime: real.mime, name: real.name })
    } catch {
      close(null, 'Couldn’t crop that picture.')
    }
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      close(null)
    } else if (e.key === 'Enter' && !applyBtn.disabled && !(e.target as HTMLElement)?.closest?.('button')) {
      e.preventDefault()
      e.stopPropagation()
      void apply()
    }
  }
  window.addEventListener('keydown', onKey, true)
  root.querySelector('.crop-cancel')!.addEventListener('click', () => close(null))
  root.querySelector('.crop-reset')!.addEventListener('click', () => {
    rect = fitAspect(W, H, aspect)
    paint()
  })
  applyBtn.addEventListener('click', () => void apply())
  // A click on the dark backdrop (not the picture or the buttons) cancels.
  root.addEventListener('pointerdown', (e) => {
    if (e.target === root || (e.target as HTMLElement).classList.contains('crop-stage')) close(null)
  })

  let closed = false
  function close(r: CropResult | null, error?: string) {
    if (closed) return
    closed = true
    window.removeEventListener('keydown', onKey, true)
    window.removeEventListener('resize', layout)
    root.remove()
    URL.revokeObjectURL(url)
    if (error) fail(new Error(error))
    else finish(r)
  }

  document.body.append(root)
  applyBtn.focus()
  return { done, close: () => close(null) }
}
