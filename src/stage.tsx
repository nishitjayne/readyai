import { useEffect, useRef } from 'react'
import { AccessibilityInfo, Animated, Image, Platform, useWindowDimensions, View } from 'react-native'
import { ink, out, Words } from './look.tsx'
import { questions } from './questions.ts'

const fill = { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 } as const
const native = Platform.OS !== 'web'
let opened = false

/** The theatre behind a screen. `width` is how wide it is, `side` how much of it each curtain covers; `opens` parts them, once per visit. */
export function Stage({ width, side, swag, floor, opens }: { width: number; side: number; swag: number; floor: number; opens?: boolean }) {
  const shut = useRef(new Animated.Value(opens && !opened ? 1 : 0)).current
  useEffect(() => {
    opened = true
    AccessibilityInfo.isReduceMotionEnabled().then((less) => Animated.timing(shut, { toValue: 0, duration: less ? 0 : 1400, delay: less ? 0 : 250, easing: out, useNativeDriver: native }).start())
  }, [])
  const scaleX = shut.interpolate({ inputRange: [0, 1], outputRange: [1, side ? width / 2 / side : 1] })
  const tops = Math.max(1, Math.round(width / swag / 6.6))
  return (
    <View aria-hidden style={{ ...fill, overflow: 'hidden', pointerEvents: 'none' }}>
      <Image source={require('../assets/boards.webp')} resizeMode="stretch" style={{ position: 'absolute', bottom: 0, width: '100%', height: floor }} />
      {(['left', 'right'] as const).map((at) => <Animated.Image key={at} source={require('../assets/curtain.webp')} resizeMode="stretch" style={{ position: 'absolute', top: 0, bottom: 0, height: '100%', [at]: 0, width: side, transformOrigin: at, transform: [{ scaleX }] }} />)}
      <View style={{ position: 'absolute', top: 0, width: '100%', height: swag, flexDirection: 'row' }}>
        {Array.from({ length: tops }, (_, i) => <Image key={i} source={require('../assets/swags.webp')} resizeMode="stretch" style={{ flex: 1, height: swag }} />)}
      </View>
    </View>
  )
}

/** The sign over the stage: one bulb for every star there is, lit once you have it. */
export function Sign({ got, gap }: { got: number; gap: number }) {
  const all = questions.length * 3
  const high = Math.round(all / 7) * gap
  const wide = (all / 2) * gap - high
  const at = (d: number) => (d < wide ? [d, 0] : d < wide + high ? [wide, d - wide] : d < 2 * wide + high ? [2 * wide + high - d, high] : [0, 2 * (wide + high) - d])
  const bulb = gap / 2
  return (
    <View style={{ alignSelf: 'center', width: wide + gap * 1.4, height: high + gap * 1.4, borderRadius: 16, backgroundColor: ink.page, borderWidth: 2, borderColor: '#d9953a', alignItems: 'center', justifyContent: 'center' }}>
      <View aria-hidden style={{ position: 'absolute', top: gap * 0.7 - 2, left: gap * 0.7 - 2 }}>
        {Array.from({ length: all }, (_, i) => {
          const [left, top] = at(i * gap)
          return <View key={i} style={{ position: 'absolute', left: left - bulb / 2, top: top - bulb / 2, width: bulb, height: bulb, borderRadius: bulb, backgroundColor: i < got ? '#ffe6a3' : '#7d4a35', boxShadow: i < got ? `0 0 ${bulb}px 2px rgba(255, 190, 80, 0.7)` : undefined }} />
        })}
      </View>
      <Words head={1} color={ink.gold} style={{ fontFamily: 'show', fontSize: gap * 2, lineHeight: gap * 2.4 }}>Ready!</Words>
      <Words heavy size="small" color={ink.light}>{got} of {all} stars</Words>
    </View>
  )
}

const BITS = Array.from({ length: 36 }, (_, i) => ({ left: (i * 61) % 100, late: ((i * 37) % 100) / 250, turn: (i % 2 ? 1 : -1) * (180 + ((i * 53) % 360)), color: [ink.gold, ink.orange, '#d8324f', ink.light][i % 4] }))
/** Paper from above, once, for a full answer. */
export function Confetti() {
  const { height } = useWindowDimensions()
  const t = useRef(new Animated.Value(0)).current
  useEffect(() => { AccessibilityInfo.isReduceMotionEnabled().then((less) => { if (!less) Animated.timing(t, { toValue: 1, duration: 3200, delay: 500, easing: (x) => x, useNativeDriver: native }).start() }) }, [])
  return (
    <View aria-hidden style={{ ...fill, bottom: undefined, height, overflow: 'hidden', pointerEvents: 'none', zIndex: 2 }}>
      {BITS.map(({ left, late, turn, color }, i) => (
        <Animated.View key={i} style={{ position: 'absolute', top: -16, left: `${left}%`, width: 8, height: 14, backgroundColor: color, transform: [{ translateY: t.interpolate({ inputRange: [late, late + 0.6], outputRange: [0, height + 32], extrapolate: 'clamp' }) }, { rotate: t.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${turn * 2}deg`] }) }] }} />
      ))}
    </View>
  )
}
