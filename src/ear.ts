import { useEffect, useRef, useState } from 'react'

const Ear = (globalThis as any).SpeechRecognition ?? (globalThis as any).webkitSpeechRecognition

/** Writes down what you say, in browsers that can. Phones have a microphone on their own keyboard. */
export function useEar(heard: (text: string) => void) {
  const [on, setOn] = useState(false)
  const [trouble, setTrouble] = useState('')
  const [now, setNow] = useState('')
  const ear = useRef<any>(undefined)
  const wanted = useRef(false)
  const latest = useRef(heard)
  latest.current = heard

  const stop = () => { wanted.current = false; setOn(false); ear.current?.stop() }
  const start = () => {
    const e = (ear.current = new Ear())
    Object.assign(e, { lang: 'en-IN', continuous: true, interimResults: true })
    e.onresult = ({ results, resultIndex }: any) => {
      let soon = ''
      for (let i = resultIndex; i < results.length; i++) { const text = results[i][0].transcript.trim(); if (results[i].isFinal) latest.current(text); else soon += `${text} ` }
      setNow(soon.trim())
    }
    e.onerror = ({ error }: any) => { if (error === 'no-speech' || error === 'aborted') return; stop(); setTrouble(error === 'not-allowed' ? 'The microphone is blocked for this page. Allow it in your browser, or type your answer.' : 'I cannot hear you right now. You can type your answer instead.') }
    // browsers stop listening after a silence, but thinking is allowed
    e.onend = () => { setNow(''); if (wanted.current) e.start() }
    wanted.current = true
    setTrouble('')
    setOn(true)
    e.start()
  }
  useEffect(() => () => { wanted.current = false; ear.current?.stop() }, [])
  return { can: !!Ear, on, now, trouble, start, stop }
}
