import { SHOW_TODOS } from '../lib/env'

// A dashed reminder for content that isn't filled in yet. Renders nothing on the live site.
export default function Todo({ children }) {
  return SHOW_TODOS ? <span className="todo">{children}</span> : null
}
