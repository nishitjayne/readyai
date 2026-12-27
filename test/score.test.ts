import test from 'node:test'
import assert from 'node:assert/strict'
import { questions } from '../src/questions.ts'
import { covered, manner, stars, streak } from '../src/score.ts'

test('every good answer earns full marks, and an empty one earns none', () => {
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length)
  for (const q of questions) {
    assert.equal(q.points.length, 5, q.id)
    assert.deepEqual(q.points.filter((_, i) => !covered(q, q.good)[i]).map((p) => p.name), [], `${q.id}: the good answer misses this`)
    for (const nothing of ['', '   ', 'I do not know this one, sorry.']) assert.equal(stars(covered(q, nothing)), 0, q.id)
  }
})

test('no good answer passes for another question', () => {
  for (const q of questions) for (const other of questions) if (q !== other) assert.ok(stars(covered(q, other.good)) < 3, `the answer to ${other.id} earns three stars at ${q.id}`)
})

test('it looks for words, not for letters inside them', () => {
  const q = questions.find((q) => q.id === 'notify')!
  assert.deepEqual(covered(q, 'I adopt a topic.'), [false, false, false, false, false], 'opt is not in adopt or topic')
  assert.equal(covered(q, 'QUEUES!')[1], true)
})

test('fillers and pace', () => {
  assert.deepEqual(manner('Um, um, so basically it is, you know, fast.', 30), { words: 9, fillers: 4, pace: 18 })
  assert.deepEqual(manner('I like tea', 0), { words: 3, fillers: 0, pace: 0 }, 'a typed answer has no pace')
})

test('days in a row', () => {
  assert.equal(streak([], '2027-03-02'), 0)
  assert.equal(streak(['2027-02-28', '2027-03-01', '2027-03-02'], '2027-03-02'), 3)
  assert.equal(streak(['2027-02-28', '2027-03-01'], '2027-03-02'), 2, 'today is not over yet')
  assert.equal(streak(['2027-02-27', '2027-02-28'], '2027-03-02'), 0)
})

test('no long dashes and no emoji in the words', () => assert.doesNotMatch(JSON.stringify(questions), /[\u2013\u2014]|\p{Extended_Pictographic}/u))
