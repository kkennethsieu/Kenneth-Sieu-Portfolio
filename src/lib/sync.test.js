import { describe, expect, it } from 'vitest'
import { addRun, initialRuns, nextWaiting, requeue, setStatus } from './sync'

describe('offline queue', () => {
  it('saves a new run as waiting', () => {
    expect(addRun(initialRuns).at(-1)).toMatchObject({ id: 3, status: 'waiting' })
  })

  it('sends the oldest waiting run first', () => {
    const runs = addRun(addRun(initialRuns))
    expect(nextWaiting(runs).id).toBe(3)
    expect(nextWaiting(setStatus(runs, 3, 'synced')).id).toBe(4)
  })

  it('puts an interrupted run back in the queue', () => {
    const sending = setStatus(addRun(initialRuns), 3, 'sending')
    expect(requeue(sending).at(-1).status).toBe('waiting')
  })

  it('never drops a run that has not synced', () => {
    let runs = initialRuns
    for (let i = 0; i < 4; i++) runs = addRun(runs)
    expect(runs.every((run) => run.status === 'waiting')).toBe(true)
    expect(addRun(runs)).toBeNull()
  })
})
