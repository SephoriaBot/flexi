
import { useEffect, useState } from 'react'
import { Show, SignInButton, UserButton, useAuth } from '@clerk/react'
import Player from './Player'
import Calendar from './Calendar'
import { RoutineName } from './routines'

const tiers = [
  { name: 'Beginner', minutes: 10, unlock: 0, check: '' },
  { name: 'Intermediate', minutes: 20, unlock: 12, check: 'Can you hold a low lunge and a half split for 60 seconds each side, relaxed and pain-free?' },
  { name: 'Advanced', minutes: 30, unlock: 24, check: 'Can you hold lizard and pigeon for 60 seconds each side, relaxed and pain-free?' },
]

function Home() {
  const { getToken } = useAuth()
  const [total, setTotal] = useState<number | null>(null)
  const [dates, setDates] = useState<string[]>([])
  const [unlocked, setUnlocked] = useState(10)
  const [error, setError] = useState(false)
  const [minutes, setMinutes] = useState(10)
  const [active, setActive] = useState<RoutineName | null>(null)

  async function api(init?: RequestInit) {
    const res = await fetch('/api/sessions', {
      ...init,
      headers: {
        Authorization: `Bearer ${await getToken()}`,
        'Content-Type': 'application/json',
      },
    })
    if (!res.ok) throw new Error(String(res.status))
    const data = await res.json()
    setTotal(data.total)
    setDates(data.dates)
    setUnlocked(data.unlocked)
  }

  useEffect(() => {
    api().catch(() => setError(true))
  }, [])

  if (active) return <Player
    routine={active}
    minutes={minutes}
    total={total ?? 0}
    onQuit={() => setActive(null)}
    onFinish={async () => {
      await api({
        method: 'POST',
        body: JSON.stringify({ routine: active, minutes }),
      })
      setActive(null)
    }}
  />

  if (error) return <main><p>Your progress didn’t load. Refresh to try again.</p></main>
  if (total === null) return <main><p>Loading your progress…</p></main>

  const next = tiers.find(t => t.minutes > unlocked)
  const ready = next && total >= next.unlock

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Flexi<span>.</span></h1>
          <p>Your little space to grow.</p>
        </div>
        <UserButton />
      </header>

      {/* PROGRESS */}
      <section className="progress-card">
        <div className="section-label">YOUR JOURNEY</div>
        <div className="progress-number">{total}</div>
        <div className="progress-description">
          {total === 1 ? 'set completed' : 'sets completed'}
        </div>
        <div className="progress-divider" />
        <p className="progress-message">
          Every little stretch brings you closer.
        </p>
      </section>

      {/* LEVEL UNLOCK */}
      {ready && (
        <section className="unlock-card">
          <div className="section-label">A NEW MILESTONE</div>
          <h2>Ready for {next.name}?</h2>
          <p>{next.check}</p>
          <button
            className="primary"
            onClick={() => {
              api({
                method: 'POST',
                body: JSON.stringify({ unlock: next.minutes }),
              }).catch(() => setError(true))
            }}
          >
            Yes, unlock it
          </button>
          <p className="note">Not yet? Keep training at your level. This will wait for you.</p>
        </section>
      )}

      {/* ROUTINES */}
      <section className="routine-section">
        <div className="section-heading">
          <div>
            <div className="section-label">LET'S GET MOVING</div>
            <h2>Choose your routine</h2>
          </div>
        </div>

        <div className="tiers">
          {tiers.map(t => (
            <button
              key={t.name}
              disabled={t.minutes > unlocked}
              aria-pressed={minutes === t.minutes}
              onClick={() => setMinutes(t.minutes)}
            >
              {t.name}
              <small>{t.minutes > unlocked ? '🔒 ' : ''}{t.minutes} min</small>
            </button>
          ))}
        </div>

        <div className="routine-buttons">
          <button
            className="primary"
            onClick={() => setActive('flexibility')}
          >
            Full-body flexibility
            <span>→</span>
          </button>
          <button
            className="primary alt"
            onClick={() => setActive('splits')}
          >
            Splits training
            <span>→</span>
          </button>
        </div>
      </section>

      {/* CALENDAR */}
      <section className="calendar-section">
        <div className="section-label">SHOWING UP FOR YOURSELF</div>
        <h2>Your consistency</h2>
        <Calendar dates={dates} />
      </section>
    </main>
  )
}

export default function App() {
  return (
    <>
      <Show when="signed-out">
        <main className="dashboard">
          <h1>Flexi<span>.</span></h1>
          <p>Gentle stretching, a little at a time.</p>
          <SignInButton mode="modal">
            <button className="primary">Sign in</button>
          </SignInButton>
        </main>
      </Show>
      <Show when="signed-in">
        <Home />
      </Show>
    </>
  )
}
