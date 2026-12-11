import { useEffect, useState } from 'react'

/** Live countdown to an ISO date. Returns days/hours/minutes/seconds + `done`. */
export function useCountdown(targetIso) {
  const target = new Date(targetIso).getTime()
  const calc = () => {
    const diff = Math.max(0, target - Date.now())
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      minutes: Math.floor((diff / 60000) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      done: diff === 0,
    }
  }
  const [time, setTime] = useState(calc)

  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target])

  return time
}
