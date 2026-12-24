
import { useEffect, useRef, useState } from 'react'
import { getMoves, RoutineName } from './routines'
import Pose from './Pose'
import Illustration from './Illustration'

type Props = {
  routine: RoutineName
  minutes: number
  total: number
  onQuit: () => void
  onFinish: () => Promise<void>
}

export default function Player({ routine, minutes, total, onQuit, onFinish }: Props) {
  const moves = getMoves(routine, minutes, total)
  const [index, setIndex] = useState(0)
  const [left, setLeft] = useState(60)
  const [paused, setPaused] = useState(true)
  const [status, setStatus] = useState<'idle' | 'saving' | 'error'>('idle')
  const done = index >= minutes
  const audio = useRef<AudioContext | null>(null)

  function chime() {
    const ctx = audio.current
    if (!ctx) return

    ;[659, 880].forEach((freq, i) => {
      const start = ctx.currentTime + i * 0.25
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.25, start + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.2)

      osc.connect(gain).connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 1.2)
    })
  }

  useEffect(() => {
    if (paused || done) return

    const end = Date.now() + left * 1000

    const t = setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      setLeft(s)

      if (s === 0) {
        clearInterval(t)
        chime()
        setIndex(i => i + 1)
        setLeft(60)
      }
    }, 250)

    return () => clearInterval(t)
  }, [paused, index, done])

  if (done) {
    return (
      <main className="workout-complete">
        <div className="completion-icon">🌸</div>
        <h1>You did it!</h1>
        <p>You completed your {minutes}-minute session.</p>

        {status === 'error' && (
          <p>That didn’t save. Check your connection and try again.</p>
        )}

        if (done) {
  return (
    <main className="workout-complete">
      <div className="completion-flower">
        <Illustration
          name="lotusheart"
          className="illustration-large"
          alt="Lotus flower"
        />
      </div>

      <span className="section-label">A MOMENT FOR YOU</span>
      <h1>You did it!</h1>
      <p className="completion-message">
        Another little step toward feeling stronger and more flexible.
      </p>

      <div className="completion-summary">
        <span className="completion-number">{minutes}</span>
        <span className="completion-unit">MINUTES COMPLETED</span>
      </div>

      {status === 'error' && (
        <p>That didn’t save. Check your connection and try again.</p>
      )}

      <button
        className="primary completion-save"
        disabled={status === 'saving'}
        onClick={async () => {
          setStatus('saving')
          try {
            await onFinish()
          } catch {
            setStatus('error')
          }
        }}
      >
        {status === 'saving' ? 'Saving...' : 'Save my progress'}
      </button>
    </main>
  )
}

  const move = moves[index]
  const progress = left / 60
  const circumference = 2 * Math.PI * 54
  const offset = circumference * (1 - progress)

  return (
    <main className="workout-player">
      <div className="move-progress">
        <span>MOVE {index + 1} OF {minutes}</span>
        <div className="move-progress-track">
          <div
            className="move-progress-fill"
            style={{ width: `${((index + 1) / minutes) * 100}%` }}
          />
        </div>
      </div>

      <h1>{move.name}</h1>

      <div className="pose-frame">
        <Pose name={move.name} />
      </div>

      <p className="pose-cue">{move.cue}</p>

      <div className="timer-ring">
        <svg viewBox="0 0 120 120" className="timer-svg">
          <circle
            className="timer-track"
            cx="60"
            cy="60"
            r="54"
          />
          <circle
            className="timer-progress"
            cx="60"
            cy="60"
            r="54"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>

        <div className="timer-center">
          <span className="timer-number">
            {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
          </span>
          <span className="timer-caption">
            {paused ? 'READY' : 'REMAINING'}
          </span>
        </div>
      </div>

      <div className="player-controls">
        <button
          className="primary player-start"
          onClick={() => {
            audio.current ??= new AudioContext()
            void audio.current.resume()
            setPaused(!paused)
          }}
        >
          {paused ? 'Start' : 'Pause'}
        </button>

        <div className="secondary-controls">
          <button
            onClick={() => {
              setIndex(index + 1)
              setLeft(60)
            }}
          >
            Skip
          </button>

          <button onClick={onQuit}>Quit</button>
        </div>
      </div>

      <p className="note">
        Ease in and keep breathing. No bouncing. Stop if anything hurts.
      </p>
    </main>
  )
}
