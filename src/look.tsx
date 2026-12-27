import { useEffect, useRef, type ReactNode } from 'react'
import { AccessibilityInfo, Animated, Easing, Platform, Pressable, Text, useWindowDimensions, View, type TextStyle, type ViewStyle } from 'react-native'

/** One accent: orange. Everything is round, and what you can press has a thick lower edge. */
export const ink = { page: '#eef2fa', card: '#ffffff', text: '#1b2141', soft: '#535b7c', line: '#cdd5e6', orange: '#ff7a1a', under: '#c4520a', night: '#1b2141', star: '#ffb400', good: '#0f7a4f' }
const web = Platform.OS === 'web'

export const useWide = () => useWindowDimensions().width >= 900

const sizes = { title: 44, head: 30, name: 20, text: 17, small: 15 }
export function Words({ size = 'text', color = ink.text, heavy, center, head, style, children }: { size?: keyof typeof sizes; color?: string; heavy?: boolean; center?: boolean; head?: 1 | 2 | 3; style?: TextStyle; children: ReactNode }) {
  const px = sizes[size]
  const big = px >= 30
  return <Text {...(head && { role: 'heading', 'aria-level': head })} style={[{ fontFamily: big ? 'heavy' : heavy ? 'bold' : 'medium', fontSize: px, lineHeight: Math.round(px * (big ? 1.08 : 1.42)), letterSpacing: big ? -0.6 : 0, color, textAlign: center ? 'center' : undefined }, web && ({ textWrap: big ? 'balance' : 'pretty', overflowWrap: 'anywhere' } as object), style]}>{children}</Text>
}

/** A button like a key of a big toy: it goes down when you press it. */
export function Key({ onPress, label, children, tone = 'orange', round, off, style }: { onPress: () => void; label?: string; children: ReactNode; tone?: 'orange' | 'white' | 'night' | 'grey'; round?: number; off?: boolean; style?: ViewStyle }) {
  const [top, edge, over] = { orange: [ink.orange, ink.under, '#ff8f3d'], white: [ink.card, ink.line, '#f6f8fd'], night: [ink.night, '#000824', '#2c3563'], grey: ['#dde3ef', '#c3cbdd', '#dde3ef'] }[tone]
  return (
    <Pressable role="button" aria-label={label} aria-disabled={off} disabled={off} onPress={onPress} style={[{ borderRadius: round ?? 18 }, style]}>
      {({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => (
        <View style={{ backgroundColor: edge, borderRadius: round ?? 18, paddingBottom: 6 }}>
          <View style={[{ backgroundColor: hovered ? over : top, borderRadius: round ?? 18, minHeight: 52, paddingHorizontal: round ? 0 : 24, alignItems: 'center', justifyContent: 'center', transform: [{ translateY: pressed ? 4 : hovered ? -2 : 0 }] }, tone === 'white' && { borderWidth: 2, borderColor: ink.line }, !!round && { width: round * 2, height: round * 2 }]}>
            {typeof children === 'string' ? <Words heavy center style={{ fontSize: 18 }} color={tone === 'night' ? '#fff' : ink.text}>{children}</Words> : children}
          </View>
        </View>
      )}
    </Pressable>
  )
}

export function Stars({ n, size = 18, empty = '#c3cbdd' }: { n: number; size?: number; empty?: string }) {
  return <View role="img" aria-label={`${n} of 3 stars`} style={{ flexDirection: 'row', gap: size / 8 }}>{[1, 2, 3].map((i) => <Text key={i} style={{ fontSize: size, lineHeight: size * 1.2, color: i <= n ? ink.star : empty }}>{'\u2605'}</Text>)}</View>
}

/** Mike, who asks the questions. He blinks, leans in while he listens, and is easy to please. */
export function Mike({ mood = 'calm', size = 120 }: { mood?: 'calm' | 'listens' | 'happy'; size?: number }) {
  const eyes = useRef(new Animated.Value(1)).current
  const move = useRef(new Animated.Value(0)).current
  useEffect(() => {
    let still = false
    const to = (v: Animated.Value, toValue: number, duration: number) => Animated.timing(v, { toValue, duration, easing: Easing.inOut(Easing.quad), useNativeDriver: !web })
    const loops = [
      Animated.loop(Animated.sequence([Animated.delay(2600), to(eyes, 0.1, 90), to(eyes, 1, 120)])),
      Animated.loop(Animated.sequence([to(move, 1, mood === 'calm' ? 1800 : 420), to(move, 0, mood === 'calm' ? 1800 : 420)])),
    ]
    AccessibilityInfo.isReduceMotionEnabled().then((less) => { if (!less && !still) loops.forEach((l) => l.start()) })
    return () => { still = true; loops.forEach((l) => l.stop()); eyes.setValue(1); move.setValue(0) }
  }, [mood])
  const u = size / 100
  const lean = move.interpolate({ inputRange: [0, 1], outputRange: mood === 'listens' ? ['-5deg', '5deg'] : ['0deg', '0deg'] })
  const hop = move.interpolate({ inputRange: [0, 1], outputRange: [0, mood === 'happy' ? -9 * u : -2.5 * u] })
  const eye = { width: 15 * u, height: 19 * u, borderRadius: 8 * u, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' } as const
  return (
    <View aria-hidden style={{ width: 84 * u, height: 118 * u, alignItems: 'center' }}>
      <View style={{ position: 'absolute', bottom: 0, width: 46 * u, height: 8 * u, borderRadius: 4 * u, backgroundColor: ink.night }} />
      <View style={{ position: 'absolute', bottom: 6 * u, width: 7 * u, height: 26 * u, backgroundColor: ink.night }} />
      <View style={{ position: 'absolute', top: 44 * u, width: 80 * u, height: 50 * u, borderWidth: 7 * u, borderTopWidth: 0, borderColor: ink.night, borderBottomLeftRadius: 40 * u, borderBottomRightRadius: 40 * u }} />
      <Animated.View style={{ width: 58 * u, height: 82 * u, borderRadius: 29 * u, backgroundColor: ink.orange, borderBottomWidth: 7 * u, borderColor: ink.under, alignItems: 'center', transform: [{ translateY: hop }, { rotate: lean }] }}>
        {[8, 15].map((y) => <View key={y} style={{ position: 'absolute', top: y * u, width: (y === 8 ? 24 : 36) * u, height: 3 * u, borderRadius: 2 * u, backgroundColor: ink.under }} />)}
        <View style={{ flexDirection: 'row', gap: 6 * u, marginTop: 27 * u }}>
          {[0, 1].map((i) => <Animated.View key={i} style={[eye, { transform: [{ scaleY: eyes }] }]}><View style={{ width: 8 * u, height: 9 * u, borderRadius: 4 * u, backgroundColor: ink.night }} /></Animated.View>)}
        </View>
        {mood === 'listens' ? <View style={{ marginTop: 5 * u, width: 9 * u, height: 9 * u, borderRadius: 5 * u, backgroundColor: ink.night }} />
          : <View style={{ marginTop: 3 * u, width: (mood === 'happy' ? 24 : 17) * u, height: (mood === 'happy' ? 12 : 8) * u, borderBottomLeftRadius: 12 * u, borderBottomRightRadius: 12 * u, ...(mood === 'happy' ? { backgroundColor: ink.night } : { borderBottomWidth: 3 * u, borderColor: ink.night }) }} />}
      </Animated.View>
    </View>
  )
}
