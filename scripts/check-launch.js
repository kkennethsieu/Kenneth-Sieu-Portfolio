// Lists everything still missing before the site is ready to share.
import { existsSync, readdirSync } from 'node:fs'
import { links, path, projects } from '../src/content.js'

const files = readdirSync(new URL('../src/media', import.meta.url)).map((f) => f.replace(/\.[^.]+$/, ''))
const missing = []

for (const [name, value] of Object.entries(links)) if (!value) missing.push(`Link: ${name}`)
if (links.resume && !existsSync(new URL(`../public${links.resume}`, import.meta.url))) missing.push(`File: public${links.resume}`)
for (const stop of path) {
  if (!stop.dates) missing.push(`Dates: ${stop.title}`)
  if (stop.lesson === null) missing.push(`Lesson: ${stop.title}`)
}
for (const name of ['about-photo', 'scout-trailer', 'stride-screens', 'scenerio-clip', 'halvsy-screens', 'beaver-screens', ...projects.filter((p) => p.onTimeline !== false).map((p) => p.media)])
  if (!files.includes(name)) missing.push(`Media: ${name}`)

console.log(missing.length ? `${missing.length} things left:\n- ${missing.join('\n- ')}` : 'Nothing missing. Ready to share.')
