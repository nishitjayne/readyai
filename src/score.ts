import type { Question } from './questions.ts'

const FILLERS = ['um', 'uh', 'umm', 'uhm', 'er', 'like', 'basically', 'actually', 'literally', 'you know', 'sort of', 'kind of']
const plain = (text: string) => ` ${text.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^\p{L}\p{N}%'+-]+/gu, ' ').trim()} `
const count = (text: string, part: string) => text.split(` ${part} `).length - 1

/**
 * Which points of a question an answer mentions.
 * ponytail: it looks for the beginnings of words, so it cannot tell "use a cache" from "never use a cache", and it misses
 * other words for the same thing. That is why a missed point can be ticked by hand. A language model could judge better.
 */
export const covered = (q: Question, answer: string) => { const text = plain(answer); return q.points.map((p) => p.words.some((w) => text.includes(` ${w}`))) }

/** All five points make three stars, three make two, and two make one. One star opens the next question. */
export const stars = (points: boolean[]) => [0, 0, 1, 2, 2, 3][points.filter(Boolean).length]

/** How it was said. `seconds` is the time spent speaking, 0 when the answer was typed. */
export function manner(answer: string, seconds: number) {
  const text = plain(answer).replace(/ /g, '  ') // a double space lets the same filler count twice in a row
  const words = answer.trim().split(/\s+/).filter(Boolean).length
  return { words, fillers: seconds ? FILLERS.reduce((sum, f) => sum + count(text, f.replace(/ /g, '  ')), 0) : 0, pace: seconds >= 10 ? Math.round((words / seconds) * 60) : 0 }
}

const DAY = 864e5
export const today = (now = new Date()) => new Date(now.getTime() - now.getTimezoneOffset() * 6e4).toISOString().slice(0, 10)
/** Days in a row with practice, up to today. Until midnight yesterday still counts. */
export function streak(days: string[], now = today()) {
  const all = new Set(days)
  const back = (n: number) => new Date(Date.parse(now) - n * DAY).toISOString().slice(0, 10)
  const from = all.has(now) ? 0 : 1
  let n = 0
  while (all.has(back(from + n))) n++
  return n
}
