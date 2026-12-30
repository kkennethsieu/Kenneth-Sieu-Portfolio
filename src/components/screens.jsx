import { dishes, friends } from '../lib/split'

// Drawn stand-ins for each app, animated by `p` (0 to 1).
// They disappear one by one as recordings are added to src/media.

const ease = (p, from, to) => 1 - (1 - Math.max(0, Math.min(1, (p - from) / (to - from)))) ** 3

function Scout({ p }) {
  return (
    <>
      <svg className="fill" viewBox="0 0 262 554" role="img" aria-label="Scout showing a photo spot in the hills at sunset">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5b4fa3" />
            <stop offset=".55" stopColor="#f0806a" />
            <stop offset="1" stopColor="#ffc56b" />
          </linearGradient>
        </defs>
        <rect width="262" height="554" fill="url(#sky)" />
        <circle cx="176" cy={150 + p * 62} r="34" fill="#fff0c4" />
        <path d="M0 262C40 232 74 246 112 222S196 214 262 246V554H0Z" fill="#c25f78" />
        <path d="M0 304C52 268 96 300 142 276S222 262 262 288V554H0Z" fill="#7f4577" />
        <path d="M0 356C60 318 104 346 158 330S232 336 262 322V554H0Z" fill="#432c5a" />
        <path
          d="M58 344V262M58 268C46 258 36 262 30 274M58 266C64 252 78 254 86 266M58 264C50 250 38 248 28 256M58 264C68 246 82 244 92 252"
          fill="none"
          stroke="#2b1c40"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      <svg
        className="viewfinder"
        viewBox="0 0 182 200"
        aria-hidden="true"
        style={{ opacity: ease(p, 0.05, 0.3), transform: `scale(${1.25 - 0.25 * ease(p, 0.05, 0.35)})` }}
      >
        <path d="M2 32V2H32M150 2H180V32M180 168V198H150M32 198H2V168" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="spot" style={{ transform: `translateY(${230 * (1 - ease(p, 0.3, 0.6))}px)` }}>
        <strong>Ridge at golden hour</strong>
        <p>By the palm, facing west</p>
        <div className="spot-tags">
          <span>35 mm</span>
          <span>1.2 mi away</span>
        </div>
        <div className="spot-action">Look around</div>
      </div>
    </>
  )
}

const ROUTE = 'M52 300C20 240 60 200 96 210S150 250 186 220 232 150 190 136 110 170 84 140 70 70 120 66'

function Stride({ p }) {
  const seconds = Math.round(p * 3.1 * 510) // 3.1 miles at 8:30 per mile
  return (
    <>
      <svg className="route" viewBox="0 0 262 360" role="img" aria-label="Stride recording a running route">
        <rect width="262" height="360" fill="#dcefdc" />
        <path d="M150 0C130 70 196 110 262 104V0Z" fill="#8cc8f5" />
        <path d="M0 250C60 226 90 290 150 280S230 300 262 284V360H0Z" fill="#bfe0c0" />
        <path d={ROUTE} fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
        {p > 0.01 && (
          <path d={ROUTE} pathLength="100" fill="none" stroke="#1557e0" strokeWidth="7" strokeLinecap="round" strokeDasharray="100 200" strokeDashoffset={100 - p * 100} />
        )}
        <circle cx="52" cy="300" r="9" fill="#16181d" stroke="#fff" strokeWidth="3" />
      </svg>
      <div className="run">
        <div className="run-miles">{(p * 3.1).toFixed(2)}</div>
        <span>miles</span>
        <div className="run-stats">
          <div>
            <strong>
              {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
            </strong>
            <span>time</span>
          </div>
          <div>
            <strong>8:30</strong>
            <span>per mile</span>
          </div>
        </div>
      </div>
    </>
  )
}

const BULBS = [[70, 68], [135, 75], [200, 68], [340, 12], [405, 6], [470, 13]]

function Scenerio({ p }) {
  return (
    <>
      <svg className="preview" viewBox="0 0 540 250" role="img" aria-label="A video preview of two dancers under string lights">
        <rect width="540" height="250" fill="#4b2a63" />
        <path d="M0 40Q135 110 270 40T540 40" fill="none" stroke="#ffd98a" strokeWidth="2" />
        {BULBS.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="6" fill="#ffd98a" />
        ))}
        <rect y="205" width="540" height="45" fill="#2d183f" />
        <g transform={`translate(${Math.sin(p * 12) * 16} 0)`}>
          <circle cx="246" cy="98" r="15" fill="#f2b591" />
          <path d="M230 118H260L268 222H222Z" fill="#17192b" />
          <circle cx="290" cy="106" r="14" fill="#c98460" />
          <path d="M278 124H302L336 222H252Z" fill="#fff3f7" />
          <path d="M256 132L284 142" stroke="#f2b591" strokeWidth="8" strokeLinecap="round" />
        </g>
      </svg>
      <div className="shots">
        <div style={{ flexGrow: 7 - 5 * ease(p, 0.4, 0.65), background: '#ff9ec7' }} />
        <div style={{ flexGrow: 3, background: '#ffb52e' }} />
        <div style={{ flexGrow: 4, background: '#7cc4ff' }} />
        <div style={{ flexGrow: 2, background: '#8fe0b0' }} />
      </div>
      <div className="chat">
        <p className="chat-you">The opening drags. Tighten it.</p>
        <p className="chat-reply" style={{ opacity: ease(p, 0.45, 0.6) }}>
          Trimmed the first shot. Keep this cut?
        </p>
      </div>
    </>
  )
}

const ORDER = ['kenny', 'maya', 'dev', 'maya']

function Halvsy({ p }) {
  const owners = ORDER.map((id, i) => (p > 0.12 + i * 0.18 ? friends.find((f) => f.id === id) : null))
  return (
    <div className="receipt-screen">
      <strong className="receipt-title">Ramen night</strong>
      <div className="receipt">
        {dishes.map((dish, i) => (
          <div key={dish.name}>
            <span>{dish.name}</span>
            <span>${dish.price}</span>
            <b style={{ background: owners[i]?.color ?? '#e3e8e4' }}>{owners[i]?.name[0]}</b>
          </div>
        ))}
      </div>
      <div className="receipt-totals">
        {friends.map((friend) => (
          <div key={friend.id}>
            <span>{friend.name}</span>
            <strong>${dishes.reduce((sum, dish, i) => sum + (owners[i] === friend ? dish.price : 0), 0)}.00</strong>
          </div>
        ))}
      </div>
    </div>
  )
}

function Beaver({ p }) {
  const awake = p > 0.35
  return (
    <div className="voice">
      <strong style={{ opacity: ease(p, 0.2, 0.35) }}>"Hey Beaver"</strong>
      <div className="wave" aria-hidden="true">
        {Array.from({ length: 13 }, (_, n) => (
          <i key={n} style={{ height: 10 + (awake ? 88 : 14) * Math.abs(Math.sin(n * 1.9 + p * 22)) * (1 - Math.abs(n - 6) / 9) }} />
        ))}
      </div>
      <div className="mic" style={{ background: awake ? '#d9a441' : '#fff' }}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#16181d" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <rect x="9" y="2.5" width="6" height="11" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0M12 18v3.5" />
        </svg>
      </div>
      <span>{awake ? 'Listening' : 'Waiting for the wake word'}</span>
    </div>
  )
}

export const screens = { scout: Scout, stride: Stride, scenerio: Scenerio, halvsy: Halvsy, beaver: Beaver }
