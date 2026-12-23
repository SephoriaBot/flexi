const key = (d: Date) => d.toDateString()

export default function Calendar({ dates }: { dates: string[] }) {
  const done = new Set(dates.map(d => key(new Date(d))))
  const today = new Date()

  // Count backwards. A streak stays alive until a whole day is missed.
  const day = new Date(today)
  if (!done.has(key(day))) day.setDate(day.getDate() - 1)
  let streak = 0
  while (done.has(key(day))) {
    streak++
    day.setDate(day.getDate() - 1)
  }

  const year = today.getFullYear()
  const month = today.getMonth()
  const blanks = new Date(year, month, 1).getDay()
  const length = new Date(year, month + 1, 0).getDate()

  return (
    <section className="calendar">
      <p><strong>🔥 {streak} day streak</strong></p>
      <p>{today.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</p>
      <div className="days">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <small key={i}>{d}</small>)}
        {Array.from({ length: blanks }, (_, i) => <span key={`b${i}`} />)}
        {Array.from({ length }, (_, i) => {
          const date = new Date(year, month, i + 1)
          const did = done.has(key(date))
          const classes = [did && 'did', key(date) === key(today) && 'today'].filter(Boolean).join(' ')
          return <span key={i} className={classes} aria-label={did ? `${i + 1}, stretched` : undefined}>{i + 1}</span>
        })}
      </div>
    </section>
  )
}
