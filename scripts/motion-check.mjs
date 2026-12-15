// Checks the motion switch in a real Chromium, with the system "reduce motion"
// setting ON (like a visitor whose Windows animations are off).
// Usage: npm run dev in another terminal, then: node scripts/motion-check.mjs
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const out = path.resolve('shots')
await mkdir(out, { recursive: true })

const browserPath =
  process.env.BROWSER_PATH || 'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe'
const base = process.env.BASE_URL || 'http://127.0.0.1:5173'

const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: true,
  args: ['--no-sandbox'],
})
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const page = await browser.newPage()
const problems = []
page.on('console', (m) => {
  if (m.type() === 'error') problems.push(`console: ${m.text()}`)
})
page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`))

await page.setViewport({ width: 1440, height: 900 })
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
await page.evaluateOnNewDocument(() => localStorage.removeItem('dz-motion'))
await page.goto(base + '/', { waitUntil: 'load' })
await sleep(1500)

const sample = () =>
  page.evaluate(() => {
    const band = document.querySelector('section[aria-hidden="true"] div[style]')
    const track = band || document.querySelector('.marquee-track')
    const spin = document.querySelector('.dz-spin')
    return {
      mode: document.documentElement.dataset.motion,
      track: track ? getComputedStyle(track).transform : null,
      spin: spin ? getComputedStyle(spin).animationName : null,
    }
  })

const before = await sample()
await sleep(1200)
const still = await sample()

const toggled = await page.evaluate(() => {
  const button = document.querySelector('button[aria-label*="animation"], button[aria-label*="الحركة"]')
  if (!button) return { clicked: false }
  button.click()
  return { clicked: true, label: button.getAttribute('aria-label') }
})
await sleep(500)
const after = await sample()
await page.screenshot({ path: path.join(out, 'motion-toggle.png'), clip: { x: 860, y: 0, width: 580, height: 80 } })

console.log('system reduce ON, before toggle:', JSON.stringify(before))
console.log('system reduce ON, 1.2s later:  ', JSON.stringify(still))
console.log('toggle:', JSON.stringify(toggled))
console.log('after toggle:', JSON.stringify(after))
console.log('marquee moved:', before.track !== still.track)
console.log('marquee moves after toggle:', after.track !== still.track)
console.log('seal spins after toggle:', after.spin)
console.log(problems.length === 0 ? 'no console errors' : `problems:\n${problems.join('\n')}`)

await browser.close()
