import { links } from '../content'
import Todo from './Todo'

const LINKS = [
  ['Resume (PDF)', links.resume],
  ['GitHub', links.github],
  ['LinkedIn', links.linkedin],
]

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap contact-row">
        <div>
          <h2>Hiring? Let's talk.</h2>
          {links.email ? (
            <a className="email" href={`mailto:${links.email}`}>
              {links.email}
            </a>
          ) : (
            <Todo>Your email</Todo>
          )}
        </div>
        <nav aria-label="Contact links">
          {LINKS.map(([label, href]) =>
            href ? (
              <a key={label} href={href}>
                {label}
              </a>
            ) : (
              <Todo key={label}>{label}</Todo>
            ),
          )}
        </nav>
      </div>
    </footer>
  )
}
