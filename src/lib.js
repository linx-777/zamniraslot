export const KEY = 'zamnira-slots-v1'
export const MUTE_KEY = 'zamnira-mute-v1'
export const MAX_TEAMS = 500

export const store = {
  get(k) { try { return localStorage.getItem(k) } catch { return null } },
  set(k, v) { try { localStorage.setItem(k, v) } catch { /* storage unavailable */ } },
  del(k) { try { localStorage.removeItem(k) } catch { /* storage unavailable */ } },
}

export const rand = (n) => Math.floor((crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296) * n)

// Fisher-Yates shuffle of 1..n: every number once, none skipped.
export function makeNums(n) {
  const a = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = rand(i + 1);
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const newEvent = (n) => ({ n, nums: makeNums(n), picked: Array(n).fill(false) })
export const saveEvent = (e) => store.set(KEY, JSON.stringify(e))

export function loadEvent() {
  try {
    const d = JSON.parse(store.get(KEY))
    if (!d || d.nums?.length !== d.n || d.picked?.length !== d.n) return null
    const s = [...d.nums].sort((a, b) => a - b)
    return s.every((v, i) => v === i + 1) ? d : null
  } catch { return null }
}

export const pickedNums = (e, hide = -1) =>
  e.nums.filter((_, i) => e.picked[i] && i !== hide).sort((a, b) => a - b)

export const availableCards = (e) => e.picked.flatMap((p, i) => (p ? [] : [i]))

export function validateCount(v) {
  v = v.trim()
  if (!v) return 'Enter the number of teams to continue.'
  if (v.startsWith('-')) return 'Negative numbers are not allowed. Enter a number like 20.'
  if (/^\d*[.,]\d*$/.test(v)) return 'Use a whole number without decimals, like 20.'
  if (!/^\d+$/.test(v)) return 'Use digits only, like 20.'
  const n = parseInt(v, 10)
  if (n < 1) return 'Enter a number greater than 0.'
  if (n > MAX_TEAMS) return `The limit is ${MAX_TEAMS} teams. Enter a smaller number.`
  return ''
}

let ctx
export function chime() {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)()
    ;[660, 880, 1100].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * 0.09
      o.frequency.value = f
      g.gain.setValueAtTime(0.12, t)
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.25)
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.26)
    })
  } catch { /* audio not available */ }
}
