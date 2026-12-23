import { chromium } from 'playwright'

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage()

// Capture console errors
const errors = []
const warnings = []
page.on('console', (msg) => {
  const text = msg.text()
  if (msg.type() === 'error') errors.push(`[${msg.type()}] ${text}`)
  if (msg.type() === 'warning') warnings.push(`[${msg.type()}] ${text}`)
})

// Capture page errors
const pageErrors = []
page.on('pageerror', (err) => {
  pageErrors.push(`Page error: ${err.message}`)
})

// Capture failed requests
const failedRequests = []
page.on('requestfailed', (req) => {
  failedRequests.push(`Failed: ${req.url()} - ${req.failure()?.errorText || 'unknown'}`)
})

// Capture responses with non-2xx status
const badResponses = []
page.on('response', (res) => {
  if (res.status() >= 400) badResponses.push(`HTTP ${res.status()}: ${res.url()}`)
})

await page.goto('https://eightiesl.github.io/', { waitUntil: 'networkidle', timeout: 30000 })
await page.waitForTimeout(3000)

// Take screenshot
await page.screenshot({ path: 'C:\\Projects\\EightiesL\\diagnose-screenshot.png', fullPage: true })

// Get page title and visible text
const title = await page.title()
const bodyText = await page.locator('body').innerText().catch(() => 'N/A')

// Check canvas elements
const canvasCount = await page.locator('canvas').count()
const rootDiv = await page.locator('#root').count()

// Get computed styles of key elements
const styles = await page.evaluate(() => {
  const getStyle = (sel) => {
    const el = document.querySelector(sel)
    if (!el) return null
    const s = getComputedStyle(el)
    return {
      visibility: s.visibility,
      opacity: s.opacity,
      display: s.display,
      zIndex: s.zIndex,
      position: s.position,
      backgroundColor: s.backgroundColor,
      color: s.color,
      width: s.width,
      height: s.height,
    }
  }
  return {
    body: getStyle('body'),
    root: getStyle('#root'),
    canvas: getStyle('canvas'),
    nav: getStyle('.global-nav'),
  }
})

console.log('=== TITLE ===', title)
console.log('=== BODY TEXT (first 200 chars) ===', bodyText.substring(0, 200))
console.log('=== CANVAS COUNT ===', canvasCount)
console.log('=== ROOT DIV COUNT ===', rootDiv)
console.log('=== STYLES ===', JSON.stringify(styles, null, 2))
console.log('=== CONSOLE ERRORS ===', errors.length > 0 ? errors.join('\n') : 'None')
console.log('=== PAGE ERRORS ===', pageErrors.length > 0 ? pageErrors.join('\n') : 'None')
console.log('=== FAILED REQUESTS ===', failedRequests.length > 0 ? failedRequests.join('\n') : 'None')
console.log('=== BAD RESPONSES ===', badResponses.length > 0 ? badResponses.join('\n') : 'None')

// Check if canvas is covering content
const canvasZIndex = await page.locator('canvas').first().evaluate((el) => {
  const s = getComputedStyle(el)
  return { zIndex: s.zIndex, position: s.position, pointerEvents: s.pointerEvents }
})
console.log('=== CANVAS DETAILS ===', JSON.stringify(canvasZIndex))

// Check section visibility
const sectionVisibility = await page.evaluate(() => {
  const sections = document.querySelectorAll('.section')
  return Array.from(sections).map((s, i) => {
    const cs = getComputedStyle(s)
    const rect = s.getBoundingClientRect()
    return {
      index: i,
      className: s.className,
      opacity: cs.opacity,
      visibility: cs.visibility,
      display: cs.display,
      backgroundColor: cs.backgroundColor,
      rect: { width: rect.width, height: rect.height, top: rect.top },
    }
  })
})
console.log('=== SECTIONS ===', JSON.stringify(sectionVisibility, null, 2))

await browser.close()