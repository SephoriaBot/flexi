import { useEffect, useState } from 'react'
import { Show, SignInButton, UserButton, useAuth } from '@clerk/react'
import Player from './Player'
import Calendar from './Calendar'
import { RoutineName } from './routines'

const tiers = [
  { name: 'Beginner', minutes: 10, unlock: 0 },
  { name: 'Intermediate', minutes: 20, unlock: 12 },
  { name: 'Advanced', minutes: 30, unlock: 24 },
]

function Home() {
  const { getToken } = useAuth()
  const [total, setTotal] = useState<number | null>(null)
  const [dates, setDates] = useState<string[]>([])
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
  }
  useEffect(() => { api().catch(() => setError(true)) }, [])

  if (active) return <Player routine={active} minutes={minutes} onQuit={() => setActive(null)}
    onFinish={async () => {
      await api({ method: 'POST', body: JSON.stringify({ routine: active, minutes }) })
      setActive(null)
    }} />

  if (error) return <main><p>Your progress didn’t load. Refresh to try again.</p></main>
  if (total === null) return <main><p>Loading your progress…</p></main>
  const next = tiers.find(t => total < t.unlock)

  return (
    <main>
      <header><h1>Flexi</h1><UserButton /></header>
      <div className="flower" aria-hidden>{total >= 24 ? '🌸' : total >= 12 ? '🌷' : '🌱'}</div>
      <p>{total} {total === 1 ? 'set' : 'sets'} done.{next && ` ${next.unlock - total} more to unlock ${next.name}.`}</p>
      <div className="tiers">
        {tiers.map(t => (
          <button key={t.name} disabled={total < t.unlock} aria-pressed={minutes === t.minutes}
            onClick={() => setMinutes(t.minutes)}>
            {t.name}<small>{total < t.unlock ? '🔒 ' : ''}{t.minutes} min</small>
          </button>
        ))}
      </div>
      <button className="primary" onClick={() => setActive('flexibility')}>Start full-body flexibility</button>
      <button className="primary alt" onClick={() => setActive('splits')}>Start splits training</button>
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
