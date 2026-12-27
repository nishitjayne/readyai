import { useEffect, useRef, useState } from 'react'
import { TextInput, useWindowDimensions, View } from 'react-native'
import { useEar } from './ear.ts'
import { ink, Key, Mike, useWide, Words } from './look.tsx'
import type { Question } from './questions.ts'
import { Stage } from './stage.tsx'

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export function Practice({ q, back, done }: { q: Question; back: () => void; done: (text: string, seconds: number) => void }) {
  const wide = useWide()
  const { width } = useWindowDimensions()
  const [text, setText] = useState('')
  const [seconds, setSeconds] = useState(0)
  const [focus, setFocus] = useState(false)
  const box = useRef<TextInput>(null)
  const ear = useEar((more) => setText((t) => (t ? `${t} ${more}` : more)))
  useEffect(() => { if (!ear.on) return; const t = setInterval(() => setSeconds((s) => s + 1), 1000); return () => clearInterval(t) }, [ear.on])
  const over = seconds > q.minutes * 60
  const all = [text, ear.now].filter(Boolean).join(' ')
  return (
    <View style={{ flex: 1, overflow: 'hidden' }}>
      <Stage width={width} side={wide ? Math.max(48, (width - 860) / 2) : 0} swag={wide ? 88 : 48} floor={wide ? 260 : 200} />
      <View role="main" style={{ flex: 1, width: '100%', maxWidth: 860, marginHorizontal: 'auto', paddingHorizontal: wide ? 48 : 16, paddingTop: wide ? 104 : 56, paddingBottom: 24, gap: wide ? 24 : 16 }}>
        <View style={{ zIndex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Key tone="white" onPress={back}>Back</Key>
          <View aria-hidden style={{ borderRadius: 8, borderWidth: 2, borderColor: ear.on ? '#ff9a8f' : ink.shade, backgroundColor: ear.on ? '#d1241c' : ink.page, paddingHorizontal: 16, paddingVertical: 6, boxShadow: ear.on ? '0 0 24px 2px rgba(255, 70, 50, 0.55)' : undefined }}><Words heavy color={ear.on ? '#fff' : ink.dim}>On air</Words></View>
          <Words heavy style={{ fontVariant: ['tabular-nums'] }} color={over ? '#ffa79c' : ink.light}>{clock(seconds)} of {clock(q.minutes * 60)}</Words>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: wide ? 32 : 16 }}>
          <Mike size={wide ? 150 : 88} beam={wide ? 330 : 236} mood={ear.on ? 'listens' : 'calm'} />
          <View style={{ flex: 1, backgroundColor: ink.card, borderRadius: 16, borderBottomLeftRadius: 4, padding: wide ? 24 : 16 }}><Words head={1} size="name" heavy style={wide ? { fontSize: 28, lineHeight: 36 } : undefined}>{q.ask}</Words></View>
        </View>
        <TextInput
          ref={box} multiline aria-label="Your answer" value={ear.on ? all : text} onChangeText={setText} editable={!ear.on} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          placeholder={ear.on ? 'I am listening. Take your time.' : ear.can ? 'Press Speak and answer as you would in the room. Or type here.' : 'Type your answer, or use the microphone on your keyboard.'} placeholderTextColor={ink.soft}
          style={[{ flex: 1, minHeight: 200, backgroundColor: ink.card, borderRadius: 16, borderWidth: 3, borderColor: ear.on || focus ? ink.orange : ink.line, padding: 20, fontFamily: 'medium', fontSize: 18, lineHeight: 27, color: ink.text, textAlignVertical: 'top' }, { outlineStyle: 'none' } as object]}
        />
        {!!ear.trouble && <View role="alert" style={{ backgroundColor: ink.card, borderRadius: 16, padding: 16 }}><Words heavy color={ink.red}>{ear.trouble}</Words></View>}
        <View style={{ flexDirection: 'row', gap: 12 }}>
          {ear.can && <Key style={{ flex: 1 }} tone={all && !ear.on ? 'white' : 'orange'} onPress={ear.on ? ear.stop : ear.start}>{ear.on ? 'Stop' : all ? 'Say more' : 'Speak'}</Key>}
          <Key style={{ flex: 1 }} tone={ear.on ? 'white' : 'orange'} off={!all.trim()} onPress={() => { ear.stop(); done(all.trim(), seconds) }}>Check it</Key>
        </View>
      </View>
    </View>
  )
}
