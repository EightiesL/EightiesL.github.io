import { chromium } from 'playwright'

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage()

const errors = []
const pageErrors = []
page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') {
    errors.push(`[${msg.type()}] ${msg.text()}`)
  }
})
page.on('pageerror', (err) => {
  pageErrors.push(`Page error: ${err.message}`)
})

// Start dev server and navigate
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'domcontentloaded', timeout: 30000 })
await page.waitForTimeout(5000)

// Capture screenshot
await page.screenshot({ path: 'C:\\Projects\\EightiesL\\diagnose-dev.png', fullPage: true })

console.log('=== TITLE ===', await page.title())
console.log('=== CONSOLE ERRORS ===', errors.length > 0 ? errors.join('\n') : 'None')
console.log('=== PAGE ERRORS ===', pageErrors.length > 0 ? pageErrors.join('\n') : 'None')

// Get all visible text
try {
  const bodyText = await page.locator('body').innerText()
  console.log('=== BODY TEXT ===', bodyText.substring(0, 500))
} catch (e) {
  console.log('BODY TEXT ERROR:', e.message)
}

// Get root div HTML
const rootHTML = await page.locator('#root').evaluate((el) => el ? el.innerHTML : 'ROOT NOT FOUND').catch(() => 'ERROR READING')
console.log('=== ROOT HTML (first 500 chars) ===', rootHTML.substring(0, 500))

await browser.close()