import { useEffect, useState } from 'react'
import { routines, RoutineName } from './routines'
import Pose from './Pose'

type Props = { routine: RoutineName; minutes: number; onQuit: () => void; onFinish: () => Promise<void> }

export default function Player({ routine, minutes, onQuit, onFinish }: Props) {
  const moves = routines[routine]
  const [index, setIndex] = useState(0)
  const [left, setLeft] = useState(60)
  const [paused, setPaused] = useState(true)
  const [status, setStatus] = useState<'idle' | 'saving' | 'error'>('idle')
  const done = index >= minutes

  useEffect(() => {
    if (paused || done) return
    const end = Date.now() + left * 1000
    const t = setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      setLeft(s)
      if (s === 0) { setIndex(i => i + 1); setLeft(60) }
    }, 250)
    return () => clearInterval(t)
  }, [paused, index, done])

  if (done) return (
    <main>
      <h1>You did it 🌸</h1>
      {status === 'error' && <p>That didn’t save. Check your connection and try again.</p>}
      <button className="primary" disabled={status === 'saving'} onClick={async () => {
        setStatus('saving')
        try { await onFinish() } catch { setStatus('error') }
      }}>Save this set</button>
    </main>
  )

  const move = moves[index % moves.length]
  return (
    <main>
      <p>Move {index + 1} of {minutes}</p>
      <h1>{move.name}</h1>
      <Pose name={move.name} />
      <p>{move.cue}</p>
      <div className="timer">{left === 60 ? '1:00' : `0:${String(left).padStart(2, '0')}`}</div>
      <button className="primary" onClick={() => setPaused(!paused)}>{paused ? 'Start' : 'Pause'}</button>
      <button onClick={() => { setIndex(index + 1); setLeft(60) }}>Skip</button>
      <button onClick={onQuit}>Quit</button>
      <p className="note">Ease in and keep breathing. No bouncing. Stop if anything hurts.</p>
    </main>
  )
}
