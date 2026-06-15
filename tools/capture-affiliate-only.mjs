/**
 * Capture affiliate portal screenshots only.
 * Run: npm run capture-affiliate
 */
import { chromium } from 'playwright'
import { mkdir } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT = path.join(__dirname, '..', 'public', 'screenshots')
const BASE = 'https://apps.smartcoophub.com'

async function readCaptchaCode(page) {
  return page.evaluate(() => {
    const input = document.querySelector('input[name="captcha"]')
    if (!input) return null
    const group = input.closest('.form-group') ?? input.parentElement?.parentElement
    if (!group) return null
    for (const el of group.querySelectorAll('*')) {
      if (el === input || el.contains(input)) continue
      const raw = (el.textContent ?? '').trim()
      const digits = raw.replace(/\s+/g, '')
      if (/^\d{4,8}$/.test(digits) && el.children.length === 0) return digits
    }
    return null
  })
}

async function fillCaptcha(page) {
  const input = page.locator('input[name="captcha"]').first()
  if (!(await input.count())) return false
  const code = await readCaptchaCode(page)
  if (!code) return false
  await input.fill(code)
  return true
}

async function submitLogin(page) {
  await page.locator('button[type="submit"], input[type="submit"]').first().click()
  await page.waitForLoadState('networkidle', { timeout: 45000 }).catch(() => {})
  await page.waitForTimeout(2500)
}

async function isLoginPage(page) {
  const url = page.url()
  if (url.includes('/affiliate/login') || url.endsWith('/affiliate/login')) {
    return (await page.locator('input[name="password"]').count()) > 0
  }
  return false
}

async function loginAffiliate(page, user, pass) {
  await page.locator('input[name="username"]').first().fill(user)
  await page.locator('input[name="password"]').fill(pass)
  await fillCaptcha(page)
  await submitLogin(page)
  if (await isLoginPage(page)) {
    await fillCaptcha(page)
    await submitLogin(page)
  }
}

function isServerError(text) {
  return /500\s*\|?\s*SERVER ERROR/i.test(text)
}

async function safeGoto(page, url) {
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {})
  await page.waitForTimeout(4000)
  const text = await page.locator('body').innerText().catch(() => '')
  if (isServerError(text)) {
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {})
    await page.waitForTimeout(3000)
  }
}

const AFFILIATE_SHOTS = [
  { name: 'affiliate-login', url: `${BASE}/affiliate/login`, auth: false },
  { name: 'affiliate-register', url: `${BASE}/affiliate/register`, auth: false },
  { name: 'affiliate-dashboard', url: `${BASE}/affiliate/dashboard/enhanced`, auth: true },
  { name: 'affiliate-verification', url: `${BASE}/affiliate/verification`, auth: true },
  { name: 'affiliate-profile-setting', url: `${BASE}/affiliate/profile-setting`, auth: true },
  { name: 'affiliate-change-password', url: `${BASE}/affiliate/change-password`, auth: true },
  { name: 'affiliate-twofactor', url: `${BASE}/affiliate/twofactor`, auth: true },
  { name: 'affiliate-referral-link', url: `${BASE}/affiliate/marketing/referral-link`, auth: true },
  { name: 'affiliate-marketing-materials', url: `${BASE}/affiliate/marketing/materials`, auth: true },
  { name: 'affiliate-referrals', url: `${BASE}/affiliate/referrals`, auth: true },
  { name: 'affiliate-onboarding', url: `${BASE}/affiliate/onboarding`, auth: true },
  { name: 'affiliate-onboarding-create', url: `${BASE}/affiliate/onboarding/create`, auth: true },
  { name: 'affiliate-commissions', url: `${BASE}/affiliate/commissions`, auth: true },
  { name: 'affiliate-commissions-projected', url: `${BASE}/affiliate/commissions/projected`, auth: true },
  { name: 'affiliate-renewals', url: `${BASE}/affiliate/renewals`, auth: true },
  { name: 'affiliate-renewals-calendar', url: `${BASE}/affiliate/renewals/calendar`, auth: true },
  { name: 'affiliate-withdrawal', url: `${BASE}/affiliate/withdrawal`, auth: true },
  { name: 'affiliate-withdrawal-history', url: `${BASE}/affiliate/withdrawal/history`, auth: true },
  { name: 'affiliate-withdraw-legacy', url: `${BASE}/affiliate/withdraw/history`, auth: true },
  { name: 'affiliate-reports', url: `${BASE}/affiliate/reports`, auth: true },
  { name: 'affiliate-reports-monthly', url: `${BASE}/affiliate/reports/monthly-commission`, auth: true },
  { name: 'affiliate-reports-referral', url: `${BASE}/affiliate/reports/referral-performance`, auth: true },
  { name: 'affiliate-reports-renewal', url: `${BASE}/affiliate/reports/renewal-performance`, auth: true },
  { name: 'affiliate-resources', url: `${BASE}/affiliate/resources`, auth: true },
  { name: 'affiliate-resources-banners', url: `${BASE}/affiliate/resources/banners`, auth: true },
  { name: 'affiliate-resources-documents', url: `${BASE}/affiliate/resources/documents`, auth: true },
  { name: 'affiliate-notifications', url: `${BASE}/affiliate/notifications`, auth: true },
  { name: 'affiliate-notifications-settings', url: `${BASE}/affiliate/notifications/settings`, auth: true },
  { name: 'affiliate-cooperatives', url: `${BASE}/affiliate/cooperative/all`, auth: true },
  { name: 'affiliate-transactions', url: `${BASE}/affiliate/transactions`, auth: true },
  { name: 'affiliate-login-history', url: `${BASE}/affiliate/login-history`, auth: true },
  { name: 'affiliate-deposit-history', url: `${BASE}/affiliate/deposit/history`, auth: true },
]

await mkdir(OUT, { recursive: true })
const user = process.env.DOCS_AFFILIATE_USER
const pass = process.env.DOCS_AFFILIATE_PASS
if (!user || !pass) {
  console.error('Set DOCS_AFFILIATE_USER and DOCS_AFFILIATE_PASS')
  process.exit(1)
}

const browser = await chromium.launch({ headless: true, channel: 'chrome' })
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await context.newPage()

for (const shot of AFFILIATE_SHOTS.filter((s) => s.auth === false)) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const p = await ctx.newPage()
  await p.goto(shot.url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await p.waitForTimeout(1500)
  await p.screenshot({ path: path.join(OUT, `${shot.name}.png`), fullPage: false })
  console.log('✓', shot.name)
  await ctx.close()
}

await page.goto(`${BASE}/affiliate/login`, { waitUntil: 'domcontentloaded' })
await loginAffiliate(page, user, pass)
if (await isLoginPage(page)) {
  console.error('Affiliate login failed')
  process.exit(1)
}
console.log('  Logged in:', page.url())

for (const shot of AFFILIATE_SHOTS.filter((s) => s.auth === true)) {
  try {
    await safeGoto(page, shot.url)
    const text = await page.locator('body').innerText().catch(() => '')
    if (isServerError(text)) {
      console.warn('✗', shot.name, '500 error')
      continue
    }
    if (await isLoginPage(page)) {
      await page.goto(`${BASE}/affiliate/login`, { waitUntil: 'domcontentloaded' })
      await loginAffiliate(page, user, pass)
      await safeGoto(page, shot.url)
    }
    await page.screenshot({ path: path.join(OUT, `${shot.name}.png`), fullPage: false })
    console.log('✓', shot.name)
  } catch (e) {
    console.error('✗', shot.name, e.message)
  }
}

await browser.close()
console.log('Affiliate screenshots saved to', OUT)
