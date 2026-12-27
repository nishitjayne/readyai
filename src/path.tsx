import { Image, Linking, Pressable, Text, useWindowDimensions, View } from 'react-native'
import type { Past } from '../App.tsx'
import { ink, Key, Mike, Stars, useWide, Words } from './look.tsx'
import { questions, topics, type Question } from './questions.ts'
import { streak } from './score.ts'
import { Sign, Stage } from './stage.tsx'

export function Path({ past, go }: { past: Past; go: (to: string) => void }) {
  const wide = useWide()
  const { width, height } = useWindowDimensions()
  const got = questions.reduce((sum, q) => sum + (past.stars[q.id] ?? 0), 0)
  const days = streak(past.days)
  const nextOne = questions.find((q) => !past.stars[q.id]) ?? questions.reduce((low, q) => (past.stars[q.id] < past.stars[low.id] ? q : low))
  const open = questions.indexOf(questions.find((q) => !past.stars[q.id]) ?? questions.at(-1)!)
  const stage = wide ? width * 0.54 : width
  const tall = wide ? Math.max(height, 720) : 0
  return (
    <View style={{ flexDirection: wide ? 'row' : 'column' }}>
      <View role="banner" style={[{ paddingBottom: 24, alignItems: 'center', overflow: 'hidden' }, wide && ({ width: stage, height: tall, position: height < 720 ? 'relative' : 'sticky', top: 0 } as object)]}>
        <Stage width={stage} side={stage * (wide ? 0.16 : 0.1)} swag={Math.min(110, stage * 0.15)} floor={wide ? tall * 0.3 : 170} opens />
        <View style={{ zIndex: 1, alignItems: 'center', width: '66%', gap: wide ? 12 : 8, paddingTop: wide ? 24 : 12 }}>
          <Sign got={got} gap={wide ? 18 : 14} />
          <Words head={2} center size={wide ? 'title' : 'head'} color={ink.light} style={{ marginTop: 12 }}>{got ? days > 1 ? `${days} days in a row.` : 'Back for more?' : 'Say it here first.'}</Words>
          <Words center color={ink.light} style={{ maxWidth: 380 }}>Mike asks a real interview question. You answer out loud and see which points you forgot.</Words>
        </View>
        <View style={{ marginTop: wide ? 'auto' : 16 }}><Mike size={wide ? Math.min(320, tall * 0.27) : 116} beam={wide ? tall * 0.96 : 460} mood={days > 1 ? 'happy' : 'calm'} /></View>
        <Key style={{ marginTop: 20, minWidth: wide ? 260 : '80%' }} onPress={() => go(`answer/${nextOne.id}`)}>{got ? 'Next question' : 'First question'}</Key>
      </View>

      <View role="main" style={{ flex: wide ? 1 : undefined, width: '100%', maxWidth: 720, marginHorizontal: 'auto', paddingHorizontal: wide ? 48 : 16, paddingTop: 32, paddingBottom: 48, gap: 40 }}>
        {topics.map((t) => (
          <View key={t.name}>
            <Words head={2} size="head" color={ink.light}>{t.name}</Words>
            <Words color={ink.dim}>{t.line}</Words>
            <View role="list" style={{ gap: 12, marginTop: 16 }}>
              {t.questions.map((q) => {
                const n = questions.indexOf(q)
                return <View role="listitem" key={q.id}><Ticket q={q} n={n + 1} stars={past.stars[q.id] ?? 0} next={q === nextOne} off={n > open} onPress={() => go(`answer/${q.id}`)} /></View>
              })}
            </View>
          </View>
        ))}
        <View role="contentinfo" style={{ borderRadius: 16, overflow: 'hidden', paddingHorizontal: wide ? 32 : 16, paddingBottom: wide ? 32 : 16 }}>
          {[0, 1].map((i) => <Image key={i} source={require('../assets/curtain.webp')} aria-hidden resizeMode="stretch" style={{ position: 'absolute', top: 0, left: i ? '50%' : 0, width: '50%', height: '100%' }} />)}
          <View style={{ alignSelf: 'center', marginTop: 24, marginBottom: -8 }}><Mike size={104} mood="sleeps" /></View>
          <View style={{ backgroundColor: ink.card, borderRadius: 16, padding: wide ? 24 : 16, gap: 12 }}>
            <Words head={2} size="head">The night before</Words>
            <Words>Say your three weakest answers out loud, once each. Pick two questions to ask them. Then close this and sleep: a tired good answer sounds like a bad one.</Words>
            <Words size="small" color={ink.soft}>Your answers and stars stay on this device. When you speak, your browser writes it down with its own speech service, and in Chrome that is Google's. Mike looks for the points of a good answer by their words, so if he missed one, tick it yourself.</Words>
            <Text role="link" onPress={() => Linking.openURL('https://github.com/nishitjayne/readyai')} style={{ fontFamily: 'bold', fontSize: 15, color: ink.text, textDecorationLine: 'underline', paddingVertical: 12, alignSelf: 'flex-start' }}>Add a question on GitHub</Text>
          </View>
        </View>
      </View>
    </View>
  )
}

/** A question is a ticket. The next one has an orange stub; the ones after it are still in the dark. */
function Ticket({ q, n, stars, next, off, onPress }: { q: Question; n: number; stars: number; next: boolean; off: boolean; onPress: () => void }) {
  return (
    <Pressable role="button" aria-label={`Question ${n}: ${q.ask}${off ? ' Opens after the one before.' : ''}`} aria-disabled={off} disabled={off} onPress={onPress} style={{ borderRadius: 12 }}>
      {({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => (
        <View style={{ flexDirection: 'row', minHeight: 84, borderRadius: 12, overflow: 'hidden', backgroundColor: off ? ink.shade : hovered ? '#ffdcbd' : ink.card, transform: [{ scale: pressed ? 0.96 : 1 }, { translateX: hovered ? 6 : 0 }] }}>
          <View style={{ width: 76, alignItems: 'center', justifyContent: 'center', backgroundColor: next ? ink.orange : undefined }}>
            <Words size="head" color={off ? ink.dim : ink.text}>{n}</Words>
          </View>
          <View style={{ width: 0, borderLeftWidth: 2, borderStyle: 'dashed', borderColor: off ? ink.page : '#cfaea2' }} />
          {[{ top: -9 }, { bottom: -9 }].map((y, i) => <View key={i} aria-hidden style={{ position: 'absolute', left: 68, width: 18, height: 18, borderRadius: 9, backgroundColor: ink.page, ...y }} />)}
          <View style={{ flex: 1, justifyContent: 'center', gap: 2, paddingVertical: 12, paddingLeft: 20, paddingRight: 16 }}>
            <Words heavy color={off ? ink.dim : ink.text}>{q.ask}</Words>
            {stars ? <Stars n={stars} size={20} /> : null}
          </View>
        </View>
      )}
    </Pressable>
  )
}
