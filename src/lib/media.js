// Finds files in src/media by name, whatever the extension.
// Drop in scout-trailer.mp4 and its placeholder is replaced.
// Add scout-trailer-2.jpg, scout-trailer-3.png and so on, and that spot becomes a carousel.
const files = import.meta.glob('../media/*.{mp4,webm,mov,jpg,jpeg,png,webp,gif}', { eager: true, query: '?url', import: 'default' })

const byName = {}
for (const [file, url] of Object.entries(files)) {
  const [, name, ext] = file.match(/([^/]+)\.(\w+)$/)
  byName[name] = { name, url, isVideo: /^(mp4|webm|mov)$/i.test(ext) }
}

export const getMedia = (name) => byName[name] ?? null

// The main file first, then name-2, name-3... in number order.
export function getMediaSet(name) {
  const position = (key) => (key === name ? 1 : key.startsWith(`${name}-`) ? Number(key.slice(name.length + 1)) : NaN)
  return Object.keys(byName)
    .filter((key) => position(key) >= 1)
    .sort((a, b) => position(a) - position(b))
    .map((key) => byName[key])
}
