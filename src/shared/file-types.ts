/** Which attached files Veyra opens itself, and what it says about the rest. */

/** Documents, pictures, sound, video and archives: opening one shows it, it can't run as a program. */
const OPENS = new Set(
  (
    'pdf txt md csv tsv log json tex bib rtf epub mobi djvu xps ' +
    'doc docx ppt pptx pps ppsx xls xlsx odt ods odp pages numbers key ' +
    'png jpg jpeg jfif gif webp bmp avif heic heif tif tiff psd ' +
    'mp3 m4a wav webm ogg oga opus aac flac wma aiff amr mp4 m4v mov mkv avi wmv 3gp srt vtt ' +
    'zip rar 7z ggb'
  ).split(' ')
)
/** An extension or a file name ("pdf", "notes.pdf"). */
const extOf = (name: string) => (name.split('.').pop() ?? '').toLowerCase()
export const opensDirectly = (name: string): boolean => OPENS.has(extOf(name))

/**
 * The type to keep for a saved file. The type that came with it is only believed for ordinary files,
 * so a program can't be stored as "application/pdf" and show up in a note as a PDF.
 * ("bin" is what a file without an extension gets.)
 */
export const typeToKeep = (ext: string, known: string | undefined, given: string | undefined): string =>
  known ?? ((opensDirectly(ext) || ext === 'bin') && given ? given : 'application/octet-stream')

/** Android app packages: the phone would offer to install one. */
export const isAppPackage = (name: string): boolean => /^(apk|apks|apkm|xapk|aab)$/.test(extOf(name))

/**
 * A name for saving: no characters Windows refuses, and no marks that turn text around
 * (with one, "notes[mark]fdp.exe" reads as "notesexe.pdf").
 */
export const cleanName = (name: unknown): string =>
  String(name || '')
    .replace(/[<>:"/\\|?*\u0000-\u001f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
    .trim()
