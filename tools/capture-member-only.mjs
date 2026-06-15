/**
 * Capture member portal screenshots only.
 * Run: npm run capture-member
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
    for (const el of group.querySelectorAll('span, div, strong, p')) {
      if (el.querySelector('input')) continue
      const digits = (el.textContent ?? '').replace(/\s+/g, '')
      if (/^\d{4,8}$/.test(digits)) return digits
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
  if (url.includes('/user/login') || url.endsWith('/user/')) {
    return (await page.locator('input[name="password"]').count()) > 0
  }
  return false
}

async function loginMember(page, user, pass) {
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

const MEMBER_SHOTS = [
  { name: 'member-login', url: `${BASE}/user/login`, auth: false },
  { name: 'member-register', url: `${BASE}/user/register`, auth: false },
  { name: 'member-dashboard', url: `${BASE}/user/dashboard`, auth: true },
  { name: 'member-subscription', url: `${BASE}/user/subscription`, auth: true },
  { name: 'member-subscriptions-purchased', url: `${BASE}/user/subscriptions/purchased`, auth: true },
  { name: 'member-contribution-plans', url: `${BASE}/user/contribution/plans`, auth: true },
  { name: 'member-contribution-list', url: `${BASE}/user/contribution/list`, auth: true },
  { name: 'member-contribution-general', url: `${BASE}/user/contribution/view/general`, auth: true },
  { name: 'member-loan-plans', url: `${BASE}/user/loan/plans`, auth: true },
  { name: 'member-loan-list', url: `${BASE}/user/loan/list`, auth: true },
  { name: 'member-fdr-plans', url: `${BASE}/user/fdr/plans`, auth: true },
  { name: 'member-fdr-list', url: `${BASE}/user/fdr/list`, auth: true },
  { name: 'member-dps-plans', url: `${BASE}/user/dps/plans`, auth: true },
  { name: 'member-dps-list', url: `${BASE}/user/dps/list`, auth: true },
  { name: 'member-esusu-plans', url: `${BASE}/user/esusu/plans`, auth: true },
  { name: 'member-esusu-list', url: `${BASE}/user/esusu/list`, auth: true },
  { name: 'member-target-plans', url: `${BASE}/user/target/plans`, auth: true },
  { name: 'member-target-list', url: `${BASE}/user/target/list`, auth: true },
  { name: 'member-deposit', url: `${BASE}/user/deposit`, auth: true },
  { name: 'member-deposit-history', url: `${BASE}/user/deposit/history`, auth: true },
  { name: 'member-withdraw', url: `${BASE}/user/withdraw/`, auth: true },
  { name: 'member-withdraw-history', url: `${BASE}/user/withdraw/history`, auth: true },
  { name: 'member-transfer-all', url: `${BASE}/user/transfer/all`, auth: true },
  { name: 'member-transfer-own-bank', url: `${BASE}/user/transfer/own-bank`, auth: true },
  { name: 'member-transactions', url: `${BASE}/user/transactions`, auth: true },
  { name: 'member-statement', url: `${BASE}/user/transaction/account/statement`, auth: true },
  { name: 'member-dividend', url: `${BASE}/user/dividend`, auth: true },
  { name: 'member-nav', url: `${BASE}/user/nav`, auth: true },
  { name: 'member-share-holdings', url: `${BASE}/user/share/holdings`, auth: true },
  { name: 'member-profile', url: `${BASE}/user/profile-setting`, auth: true },
  { name: 'member-change-password', url: `${BASE}/user/change-password`, auth: true },
  { name: 'member-kyc-form', url: `${BASE}/user/kyc-form`, auth: true },
  { name: 'member-twofactor', url: `${BASE}/user/twofactor`, auth: true },
  { name: 'member-cooperative-browse', url: `${BASE}/user/cooperative/browse`, auth: true },
  { name: 'member-cooperative-my', url: `${BASE}/user/cooperative/my`, auth: true },
  { name: 'member-notifications', url: `${BASE}/user/notifications`, auth: true },
  { name: 'member-whats-new', url: `${BASE}/user/whats-new`, auth: true },
  { name: 'member-referrals', url: `${BASE}/user/referees`, auth: true },
  { name: 'member-login-history', url: `${BASE}/user/login-history`, auth: true },
  { name: 'member-finance', url: `${BASE}/user/finance`, auth: true },
  { name: 'member-cooperative-summary', url: `${BASE}/user/cooperative-summary`, auth: true },
]

await mkdir(OUT, { recursive: true })
const user = process.env.DOCS_MEMBER_USER
const pass = process.env.DOCS_MEMBER_PASS
if (!user || !pass) {
  console.error('Set DOCS_MEMBER_USER and DOCS_MEMBER_PASS')
  process.exit(1)
}

const browser = await chromium.launch({ headless: true, channel: 'chrome' })
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await context.newPage()

for (const shot of MEMBER_SHOTS.filter((s) => s.auth === false)) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const p = await ctx.newPage()
  await p.goto(shot.url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await p.waitForTimeout(1500)
  await p.screenshot({ path: path.join(OUT, `${shot.name}.png`), fullPage: false })
  console.log('✓', shot.name)
  await ctx.close()
}

await page.goto(`${BASE}/user/login`, { waitUntil: 'domcontentloaded' })
await loginMember(page, user, pass)
if (await isLoginPage(page)) {
  console.error('Member login failed')
  process.exit(1)
}
console.log('  Logged in:', page.url())

for (const shot of MEMBER_SHOTS.filter((s) => s.auth === true)) {
  try {
    await safeGoto(page, shot.url)
    const text = await page.locator('body').innerText().catch(() => '')
    if (isServerError(text)) {
      console.warn('✗', shot.name, '500 error')
      continue
    }
    if (await isLoginPage(page)) {
      await page.goto(`${BASE}/user/login`, { waitUntil: 'domcontentloaded' })
      await loginMember(page, user, pass)
      await safeGoto(page, shot.url)
    }
    await page.screenshot({ path: path.join(OUT, `${shot.name}.png`), fullPage: false })
    console.log('✓', shot.name)
  } catch (e) {
    console.error('✗', shot.name, e.message)
  }
}

await browser.close()
console.log('Member screenshots saved to', OUT)
