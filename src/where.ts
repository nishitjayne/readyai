import { useEffect, useState } from 'react'
import { BackHandler, Platform } from 'react-native'

const web = Platform.OS === 'web'
const read = () => (web ? location.hash.replace(/^#\/?/, '') : '')

/** Which screen is shown. On the web it is part of the address, so the back button works; on Android its own back button does. */
export function useWhere() {
  const [where, set] = useState(read)
  useEffect(() => {
    if (web) { const change = () => set(read()); addEventListener('popstate', change); return () => removeEventListener('popstate', change) }
    const on = BackHandler.addEventListener('hardwareBackPress', () => { if (!where) return false; set(''); return true })
    return () => on.remove()
  }, [where])
  const go = (to: string, instead = false) => { if (web) history[instead ? 'replaceState' : 'pushState'](null, '', to ? `#/${to}` : location.pathname); set(to) }
  return [where, go] as const
}
