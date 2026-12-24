/**
 * Which addresses a link in a note may have, on top of the editor's own rule (no javascript:, file:…).
 * Nothing starting with a slash: in the installed app "//server/…" means a file on another computer,
 * and a note can come from someone else. Browsers skip spaces and control characters in front.
 */
export const linkAllowed = (url: string, defaultValidate: (url: string) => boolean): boolean => !/^[\u0000-\u0020\u00a0]*[\\/]/.test(url) && defaultValidate(url)
