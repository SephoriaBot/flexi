import { useEffect, useState } from 'react'
import { Show, SignInButton, UserButton, useAuth } from '@clerk/react'
import Player from './Player'
import Calendar from './Calendar'
import { RoutineName } from './routines'
import Illustration from './Illustration'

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
      headers: { Authorization: `Bearer ${await getToken()}`, 'Content-Type': 'application/json' },
    })
    if (!res.ok) throw new Error(String(res.status))
    const data = await res.json()
    setTotal(data.total)
    setDates(data.dates)
    setUnlocked(data.unlocked)
  }
  useEffect(() => { api().catch(() => setError(true)) }, [])

  if (active) return <Player routine={active} minutes={minutes} total={total ?? 0} onQuit={() => setActive(null)}
    onFinish={async () => {
      await api({ method: 'POST', body: JSON.stringify({ routine: active, minutes }) })
      setActive(null)
    }} />

  if (error) return <main><p>Your progress didn’t load. Refresh to try again.</p></main>
  if (total === null) return <main><p>Loading your progress…</p></main>
  const next = tiers.find(t => t.minutes > unlocked)
  const ready = next && total >= next.unlock

  return (
    <main>
      <header><h1>Flexi</h1><UserButton /></header>
      <div className="illustration-row">
  <Illustration name="lotusfilled" className="large" />
</div>
      <p>{total} {total === 1 ? 'set' : 'sets'} done.{next && !ready && ` ${next.unlock - total} more to check in for ${next.name}.`}</p>
      {ready && (
        <section className="calendar">
          <p><strong>Ready for {next.name}?</strong></p>
          <p>{next.check}</p>
          <button className="primary" onClick={() => {
            api({ method: 'POST', body: JSON.stringify({ unlock: next.minutes }) }).catch(() => setError(true))
          }}>Yes, unlock it</button>
          <p>Not yet? Keep training at your level. This will wait for you.</p>
        </section>
      )}
      <div className="tiers">
        {tiers.map(t => (
          <button key={t.name} disabled={t.minutes > unlocked} aria-pressed={minutes === t.minutes}
            onClick={() => setMinutes(t.minutes)}>
            {t.name}<small>{t.minutes > unlocked ? '🔒 ' : ''}{t.minutes} min</small>
          </button>
        ))}
      </div>
      <div className="routine-buttons">
  <button
    className="primary"
    onClick={() => setActive('flexibility')}
  >
    <Illustration name="dumbells" className="small" />
    Start full-body flexibility
  </button>

  <button
    className="primary alt"
    onClick={() => setActive('splits')}
  >
    <Illustration name="belt" className="small" />
    Start splits training
  </button>
</div>
      <Calendar dates={dates} />
    </main>
  )
}

export default function App() {
  return (
    <>
      <Show when="signed-out">
        <main>
          <h1>Flexi</h1>
          <p>Gentle stretching, a little at a time.</p>
          <SignInButton mode="modal"><button className="primary">Sign in</button></SignInButton>
        </main>
      </Show>
      <Show when="signed-in"><Home /></Show>
    </>
  )
}