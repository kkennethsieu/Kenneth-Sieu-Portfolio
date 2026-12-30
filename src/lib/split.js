// Bill math for the Halvsy demo.
export const friends = [
  { id: 'kenny', name: 'Kenny', color: '#d9a441' },
  { id: 'maya', name: 'Maya', color: '#c4839f' },
  { id: 'dev', name: 'Dev', color: '#6f9fc8' },
]

export const dishes = [
  { name: 'Ramen', price: 16 },
  { name: 'Gyoza', price: 9 },
  { name: 'Karaage', price: 12 },
  { name: 'Soda', price: 8 },
]

export const billTotal = dishes.reduce((sum, dish) => sum + dish.price, 0)

// owners[i] is the friend id for dishes[i], or null
export const totalFor = (owners, friendId) =>
  dishes.reduce((sum, dish, i) => sum + (owners[i] === friendId ? dish.price : 0), 0)

export const unassigned = (owners) => totalFor(owners, null)

// Tapping a dish the friend already owns takes it back off them.
export const assign = (owners, index, friendId) =>
  owners.map((owner, i) => (i !== index ? owner : owner === friendId ? null : friendId))
