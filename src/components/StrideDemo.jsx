import { useEffect, useState } from 'react'
import { addRun, initialRuns, nextWaiting, requeue, setStatus } from '../lib/sync'

const LABELS = { synced: 'Synced', waiting: 'Waiting', sending: 'Sending' }

export default function StrideDemo() {
  const [runs, setRuns] = useState(initialRuns)
  const [offline, setOffline] = useState(false)
  const [note, setNote] = useState('Online. Every run is on the server.')

  // While online, send one run at a time. Going offline cancels the timer.
  const sending = runs.find((run) => run.status === 'sending')
  const waiting = nextWaiting(runs)
  const next = sending ?? waiting
  useEffect(() => {
    if (offline || !next) return
    const timer = setTimeout(
      () => {
        if (next.status === 'waiting') {
          setRuns((current) => setStatus(current, next.id, 'sending'))
          setNote(`Sending Run ${next.id}.`)
        } else {
          setRuns((current) => setStatus(current, next.id, 'synced'))
          setNote('Everything is synced. Nothing lost.')
        }
      },
      next.status === 'waiting' ? 250 : 750,
    )
    return () => clearTimeout(timer)
  }, [offline, next?.id, next?.status])

  const toggleOffline = () => {
    if (offline) setNote(waiting ? 'Back online.' : 'Back online. Nothing was waiting.')
    else {
      setRuns(requeue)
      setNote('No signal. Finish a run and see where it goes.')
    }
    setOffline(!offline)
  }

  const finishRun = () => {
    const updated = addRun(runs)
    if (!updated) {
      setNote(offline ? "That's four runs waiting. Turn airplane mode off to sync them." : 'Still sending. Give it a second.')
      return
    }
    setRuns(updated)
    if (offline) setNote(`Run ${updated.at(-1).id} is saved on the phone and waiting.`)
  }

  return (
    <div className="demo">
      <div className="demo-controls">
        <button className="demo-button" type="button" onClick={toggleOffline} aria-pressed={offline}>
          Airplane mode: {offline ? 'on' : 'off'}
        </button>
        <button className="demo-button solid" type="button" onClick={finishRun}>
          Finish a run
        </button>
      </div>
      <ul className="rows">
        {runs.map((run) => (
          <li key={run.id}>
            <span>
              <strong>Run {run.id}</strong> {run.miles} mi
            </span>
            <span className={`tag ${run.status}`}>{LABELS[run.status]}</span>
          </li>
        ))}
      </ul>
      <p className="demo-note" aria-live="polite">
        {note}
      </p>
    </div>
  )
}
