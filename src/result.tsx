import * as Speech from 'expo-speech'
import { useEffect, useState } from 'react'
import { Pressable, Text, useWindowDimensions, View } from 'react-native'
import type { Answer } from '../App.tsx'
import { ink, Key, Mike, Stars, useWide, Words } from './look.tsx'
import { questions, type Question } from './questions.ts'
import { manner, stars } from './score.ts'
import { Confetti, Stage } from './stage.tsx'

const SAY = ['Everyone starts here. Listen to a good one, then try again.', 'A start. Pick one point below and add it.', 'Good. You would get the next question.', 'All five. That is a full answer.']

export function Result({ q, answer, change, go }: { q: Question; answer: Answer; change: (a: Answer) => void; go: (to: string, instead?: boolean) => void }) {
  const wide = useWide()
  const { width } = useWindowDimensions()
  const [reads, setReads] = useState(false)
  useEffect(() => () => { Speech.stop() }, [])
  const n = stars(answer.said)
  const { words, fillers, pace } = manner(answer.text, answer.seconds)
  const next = questions[questions.indexOf(q) + 1]
  const tick = (i: number) => change({ ...answer, said: answer.said.map((v, k) => (k === i ? !v : v)) })
  const read = () => { if (reads) { Speech.stop(); setReads(false) } else { setReads(true); Speech.speak(q.good, { language: 'en-IN', onDone: () => setReads(false), onStopped: () => setReads(false), onError: () => setReads(false) }) } }
  const facts = [
    words < 40 ? `${words} words. Most good answers here need 60 to 120.` : words > 220 ? `${words} words. Long. Which half would you keep?` : `${words} words. A good length.`,
    pace ? pace > 170 ? `${pace} words a minute. Slow down a little.` : pace < 90 ? `${pace} words a minute. Calm, maybe a little too calm.` : `${pace} words a minute. Easy to follow.` : '',
    answer.seconds ? fillers > 3 ? `${fillers} words like um and basically. A pause sounds better.` : 'Hardly an um. Nice.' : '',
  ].filter(Boolean)
  return (
    <View style={{ flex: 1, overflow: 'hidden' }}>
      <Stage width={width} side={wide ? Math.max(24, (width - 1180) / 2) : 0} swag={wide ? 88 : 48} floor={0} />
      {n === 3 && <Confetti />}
      <View role="main" style={{ width: '100%', maxWidth: 1180, marginHorizontal: 'auto', paddingHorizontal: wide ? 56 : 16, paddingTop: wide ? 104 : 56, paddingBottom: 40, gap: 24 }}>
        <View style={{ zIndex: 1, alignSelf: 'flex-start' }}><Key tone="white" onPress={() => go('')}>All questions</Key></View>
        <View style={{ flexDirection: wide ? 'row' : 'column', gap: wide ? 64 : 32 }}>
          <View style={{ flex: wide ? 5 : undefined, gap: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
              <Mike size={wide ? 150 : 104} beam={wide ? 316 : 220} mood={n > 1 ? 'happy' : 'calm'} />
              <View style={{ flex: 1, gap: 4 }}><Stars n={n} size={wide ? 60 : 48} empty="#6d4a62" lights /><Words head={1} size="head" color={ink.light}>{answer.said.filter(Boolean).length} of 5 points</Words></View>
            </View>
            <Words color={ink.light} style={{ fontSize: 20, lineHeight: 28 }}>{SAY[n]}</Words>
            <View style={{ gap: 6 }}>{facts.map((f) => <Words key={f} color={ink.dim}>{f}</Words>)}</View>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <Key style={{ flex: 1 }} tone={n && next ? 'white' : 'orange'} onPress={() => go(`answer/${q.id}`, true)}>Try again</Key>
              {!!n && next && <Key style={{ flex: 1 }} onPress={() => go(`answer/${next.id}`, true)}>Next</Key>}
            </View>
          </View>
          <View style={{ flex: wide ? 7 : undefined, gap: 24 }}>
            <Words head={2} size="name" heavy color={ink.light}>{q.ask}</Words>
            <View style={{ backgroundColor: ink.card, borderRadius: 16, overflow: 'hidden' }}>
              {q.points.map((p, i) => (
                <Pressable key={p.name} role="checkbox" aria-checked={answer.said[i]} aria-label={`${p.name}. ${p.why}`} onPress={() => tick(i)} style={({ hovered }: { pressed: boolean; hovered?: boolean }) => ({ flexDirection: 'row', gap: 16, padding: 18, borderTopWidth: i ? 2 : 0, borderColor: ink.line, backgroundColor: hovered ? '#ffdcbd' : undefined })}>
                  <View style={{ width: 28, height: 28, borderRadius: 14, borderWidth: 2.5, borderColor: answer.said[i] ? ink.good : ink.soft, backgroundColor: answer.said[i] ? ink.good : undefined, alignItems: 'center', justifyContent: 'center' }}>{answer.said[i] && <Text style={{ color: '#fff', fontSize: 16, lineHeight: 20, fontWeight: '700' }}>{'\u2713'}</Text>}</View>
                  <View style={{ flex: 1 }}><Words heavy>{p.name}</Words><Words size="small" color={ink.soft}>{p.why}</Words></View>
                </Pressable>
              ))}
            </View>
            <Words color={ink.light}>You did say it, in other words? Tick it.</Words>
            <View style={{ backgroundColor: ink.shade, borderRadius: 16, padding: wide ? 24 : 16, gap: 12 }}>
              <Words head={2} size="head" color={ink.light}>One good answer</Words>
              <Words color={ink.light} style={{ lineHeight: 26 }}>{q.good}</Words>
              <View style={{ alignSelf: 'flex-start' }}><Key onPress={read}>{reads ? 'Stop' : 'Listen'}</Key></View>
            </View>
          </View>
        </View>
      </View>
    </View>
  )
}
