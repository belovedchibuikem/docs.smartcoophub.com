import { chromium } from 'playwright'

const BASE = 'https://apps.smartcoophub.com'

async function readCaptchaCode(page) {
  return page.evaluate(() => {
    const input = document.querySelector('input[name="captcha"]')
    if (!input) return null
    const group = input.closest('.form-group')
    for (const el of group?.querySelectorAll('span, div, strong, p') ?? []) {
      if (el.querySelector('input')) continue
      const digits = (el.textContent ?? '').replace(/\s+/g, '')
      if (/^\d{4,8}$/.test(digits)) return digits
    }
    return null
  })
}

const browser = await chromium.launch({ headless: true, channel: 'chrome' })
const page = await browser.newPage()
await page.goto(`${BASE}/user/login`)
await page.fill('input[name="username"]', process.env.DOCS_MEMBER_USER)
await page.fill('input[name="password"]', process.env.DOCS_MEMBER_PASS)
const code = await readCaptchaCode(page)
if (code) await page.fill('input[name="captcha"]', code)
await page.click('button[type="submit"]')
await page.waitForTimeout(5000)

for (const u of ['/user/dashboard', '/user/contribution/plans', '/user/loan/plans', '/user/transactions', '/user/profile-setting', '/user/cooperative/browse', '/user/contribution/list', '/user/subscription', '/user/deposit']) {
  await page.goto(`${BASE}${u}`, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await page.waitForTimeout(2000)
  const err500 = (await page.locator('text=500 | SERVER ERROR').count()) > 0
  console.log(u, err500 ? '500 ERROR' : 'OK', page.url())
}

await browser.close()
