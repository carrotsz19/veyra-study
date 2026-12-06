// Photo crop arithmetic. Run: node --test tests/crop.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { canCropMime, cropOutput, fitAspect, isWhole, moveRect, rectFromPoints, resizeRect, toSourceRect } from '../src/renderer/src/components/notes/cropMath.ts'

const near = (a, b) => Object.keys(b).forEach((k) => assert.ok(Math.abs(a[k] - b[k]) < 1e-6, `${k}: ${a[k]} vs ${b[k]}`))

test('moving stays inside the picture', () => {
  assert.deepEqual(moveRect({ x: 10, y: 10, w: 50, h: 50 }, 500, -500, 200, 100), { x: 150, y: 0, w: 50, h: 50 })
})

test('free resize clamps to the picture and a minimum size', () => {
  assert.deepEqual(resizeRect({ x: 10, y: 10, w: 100, h: 50 }, 'se', 1000, 1000, 200, 100), { x: 10, y: 10, w: 190, h: 90 })
  assert.deepEqual(resizeRect({ x: 10, y: 10, w: 100, h: 50 }, 'w', 500, 0, 200, 100, 24), { x: 86, y: 10, w: 24, h: 50 })
  assert.deepEqual(resizeRect({ x: 10, y: 10, w: 100, h: 50 }, 'nw', -50, -50, 200, 100), { x: 0, y: 0, w: 110, h: 60 })
})

test('resize with a shape keeps it and stays inside', () => {
  const r = resizeRect({ x: 0, y: 0, w: 50, h: 50 }, 'se', 100, 10, 200, 100, 24, 1)
  near(r, { x: 0, y: 0, w: 100, h: 100 })
  const e = resizeRect({ x: 20, y: 20, w: 40, h: 40 }, 'e', 20, 0, 200, 100, 24, 1)
  near(e, { x: 20, y: 10, w: 60, h: 60 })
  const nw = resizeRect({ x: 100, y: 50, w: 50, h: 25 }, 'nw', -500, -500, 200, 100, 24, 2)
  near(nw, { x: 0, y: 0, w: 150, h: 75 })
})

test('fitting a shape centres the biggest box', () => {
  near(fitAspect(200, 100, 1), { x: 50, y: 0, w: 100, h: 100 })
  near(fitAspect(200, 100, 16 / 9), { x: 11.111111111, y: 0, w: 177.777777777, h: 100 })
  assert.deepEqual(fitAspect(200, 100), { x: 0, y: 0, w: 200, h: 100 })
})

test('drawing a box between two points', () => {
  assert.deepEqual(rectFromPoints(150, 80, 20, -10, 200, 100), { x: 20, y: 0, w: 130, h: 80 })
})

test('screen box becomes full-size pixels', () => {
  assert.deepEqual(toSourceRect({ x: 25, y: 10, w: 50, h: 40 }, 100, 50, 4000, 2000), { x: 1000, y: 400, w: 2000, h: 1600 })
  assert.deepEqual(toSourceRect({ x: 0, y: 0, w: 100, h: 50 }, 100, 50, 333, 167), { x: 0, y: 0, w: 333, h: 167 })
  assert.deepEqual(toSourceRect({ x: 99.9, y: 49.9, w: 0, h: 0 }, 100, 50, 10, 5), { x: 9, y: 4, w: 1, h: 1 })
})

test('whole picture means nothing to crop', () => {
  assert.equal(isWhole({ x: 0, y: 0, w: 200, h: 100 }, 200, 100), true)
  assert.equal(isWhole({ x: 0, y: 0, w: 180, h: 100 }, 200, 100), false)
})

test('saved type and name', () => {
  assert.deepEqual(cropOutput('image/jpeg', 'IMG_1.JPG'), { mime: 'image/jpeg', name: 'IMG_1.JPG', quality: 0.92 })
  assert.deepEqual(cropOutput('image/png', 'shot.png'), { mime: 'image/png', name: 'shot.png', quality: undefined })
  assert.deepEqual(cropOutput('image/bmp', 'scan.bmp'), { mime: 'image/png', name: 'scan.png', quality: undefined })
  assert.deepEqual(cropOutput('image/webp', 'pasted'), { mime: 'image/webp', name: 'pasted.webp', quality: 0.92 })
  assert.equal(canCropMime('image/gif'), false)
  assert.equal(canCropMime('image/svg+xml'), false)
  assert.equal(canCropMime('image/jpeg'), true)
})
