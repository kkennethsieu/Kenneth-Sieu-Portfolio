import { projects } from '../content'
import Gallery from './Gallery'

const byId = Object.fromEntries(projects.map((project) => [project.id, project]))

export default function Work() {
  return (
    <div id="work" className="work">
      <section id="scout" className="wrap section">
        <h2 className="display">Selected work</h2>
        <div className="feature">
          <Gallery name="scout-trailer" label="Scout trailer" className="wide" loop={['scout-trailer-3']} />
          <div>
            <h3>{byId.scout.title}</h3>
            <p>A landmark app tells you where the bridge is. Scout tells you where to put your feet, with real photos from that angle.</p>
            <p>I built the SwiftUI app and the FastAPI backend behind it, then seeded 400+ LA spots so it was useful on day one.</p>
            <Links project={byId.scout} />
          </div>
        </div>
      </section>

      <div className="panels">
        <Panel
          project={byId.halvsy}
          text="Scan the receipt, assign each item to a friend and everyone gets their own total. Heading to the App Store."
        >
          <Gallery name="halvsy-screens" label="Halvsy screens" className="panel-media" loop />
        </Panel>
        <Panel
          project={byId.scenerio}
          text="It cuts raw footage into a rough edit, then you redirect it in chat. First place, Gemini API track, BeaverHacks 2026."
        >
          <Gallery name="scenerio-clip" label="Scenerio cutting real footage" className="panel-media" loop />
        </Panel>
      </div>

      <div className="panels">
        <Panel
          project={byId.stride}
          text="Every run saves to the phone first, then syncs once you're back online. A retry never saves the same run twice."
        >
          <Gallery name="stride-screens" label="Stride's welcome, run summary and activity screens" className="panel-media" loop />
        </Panel>
        <Panel
          project={byId.beaver}
          text="A hands-free baby log my capstone team is building in React Native. I own voice, from hearing its name to the conversation after."
        >
          <Gallery name="beaver-screens" label="Little Beaver Tracker hearing a feeding, asking which baby, then logging it" className="whole-slide" introCaption="See it in the app">
            <ol className="steps">
              <li>
                <strong>You say "Hey Beaver"</strong>
                <span>A native Swift module listens for it on iPhone. On Android, a JavaScript engine does.</span>
              </li>
              <li>
                <strong>You say what happened</strong>
                <span>"Had 3 ounces of formula." If you didn't say which baby, it asks.</span>
              </li>
              <li>
                <strong>It logs it</strong>
                <span>Then it goes back to listening for its name.</span>
              </li>
            </ol>
          </Gallery>
        </Panel>
      </div>
    </div>
  )
}

function Panel({ project, text, children }) {
  return (
    <section id={project.id} className="panel">
      <h3>{project.title}</h3>
      <p>{text}</p>
      {children}
      <Links project={project} />
    </section>
  )
}

function Links({ project }) {
  const links = project.appStore ? [{ label: 'App Store', href: project.appStore }, ...project.links] : project.links
  if (!links.length) return null
  return (
    <p className="links">
      {links.map((link) => (
        <a key={link.href} href={link.href} style={{ color: project.color }} aria-label={`${project.name} on ${link.label === 'GitHub' ? 'GitHub' : 'the App Store'}`}>
          {link.label}
        </a>
      ))}
    </p>
  )
}
