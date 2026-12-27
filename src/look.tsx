import { useEffect, useRef, type ReactNode } from 'react'
import { AccessibilityInfo, Animated, Easing, Image, Platform, Pressable, Text, useWindowDimensions, View, type TextStyle, type ViewStyle } from 'react-native'

/** A small theatre at night: velvet, warm light, paper tickets. One accent, orange, for what to press next. */
export const ink = { page: '#1f0f20', card: '#fff5ec', text: '#2a1226', soft: '#6d5266', line: '#e6cfc4', orange: '#ff7a1a', under: '#b84a08', light: '#fff5ec', dim: '#d3bdcb', shade: '#3a2139', metal: '#ead7ce', gold: '#ffc24d', red: '#b3261e', good: '#0f7a4f' }
const web = Platform.OS === 'web'

/** starts fast, ends soft */
export const out = Easing.bezier(0.23, 1, 0.32, 1)
export const useWide = () => useWindowDimensions().width >= 900

const sizes = { title: 54, head: 34, name: 22, text: 17, small: 15 }
export function Words({ size = 'text', color = ink.text, heavy, center, head, style, children }: { size?: keyof typeof sizes; color?: string; heavy?: boolean; center?: boolean; head?: 1 | 2 | 3; style?: TextStyle; children: ReactNode }) {
  const px = sizes[size]
  const big = px >= 30
  return <Text {...(head && { role: 'heading', 'aria-level': head })} style={[{ fontFamily: big ? 'show' : heavy ? 'bold' : 'medium', fontSize: px, lineHeight: Math.round(px * (big ? 1.16 : 1.42)), color, textAlign: center ? 'center' : undefined }, web && ({ textWrap: big ? 'balance' : 'pretty', overflowWrap: 'anywhere' } as object), style]}>{children}</Text>
}

/** A button like a key of a big toy: it goes down when you press it. */
export function Key({ onPress, children, tone = 'orange', off, style }: { onPress: () => void; children: string; tone?: 'orange' | 'white'; off?: boolean; style?: ViewStyle }) {
  const [top, edge, over] = off ? [ink.shade, '#160916', ink.shade] : tone === 'white' ? [ink.card, '#b99a98', '#ffe3cb'] : [ink.orange, ink.under, '#ff9a4d']
  return (
    <Pressable role="button" aria-disabled={off} disabled={off} onPress={onPress} style={[{ borderRadius: 16 }, style]}>
      {({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => (
        <View style={{ backgroundColor: edge, borderRadius: 16, paddingBottom: 6 }}>
          <View style={{ backgroundColor: hovered ? over : top, borderRadius: 16, minHeight: 52, paddingHorizontal: 24, alignItems: 'center', justifyContent: 'center', transform: [{ translateY: pressed ? 4 : hovered ? -2 : 0 }] }}>
            <Words heavy center style={{ fontSize: 18 }} color={off ? ink.dim : ink.text}>{children}</Words>
          </View>
        </View>
      )}
    </Pressable>
  )
}

/** `lights` switches them on one after the other. */
export function Stars({ n, size = 18, empty = '#cdb4b0', lights }: { n: number; size?: number; empty?: string; lights?: boolean }) {
  const on = useRef([0, 1, 2].map(() => new Animated.Value(lights ? 0 : 1))).current
  useEffect(() => { if (lights) Animated.stagger(160, on.map((v) => Animated.timing(v, { toValue: 1, duration: 320, delay: 200, easing: out, useNativeDriver: !web }))).start() }, [])
  return (
    <View role="img" aria-label={`${n} of 3 stars`} style={{ flexDirection: 'row', gap: size / 8 }}>
      {on.map((v, i) => <Animated.Text key={i} style={{ fontSize: size, lineHeight: size * 1.2, color: i < n ? size > 30 ? ink.gold : '#c26a00' : empty, opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.25, 1] }), transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }] }}>{'\u2605'}</Animated.Text>)}
    </View>
  )
}

/** Mike, who asks the questions. He blinks, leans in while he listens, and is easy to please. `beam` is how high his spotlight hangs. */
export function Mike({ mood = 'calm', size = 120, beam }: { mood?: 'calm' | 'listens' | 'happy' | 'sleeps'; size?: number; beam?: number }) {
  const eyes = useRef(new Animated.Value(mood === 'sleeps' ? 0.12 : 1)).current
  const move = useRef(new Animated.Value(0)).current
  useEffect(() => {
    let still = false
    const to = (v: Animated.Value, toValue: number, duration: number) => Animated.timing(v, { toValue, duration, easing: Easing.inOut(Easing.quad), useNativeDriver: !web })
    const loops = [
      Animated.loop(Animated.sequence([Animated.delay(2600), to(eyes, 0.1, 90), to(eyes, 1, 120)])),
      Animated.loop(Animated.sequence([to(move, 1, mood === 'calm' ? 1800 : 420), to(move, 0, mood === 'calm' ? 1800 : 420)])),
    ]
    AccessibilityInfo.isReduceMotionEnabled().then((less) => { if (!less && !still && mood !== 'sleeps') loops.forEach((l) => l.start()) })
    return () => { still = true; loops.forEach((l) => l.stop()); eyes.setValue(1); move.setValue(0) }
  }, [mood])
  const u = size / 100
  const lean = move.interpolate({ inputRange: [0, 1], outputRange: mood === 'listens' ? ['-5deg', '5deg'] : ['0deg', '0deg'] })
  const hop = move.interpolate({ inputRange: [0, 1], outputRange: [0, mood === 'happy' ? -9 * u : -2.5 * u] })
  const eye = { width: 15 * u, height: 19 * u, borderRadius: 8 * u, backgroundColor: mood === 'sleeps' ? ink.text : '#fff', alignItems: 'center', justifyContent: 'center' } as const
  return (
    <View aria-hidden style={{ width: 84 * u, height: 118 * u, alignItems: 'center' }}>
      {!!beam && <Image source={require('../assets/light.webp')} resizeMode="stretch" style={{ position: 'absolute', bottom: beam * -0.115, height: beam, width: beam * 0.78, opacity: 0.62 }} />}
      <View style={{ position: 'absolute', bottom: 0, width: 46 * u, height: 8 * u, borderRadius: 4 * u, backgroundColor: ink.metal }} />
      <View style={{ position: 'absolute', bottom: 6 * u, width: 7 * u, height: 26 * u, backgroundColor: ink.metal }} />
      <View style={{ position: 'absolute', top: 44 * u, width: 80 * u, height: 50 * u, borderWidth: 7 * u, borderTopWidth: 0, borderColor: ink.metal, borderBottomLeftRadius: 40 * u, borderBottomRightRadius: 40 * u }} />
      <Animated.View style={{ width: 58 * u, height: 82 * u, borderRadius: 29 * u, backgroundColor: ink.orange, borderBottomWidth: 7 * u, borderColor: ink.under, alignItems: 'center', transform: [{ translateY: hop }, { rotate: lean }] }}>
        {[8, 15].map((y) => <View key={y} style={{ position: 'absolute', top: y * u, width: (y === 8 ? 24 : 36) * u, height: 3 * u, borderRadius: 2 * u, backgroundColor: ink.under }} />)}
        <View style={{ flexDirection: 'row', gap: 6 * u, marginTop: 27 * u }}>
          {[0, 1].map((i) => <Animated.View key={i} style={[eye, { transform: [{ scaleY: eyes }] }]}><View style={{ width: 8 * u, height: 9 * u, borderRadius: 4 * u, backgroundColor: ink.text }} /></Animated.View>)}
        </View>
        {mood === 'listens' ? <View style={{ marginTop: 5 * u, width: 9 * u, height: 9 * u, borderRadius: 5 * u, backgroundColor: ink.text }} />
          : <View style={{ marginTop: 3 * u, width: (mood === 'happy' ? 24 : 17) * u, height: (mood === 'happy' ? 12 : 8) * u, borderBottomLeftRadius: 12 * u, borderBottomRightRadius: 12 * u, ...(mood === 'happy' ? { backgroundColor: ink.text } : { borderBottomWidth: 3 * u, borderColor: ink.text }) }} />}
      </Animated.View>
    </View>
  )
}
