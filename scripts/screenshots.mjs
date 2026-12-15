// Visual check in a real Chromium with animations ON.
// Usage: npm run dev (in another terminal), then: node scripts/screenshots.mjs
// BROWSER_PATH overrides the browser binary. Output goes to ./shots (ignored by git).
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const browserPath =
  process.env.BROWSER_PATH || 'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe'
const base = process.env.BASE_URL || 'http://127.0.0.1:5173'
const out = path.resolve('shots')
await mkdir(out, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: true,
  args: ['--no-sandbox', '--hide-scrollbars'],
})

const page = await browser.newPage()
const problems = []
page.on('console', (message) => {
  if (message.type() === 'error') problems.push(`console: ${message.text()}`)
})
page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`))

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function capture(name, route, options = {}) {
  const { width = 1440, height = 900, wait = 2600, fullPage = false, early = 0, lang = 'fr', theme = 'light' } = options

  await page.setViewport({ width, height, deviceScaleFactor: 1 })
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }])
  // Runs before the app scripts on every new document, so the stored
  // language and theme are already there when the providers read them.
  await page.evaluateOnNewDocument(
    (nextLang, nextTheme) => {
      try {
        localStorage.setItem('darzitoun.lang', nextLang)
        localStorage.setItem('darzitoun.theme', nextTheme)
      } catch {
        /* storage can be blocked in some profiles */
      }
    },
    lang,
    theme,
  )
  await page.goto(base + route, { waitUntil: 'load' })

  if (early > 0) {
    await sleep(early)
    await page.screenshot({ path: path.join(out, `${name}-early.png`) })
  }

  await sleep(wait)
  await page.screenshot({ path: path.join(out, `${name}.png`), fullPage })

  const state = await page.evaluate(() => {
    const root = document.querySelector('main')
    const invisible = root
      ? [...root.querySelectorAll('*')].filter((el) => {
          const style = getComputedStyle(el)
          return style.opacity === '0' && el.getBoundingClientRect().height > 24
        }).length
      : 0
    return {
      title: document.title,
      dir: document.documentElement.dir,
      theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      invisibleBlocks: invisible,
    }
  })

  console.log(`[shot] ${name}: ${JSON.stringify(state)}`)
}

await capture('home-hero', '/', { early: 650 })
await capture('home-full', '/', { fullPage: true })
await capture('home-arabic', '/', { lang: 'ar' })
await capture('home-dark', '/', { theme: 'dark' })
await capture('home-mobile', '/', { width: 390, height: 844 })
await capture('services', '/services')
await capture('about', '/about')
await capture('gallery', '/gallery')
await capture('contact', '/contact')

console.log(problems.length === 0 ? '[shot] no console errors' : `[shot] problems:\n${problems.join('\n')}`)

await browser.close()
