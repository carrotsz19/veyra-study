/**
 * Is this address the app's own page? Windows that show it can reach your data (window.veyra),
 * so index.ts lets a window go nowhere else. No Electron here, so tests can run it.
 */
import { fileURLToPath } from 'node:url'

/**
 * `bundled` is the full path of the app's own index.html. The whole path has to match: a file://
 * address can also point at another computer (file://server/share/...) or at any other file here.
 * What follows the path (?theme=..., #notes) doesn't matter.
 */
export function isBundledPage(address: string, bundled: string, windows = process.platform === 'win32'): boolean {
  try {
    const url = new URL(address)
    if (url.protocol !== 'file:') return false
    const path = fileURLToPath(url, { windows })
    return windows ? path.toLowerCase() === bundled.toLowerCase() : path === bundled
  } catch {
    return false
  }
}
