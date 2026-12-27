import { Linking, Text, View } from 'react-native'
import type { Past } from '../App.tsx'
import { ink, Key, Mike, Stars, useWide, Words } from './look.tsx'
import { questions, topics } from './questions.ts'
import { streak } from './score.ts'

const SWAY = [0, 44, 60, 28]

export function Path({ past, go }: { past: Past; go: (to: string) => void }) {
  const wide = useWide()
  const got = questions.reduce((sum, q) => sum + (past.stars[q.id] ?? 0), 0)
  const days = streak(past.days)
  const nextOne = questions.find((q) => !past.stars[q.id]) ?? questions.reduce((low, q) => (past.stars[q.id] < past.stars[low.id] ? q : low))
  const open = questions.indexOf(questions.find((q) => !past.stars[q.id]) ?? questions.at(-1)!)
  const side = wide ? 64 : 20
  return (
    <View style={{ width: '100%', maxWidth: 1180, marginHorizontal: 'auto', paddingHorizontal: side, flexDirection: wide ? 'row' : 'column', gap: wide ? 72 : 24 }}>
      <View role="banner" style={[{ paddingTop: wide ? 56 : 20 }, wide && ({ flex: 6, position: 'sticky', top: 0, alignSelf: 'flex-start' } as object)]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Words head={1} style={{ fontFamily: 'heavy', fontSize: 26, letterSpacing: -0.5 }}>Ready!</Words>
          <Words heavy>{got} of {questions.length * 3} <Text style={{ color: ink.star }}>{'\u2605'}</Text></Words>
        </View>
        <View style={{ flexDirection: wide ? 'column' : 'row', alignItems: wide ? 'flex-start' : 'center', gap: wide ? 32 : 20, marginTop: wide ? 72 : 20 }}>
          <Mike size={wide ? 168 : 92} mood={days > 1 ? 'happy' : 'calm'} />
          <View style={[{ gap: 12 }, !wide && { flex: 1 }]}>
            <Words head={2} size={wide ? 'title' : 'head'}>{got ? days > 1 ? `${days} days in a row.` : 'Back for more?' : 'Say it here first.'}</Words>
            {wide && <Words color={ink.soft} style={{ maxWidth: 400, fontSize: 19, lineHeight: 28 }}>Mike asks a real interview question. You answer out loud, and see which points you covered and which one you forgot.</Words>}
          </View>
        </View>
        {!wide && <Words color={ink.soft} style={{ marginTop: 16 }}>Mike asks a real interview question. You answer out loud, and see what you covered and what you forgot.</Words>}
        <Key style={{ marginTop: 24, alignSelf: wide ? 'flex-start' : 'stretch' }} onPress={() => go(`answer/${nextOne.id}`)}>{got ? 'Next question' : 'First question'}</Key>
      </View>

      <View role="main" style={{ flex: wide ? 5 : undefined, paddingTop: wide ? 48 : 8, paddingBottom: 48, gap: 40 }}>
        {topics.map((t) => (
          <View key={t.name}>
            <View style={{ backgroundColor: ink.night, borderRadius: 24, paddingVertical: 16, paddingHorizontal: 24, marginBottom: 24 }}>
              <Words head={2} size="name" heavy color="#fff">{t.name}</Words>
              <Words size="small" color="#c5cdea">{t.line}</Words>
            </View>
            <View role="list" style={{ gap: 20 }}>
              {t.questions.map((q, i) => {
                const n = questions.indexOf(q)
                const [mine, locked] = [past.stars[q.id] ?? 0, n > open]
                return (
                  <View role="listitem" key={q.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 20, paddingLeft: SWAY[i] * (wide ? 1 : 0.7) }}>
                    <Key round={38} off={locked} tone={locked ? 'grey' : mine ? 'white' : 'orange'} label={`Question ${n + 1}: ${q.ask}${locked ? ' Opens after the one before.' : ''}`} onPress={() => go(`answer/${q.id}`)}>
                      <Words style={{ fontFamily: 'heavy', fontSize: 28, lineHeight: 32 }} color={locked ? ink.soft : ink.text}>{n + 1}</Words>
                    </Key>
                    <View style={{ flex: 1, gap: 2 }}>
                      <Words heavy color={locked ? ink.soft : ink.text}>{q.ask}</Words>
                      {mine ? <Stars n={mine} /> : null}
                    </View>
                  </View>
                )
              })}
            </View>
          </View>
        ))}
        <View role="contentinfo" style={{ borderTopWidth: 2, borderColor: ink.line, paddingTop: 32, gap: 12 }}>
          <Words head={2} size="name" heavy>The night before</Words>
          <Words>Say your three weakest answers out loud, once each. Pick two questions to ask them. Then close this and sleep: a tired good answer sounds like a bad one.</Words>
          <Words size="small" color={ink.soft}>Your answers and stars stay on this device. When you speak, your browser writes it down with its own speech service, and in Chrome that is Google's. Mike looks for the points of a good answer by their words, so if he missed one, tick it yourself.</Words>
          <Text role="link" onPress={() => Linking.openURL('https://github.com/nishitjayne/readyai')} style={{ fontFamily: 'bold', fontSize: 15, color: ink.text, textDecorationLine: 'underline', paddingVertical: 12, alignSelf: 'flex-start' }}>Add a question on GitHub</Text>
        </View>
      </View>
    </View>
  )
}
