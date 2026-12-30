import { describe, expect, it } from 'vitest'
import { assign, billTotal, friends, totalFor, unassigned } from './split'

const none = [null, null, null, null]

describe('bill split', () => {
  it('starts with the whole bill unassigned', () => {
    expect(unassigned(none)).toBe(billTotal)
  })

  it('always adds up to the bill', () => {
    const owners = assign(assign(none, 0, 'kenny'), 1, 'maya')
    const claimed = friends.reduce((sum, friend) => sum + totalFor(owners, friend.id), 0)
    expect(claimed + unassigned(owners)).toBe(billTotal)
  })

  it('moves a dish to another friend, and clears it on a second tap', () => {
    const owners = assign(none, 2, 'dev')
    expect(totalFor(assign(owners, 2, 'maya'), 'dev')).toBe(0)
    expect(assign(owners, 2, 'dev')).toEqual(none)
  })
})
