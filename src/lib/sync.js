// The offline queue behind the Stride demo. Pure functions, so they are easy to test.
// A run is saved on the phone first ("waiting"), then sent, then confirmed ("synced").

export const MAX_RUNS = 4

export const initialRuns = [
  { id: 1, miles: '3.1', status: 'synced' },
  { id: 2, miles: '5.0', status: 'synced' },
]

export const nextWaiting = (runs) => runs.find((run) => run.status === 'waiting')

export const setStatus = (runs, id, status) => runs.map((run) => (run.id === id ? { ...run, status } : run))

// Losing signal mid-send puts the run back in the queue instead of dropping it.
export const requeue = (runs) => runs.map((run) => (run.status === 'sending' ? { ...run, status: 'waiting' } : run))

// Returns null when the list is full of runs that haven't synced. Unsynced runs are never dropped.
export function addRun(runs) {
  const id = runs[runs.length - 1].id + 1
  const run = { id, miles: (2.4 + ((id * 7) % 5)).toFixed(1), status: 'waiting' }
  if (runs.length < MAX_RUNS) return [...runs, run]
  if (runs[0].status !== 'synced') return null
  return [...runs.slice(1), run]
}
