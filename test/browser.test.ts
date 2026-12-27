// The finished web build in a real browser: a full practice, speaking, a blocked microphone, and nothing cut off.
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import http from 'node:http'
import { after, before, test } from 'node:test'
import { chromium, type Browser, type Page } from 'playwright-core'
import { questions } from '../src/questions.ts'

const types: Record<string, string> = { html: 'text/html', js: 'text/javascript', svg: 'image/svg+xml', png: 'image/png', ttf: 'font/ttf', webp: 'image/webp' }
const server = http.createServer((q, r) => {
  const file = `dist${new URL(q.url!, 'http://x').pathname}`
  const found = existsSync(file) && !file.endsWith('/') ? file : 'dist/index.html'
  r.setHeader('content-type', types[found.split('.').pop()!] ?? 'application/octet-stream').end(readFileSync(found))
})
let browser: Browser, base: string
before(async () => {
  await new Promise<void>((ok) => server.listen(0, ok))
  base = `http://localhost:${(server.address() as { port: number }).port}/`
  browser = await chromium.launch(process.platform === 'win32' ? { channel: 'msedge' } : { channel: 'chrome' })
})
after(async () => { await browser?.close(); server.close() })

const open = async (size = { width: 390, height: 844 }, first?: () => void) => {
  const page = await (await browser.newContext({ viewport: size })).newPage()
  const wrong: string[] = []
  page.on('pageerror', (e) => wrong.push(e.message))
  page.on('console', (m) => { if (m.type() === 'error') wrong.push(m.text()) })
  if (first) await page.addInitScript(first)
  await page.goto(base)
  await page.waitForSelector('h1')
  return { page, wrong }
}
const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name })

test('a full practice: answer, stars, the next question opens, all kept after a reload', async () => {
  const { page, wrong } = await open()
  assert.equal(await button(page, /^Question 2/).getAttribute('aria-disabled'), 'true')
  await button(page, 'First question').click()
  assert.equal(await button(page, 'Check it').getAttribute('aria-disabled'), 'true', 'nothing to check yet')
  await page.fill('textarea', questions[0].good)
  await button(page, 'Check it').click()
  await page.getByText('5 of 5 points').waitFor()
  await page.getByRole('checkbox').first().click()
  await page.getByText('4 of 5 points').waitFor()
  await page.goBack()
  await page.reload()
  assert.notEqual(await button(page, /^Question 2/).getAttribute('aria-disabled'), 'true')
  await page.getByText('3 of 36').waitFor()
  assert.equal(await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('[role=banner] [aria-hidden=true] div')].filter((e) => getComputedStyle(e).boxShadow !== 'none').length), 3, 'one bulb is lit for each star')
  assert.deepEqual(wrong, [])
  await page.context().close()
})

const talk = () => {
  class Ear { onresult: any; onend: any; start() { setTimeout(() => { const say = (text: string, isFinal: boolean) => Object.assign([{ transcript: text }], { isFinal }); this.onresult?.({ resultIndex: 0, results: [say('I show a skeleton first', true)] }); this.onresult?.({ resultIndex: 1, results: [say('', true), say('and then', false)] }) }, 50) } stop() { this.onend?.() } }
  ;(window as any).SpeechRecognition = Ear
}
test('spoken words land in the answer and stay when you stop', async () => {
  const { page, wrong } = await open(undefined, talk)
  await button(page, 'First question').click()
  await button(page, 'Speak').click()
  await page.waitForFunction(() => document.querySelector('textarea')!.value === 'I show a skeleton first and then')
  await button(page, 'Stop').click()
  await page.waitForFunction(() => document.querySelector('textarea')!.value === 'I show a skeleton first')
  assert.deepEqual(wrong, [])
  await page.context().close()
})
test('a blocked microphone says so, and typing still works', async () => {
  const { page } = await open(undefined, () => { (window as any).SpeechRecognition = class { onerror: any; start() { setTimeout(() => this.onerror({ error: 'not-allowed' })) } stop() {} } })
  await button(page, 'First question').click()
  await button(page, 'Speak').click()
  await page.getByRole('alert').getByText('microphone is blocked').waitFor()
  await page.fill('textarea', 'typed')
  await button(page, 'Check it').click()
  await page.getByText('0 of 5 points').waitFor()
  await page.context().close()
})

test('nothing is cut off, on any window', async () => {
  const cut = () => {
    const out: string[] = []
    for (const e of document.querySelectorAll<HTMLElement>('#root *')) {
      const r = e.getBoundingClientRect()
      if (!r.width || e.closest('[aria-hidden=true]')) continue
      const name = (e.textContent || e.tagName).slice(0, 30)
      if (r.left < -1 || r.right > innerWidth + 1) out.push(`outside: ${name}`)
      if (e.scrollWidth > e.clientWidth + 1 && e.dir === 'auto') out.push(`too wide: ${name}`)
    }
    return [...new Set(out)]
  }
  await Promise.all([[320, 568], [390, 844], [768, 1024], [844, 390], [1366, 768], [1920, 1080]].map(async ([width, height]) => {
    const { page } = await open({ width, height })
    const look = async (where: string) => assert.deepEqual(await page.evaluate(cut), [], `${where} at ${width}x${height}`)
    await look('path')
    await button(page, 'First question').click()
    await page.fill('textarea', questions[0].good)
    await look('answer')
    await button(page, 'Check it').click()
    await page.getByText('5 of 5 points').waitFor()
    await look('result')
    await page.context().close()
  }))
})
