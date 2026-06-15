/**
 * Capture cooperative staff portal screenshots only.
 * Run: npm run capture-cooperative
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
  if (url.includes('/login') || url.endsWith('/cooperative/') || url.endsWith('/cooperative')) {
    return (await page.locator('input[name="password"]').count()) > 0
  }
  return false
}

async function loginCoop(page, user, pass) {
  await page.locator('input[name="email"]').first().fill(user)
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

const COOP_SHOTS = [
  { name: 'cooperative-login', url: `${BASE}/cooperative/`, auth: false },
  { name: 'cooperative-dashboard', url: `${BASE}/cooperative/dashboard`, auth: true },
  { name: 'cooperative-membership-requests', url: `${BASE}/cooperative/membership-requests` },
  { name: 'cooperative-members-all', url: `${BASE}/cooperative/users/all` },
  { name: 'cooperative-members-kyc-pending', url: `${BASE}/cooperative/users/kyc-pending` },
  { name: 'cooperative-members-import', url: `${BASE}/cooperative/users/import` },
  { name: 'cooperative-loans-pending', url: `${BASE}/cooperative/loan/pending` },
  { name: 'cooperative-loans-running', url: `${BASE}/cooperative/loan/running` },
  { name: 'cooperative-loans-all', url: `${BASE}/cooperative/loan/all` },
  { name: 'cooperative-loans-due', url: `${BASE}/cooperative/loan/due` },
  { name: 'cooperative-contributions-all', url: `${BASE}/cooperative/contribution/all` },
  { name: 'cooperative-contribution-pools', url: `${BASE}/cooperative/contribution/manage-pool` },
  { name: 'cooperative-contribution-plans', url: `${BASE}/cooperative/plans/contribution/index` },
  { name: 'cooperative-loan-plans', url: `${BASE}/cooperative/plans/loan/index` },
  { name: 'cooperative-subscription-plans', url: `${BASE}/cooperative/plans/subscription/change/subscription` },
  { name: 'cooperative-dps-plans', url: `${BASE}/cooperative/plans/profit-deposit/index` },
  { name: 'cooperative-fdr-plans', url: `${BASE}/cooperative/plans/lock-fund/index` },
  { name: 'cooperative-deposits-pending', url: `${BASE}/cooperative/deposit/pending` },
  { name: 'cooperative-deposits-approved', url: `${BASE}/cooperative/deposit/approved` },
  { name: 'cooperative-withdraw-pending', url: `${BASE}/cooperative/withdraw/pending` },
  { name: 'cooperative-withdraw-methods', url: `${BASE}/cooperative/withdraw/method` },
  { name: 'cooperative-gateway-automatic', url: `${BASE}/cooperative/gateway/automatic` },
  { name: 'cooperative-gateway-manual', url: `${BASE}/cooperative/gateway/manual` },
  { name: 'cooperative-transfers-pending', url: `${BASE}/cooperative/transfers/pending` },
  { name: 'cooperative-dividends', url: `${BASE}/cooperative/dividend` },
  { name: 'cooperative-dividend-declarations', url: `${BASE}/cooperative/dividend/declarations` },
  { name: 'cooperative-nav', url: `${BASE}/cooperative/nav` },
  { name: 'cooperative-share-holdings', url: `${BASE}/cooperative/share/holdings` },
  { name: 'cooperative-report-dashboard', url: `${BASE}/cooperative/report/dashboard` },
  { name: 'cooperative-report-financial', url: `${BASE}/cooperative/report/financial-summary` },
  { name: 'cooperative-roles', url: `${BASE}/cooperative/roles` },
  { name: 'cooperative-staff', url: `${BASE}/cooperative/staff` },
  { name: 'cooperative-landing-page', url: `${BASE}/cooperative/cooperative/landing-page` },
  { name: 'cooperative-general-setting', url: `${BASE}/cooperative/general-setting` },
  { name: 'cooperative-logo-setting', url: `${BASE}/cooperative/setting/logo-icon` },
  { name: 'cooperative-kyc-setting', url: `${BASE}/cooperative/kyc-setting` },
  { name: 'cooperative-imports', url: `${BASE}/cooperative/imports` },
  { name: 'cooperative-migration-dashboard', url: `${BASE}/cooperative/migration-dashboard` },
  { name: 'cooperative-announcements', url: `${BASE}/cooperative/announcements` },
  { name: 'cooperative-dps-all', url: `${BASE}/cooperative/dps/all` },
  { name: 'cooperative-fdr-index', url: `${BASE}/cooperative/fdr/index` },
  { name: 'cooperative-notifications', url: `${BASE}/cooperative/notifications` },
  { name: 'cooperative-other-banks', url: `${BASE}/cooperative/other-banks/index` },
  { name: 'cooperative-wire-transfer', url: `${BASE}/cooperative/wire-transfer/setting` },
  { name: 'cooperative-audit-log', url: `${BASE}/cooperative/audit-log` },
]

await mkdir(OUT, { recursive: true })
const user = process.env.DOCS_COOP_USER
const pass = process.env.DOCS_COOP_PASS
if (!user || !pass) {
  console.error('Set DOCS_COOP_USER and DOCS_COOP_PASS')
  process.exit(1)
}

const browser = await chromium.launch({ headless: true, channel: 'chrome' })
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await context.newPage()

for (const shot of COOP_SHOTS.filter((s) => s.auth === false)) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const p = await ctx.newPage()
  await p.goto(shot.url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await p.waitForTimeout(1500)
  await p.screenshot({ path: path.join(OUT, `${shot.name}.png`), fullPage: false })
  console.log('✓', shot.name)
  await ctx.close()
}

await page.goto(`${BASE}/cooperative/`, { waitUntil: 'domcontentloaded' })
await loginCoop(page, user, pass)
if (await isLoginPage(page)) {
  console.error('Cooperative login failed')
  process.exit(1)
}
console.log('  Logged in:', page.url())

for (const shot of COOP_SHOTS.filter((s) => s.auth !== false)) {
  try {
    await safeGoto(page, shot.url)
    const text = await page.locator('body').innerText().catch(() => '')
    if (isServerError(text)) {
      console.warn('✗', shot.name, '500 error')
      continue
    }
    if (await isLoginPage(page)) {
      console.warn('✗', shot.name, 'session lost')
      await page.goto(`${BASE}/cooperative/`, { waitUntil: 'domcontentloaded' })
      await loginCoop(page, user, pass)
      await safeGoto(page, shot.url)
    }
    await page.screenshot({ path: path.join(OUT, `${shot.name}.png`), fullPage: false })
    console.log('✓', shot.name)
  } catch (e) {
    console.error('✗', shot.name, e.message)
  }
}

await browser.close()
console.log('Cooperative screenshots saved to', OUT)
