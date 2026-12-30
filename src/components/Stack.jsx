import {
  siDocker,
  siExpo,
  siFastapi,
  siFirebase,
  siGooglecloud,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siReact,
  siSwift,
  siTailwindcss,
} from 'simple-icons'

// Rows of six: iOS, then web and cross-platform, then backend.
// `letters` covers Apple frameworks that have no logo in the icon set.
const tools = [
  { name: 'Swift', icon: siSwift },
  { name: 'SwiftUI', letters: 'UI' },
  { name: 'SwiftData', letters: 'SD' },
  { name: 'MapKit', letters: 'MK' },
  { name: 'HealthKit', letters: 'HK' },
  { name: 'Vision', letters: 'Vi' },
  { name: 'React Native', icon: siReact },
  { name: 'Expo', icon: siExpo },
  { name: 'React', icon: siReact },
  { name: 'Next.js', icon: siNextdotjs },
  { name: 'JavaScript', icon: siJavascript },
  { name: 'Tailwind CSS', icon: siTailwindcss },
  { name: 'Python', icon: siPython },
  { name: 'FastAPI', icon: siFastapi },
  { name: 'Node.js', icon: siNodedotjs },
  { name: 'Firebase', icon: siFirebase },
  { name: 'Google Cloud', icon: siGooglecloud },
  { name: 'Docker', icon: siDocker },
]

export default function Stack() {
  return (
    <section id="stack" className="wrap section">
      <h2>What I build with</h2>
      <ul className="tools">
        {tools.map(({ name, icon, letters }) => (
          <li key={name}>
            <span className="tool-logo" aria-hidden="true">
              {icon ? (
                <svg viewBox="0 0 24 24" fill={`#${icon.hex}`}>
                  <path d={icon.path} />
                </svg>
              ) : (
                letters
              )}
            </span>
            <strong>{name}</strong>
          </li>
        ))}
      </ul>
    </section>
  )
}
