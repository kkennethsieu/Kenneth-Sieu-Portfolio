import { useState } from 'react'
import { assign, billTotal, dishes, friends, totalFor, unassigned } from '../lib/split'

export default function HalvsyDemo() {
  const [selected, setSelected] = useState('maya')
  const [owners, setOwners] = useState(['kenny', null, 'dev', null])
  const left = unassigned(owners)

  return (
    <div className="demo">
      <div className="demo-controls thirds" role="group" aria-label="Pick a friend">
        {friends.map((friend) => (
          <button
            key={friend.id}
            className="demo-button"
            type="button"
            aria-pressed={selected === friend.id}
            style={selected === friend.id ? { background: friend.color, color: 'var(--page)' } : undefined}
            onClick={() => setSelected(friend.id)}
          >
            {friend.name} <span>${totalFor(owners, friend.id)}</span>
          </button>
        ))}
      </div>
      <ul className="rows">
        {dishes.map((dish, i) => {
          const owner = friends.find((friend) => friend.id === owners[i])
          return (
            <li key={dish.name}>
              <button type="button" onClick={() => setOwners(assign(owners, i, selected))}>
                <span>
                  <strong>{dish.name}</strong> ${dish.price}
                </span>
                <span className="tag" style={owner && { background: owner.color }}>
                  {owner ? owner.name : 'Tap to assign'}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <p className="demo-note" aria-live="polite">
        {left ? `$${left} left to split.` : `All $${billTotal} is split.`}
      </p>
    </div>
  )
}
