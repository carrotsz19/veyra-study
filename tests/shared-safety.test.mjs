// Notes and files that come from other people: links, attachments, and where windows may go.
// Run: node --test tests/shared-safety.test.mjs
import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import ts from 'typescript'
import { Link, isAllowedUri } from '@tiptap/extension-link'
import { isBundledPage } from '../src/main/own-page.ts'
import { cleanName, isAppPackage, opensDirectly, typeToKeep } from '../src/shared/file-types.ts'
import { linkAllowed } from '../src/renderer/src/components/notes/linkRule.ts'

/* ---------- where Veyra's windows may go ---------- */
test('only the app’s own page counts as its own', () => {
  const page = 'C:\\Users\\José Ng\\AppData\\Local\\Programs\\Veyra Study\\resources\\app.asar\\out\\renderer\\index.html'
  const own = pathToFileURL(page, { windows: true }).href
  const ok = (u) => isBundledPage(u, page, true)
  assert.ok(ok(own))
  assert.ok(ok(own + '?theme=dark'))
  assert.ok(ok(own + '#notes'))
  assert.ok(ok(own.replace('C:', 'c:')))
  // A page with the same ending on another computer, reached by address or by a link inside a note.
  assert.ok(!ok('file://server.example/share/renderer/index.html'))
  assert.ok(!ok(new URL('//server.example/share/renderer/index.html', own).href))
  assert.ok(!ok(new URL('\\\\server.example\\share\\renderer\\index.html', own).href))
  assert.ok(!ok('file:////server.example/share/renderer/index.html'))
  assert.ok(!ok('file://server.example/C:/Users/Jos%C3%A9%20Ng/AppData/Local/Programs/Veyra%20Study/resources/app.asar/out/renderer/index.html'))
  // Another file on this computer.
  assert.ok(!ok('file:///C:/Users/me/Downloads/renderer/index.html'))
  assert.ok(!ok(own.replace('index.html', 'other.html')))
  assert.ok(!ok('https://server.example/renderer/index.html'))
  assert.ok(!ok('not an address'))
})

/* ---------- links in notes ---------- */
test('links in notes can’t point at another computer’s files', () => {
  const ok = (u) => linkAllowed(u, (x) => !!isAllowedUri(x))
  for (const u of ['https://example.com/a', 'http://example.com', 'mailto:a@example.com', 'example.com', 'www.example.com/x?y=1', '#top']) assert.ok(ok(u), u)
  for (const u of ['//server.example/share/x.html', '\\\\server.example\\share', '/\\server.example/x', ' //server.example/x', '\t//server.example/x', '\u0001//server.example/x', '\u00a0//server.example/x', 'javascript:alert(1)', 'file://server.example/x'])
    assert.ok(!ok(u), JSON.stringify(u))
})

test('a refused link from someone else’s note is drawn without its address', () => {
  const options = { ...Link.options, isAllowedUri: (url, { defaultValidate }) => linkAllowed(url, defaultValidate) }
  const draw = (href) => Link.config.renderHTML.call({ options }, { HTMLAttributes: { href, target: '_self' } })[1].href
  assert.equal(draw('//server.example/share/renderer/index.html'), '')
  assert.equal(draw('https://example.com'), 'https://example.com')
})

/* ---------- attached files ---------- */
test('documents and media open; programs, scripts and web pages don’t', () => {
  for (const n of ['a.pdf', 'a.DOCX', 'a.pptx', 'a.png', 'a.heic', 'a.m4a', 'a.mov', 'a.zip', 'a.epub']) assert.ok(opensDirectly(n), n)
  for (const n of ['exe', 'hta', 'bat', 'cmd', 'com', 'scr', 'js', 'jse', 'vbs', 'wsf', 'ps1', 'msi', 'lnk', 'url', 'reg', 'jar', 'py', 'iso', 'docm', 'xlsm', 'html', 'svg', 'one', 'chm', 'bin'])
    assert.ok(!opensDirectly(`Lecture 4.pdf.${n}`), n)
  assert.ok(isAppPackage('x.APK'))
  assert.ok(!isAppPackage('x.pdf'))
})

test('a program can’t keep a document’s type or a turned-around name', () => {
  assert.equal(typeToKeep('hta', undefined, 'application/pdf'), 'application/octet-stream')
  assert.equal(typeToKeep('pdf', 'application/pdf', 'text/plain'), 'application/pdf')
  assert.equal(typeToKeep('flac', undefined, 'audio/flac'), 'audio/flac')
  assert.equal(typeToKeep('bin', undefined, 'image/jpeg'), 'image/jpeg')
  assert.equal(cleanName('notes\u202efdp.exe'), 'notesfdp.exe')
  assert.equal(cleanName(' 👩‍💻 a/b?.pdf '), '👩‍💻 ab.pdf')
})

/* ---------- the real Files class, with Electron stood in for ---------- */
const root = mkdtempSync(join(tmpdir(), 'veyra-files-'))
after(() => rmSync(root, { recursive: true, force: true }))
globalThis.__shell = { opened: [], shown: [] }
const stub = (code) => ({ url: `data:text/javascript,${encodeURIComponent(code)}`, shortCircuit: true })
registerHooks({
  resolve(spec, ctx, next) {
    if (spec === 'electron')
      return stub(
        `const s = globalThis.__shell; export const app = { getPath: () => ${JSON.stringify(root)} }, dialog = {}, protocol = {}, shell = { openPath: async (p) => (s.opened.push(p), ''), showItemInFolder: (p) => void s.shown.push(p) }`
      )
    if (spec === './account') return stub('export const accountDir = (x) => x')
    if (spec === '../shared/file-types') return next('../shared/file-types.ts', ctx)
    return next(spec, ctx)
  },
  // Node only strips types; files.ts also uses TypeScript's constructor shorthand.
  load(url, ctx, next) {
    if (!url.endsWith('/src/main/files.ts')) return next(url, ctx)
    const { outputText } = ts.transpileModule(readFileSync(new URL(url), 'utf8'), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } })
    return { format: 'module', source: outputText, shortCircuit: true }
  }
})
const { Files } = await import('../src/main/files.ts')
const files = new Files(() => null)
const bytes = new Uint8Array([1, 2, 3])

test('a disguised program from a shared note is shown in its folder, never run', async () => {
  for (const [name, mime] of [['Lecture 4.hta', 'application/pdf'], ['photo.hta', 'image/bmp'], ['x.exe', ''], ['', 'application/x-msdownload']]) {
    const a = files.fromBytes(name, mime, bytes)
    if (name) assert.equal(a.mime, 'application/octet-stream', name)
    await assert.rejects(files.open(a.id), /can run as programs/)
  }
  assert.equal(globalThis.__shell.opened.length, 0)
  assert.equal(globalThis.__shell.shown.length, 4)
})

test('a program saved by an earlier version isn’t run either', async () => {
  const id = '11111111-2222-3333-4444-555555555555.exe'
  mkdirSync(join(root, 'attachments'), { recursive: true })
  writeFileSync(join(root, 'attachments', id), bytes)
  await assert.rejects(files.open(id))
  assert.equal(globalThis.__shell.opened.length, 0)
})

test('ordinary files still open, and saved ones are marked as downloaded', async () => {
  const a = files.fromBytes('Lecture 4.pdf', 'application/pdf', bytes)
  assert.deepEqual([a.name, a.mime, a.size], ['Lecture 4.pdf', 'application/pdf', 3])
  await files.open(a.id)
  const p = join(root, 'attachments', a.id)
  assert.deepEqual(globalThis.__shell.opened, [p])
  assert.deepEqual([...readFileSync(p)], [1, 2, 3])
  if (process.platform === 'win32') assert.match(readFileSync(`${p}:Zone.Identifier`, 'utf8'), /ZoneId=3/)
  const d = files.fromDownload('Slides', 'image/jpeg', bytes)
  assert.equal(d.mime, 'image/jpeg')
  assert.ok(existsSync(join(root, 'attachments', d.id)))
})
