import AsyncStorage from '@react-native-async-storage/async-storage'
import { Gabarito_500Medium } from '@expo-google-fonts/gabarito/500Medium'
import { Gabarito_700Bold } from '@expo-google-fonts/gabarito/700Bold'
import { Gabarito_800ExtraBold } from '@expo-google-fonts/gabarito/800ExtraBold'
import { useFonts } from 'expo-font'
import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { ScrollView } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { ink } from './src/look.tsx'
import { Path } from './src/path.tsx'
import { Practice } from './src/practice.tsx'
import { questions } from './src/questions.ts'
import { Result } from './src/result.tsx'
import { useWhere } from './src/where.ts'
import { covered, stars, today } from './src/score.ts'

export type Answer = { id: string; text: string; seconds: number; /** the points that were said */ said: boolean[] }
export type Past = { stars: Record<string, number>; days: string[] }

export default function App() {
  const [fonts] = useFonts({ medium: Gabarito_500Medium, bold: Gabarito_700Bold, heavy: Gabarito_800ExtraBold })
  const [past, setPast] = useState<Past>()
  const [answer, setAnswer] = useState<Answer>()
  const [where, go] = useWhere()
  useEffect(() => { AsyncStorage.getItem('ready').then((v) => setPast(v ? JSON.parse(v) : { stars: {}, days: [] }), () => setPast({ stars: {}, days: [] })) }, [])
  if (!fonts || !past) return null

  const [screen, id] = where.split('/')
  const q = questions.find((q) => q.id === id)
  const keep = (a: Answer) => {
    setAnswer(a)
    const next = { stars: { ...past.stars, [a.id]: Math.max(past.stars[a.id] ?? 0, stars(a.said)) }, days: [...new Set([...past.days, today()])] }
    setPast(next)
    AsyncStorage.setItem('ready', JSON.stringify(next)).catch(() => {})
  }
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView style={{ flex: 1, backgroundColor: ink.page }}>
        <ScrollView key={where} contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          {q && screen === 'answer' ? <Practice q={q} back={() => go('')} done={(text, seconds) => { keep({ id: q.id, text, seconds, said: covered(q, text) }); go(`result/${q.id}`, true) }} />
            : q && screen === 'result' && answer?.id === q.id ? <Result q={q} answer={answer} change={keep} go={go} />
              : <Path past={past} go={go} />}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}
