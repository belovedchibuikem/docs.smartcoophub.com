/**
 * Capture live UI screenshots for SmartCoopHub documentation.
 * Run: npm run capture-screenshots
 * Credentials via environment variables only — never commit secrets.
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
  if (!code) {
    console.warn('Could not read captcha code from page')
    return false
  }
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
    const hasPassword = await page.locator('input[name="password"]').count()
    return hasPassword > 0
  }
  return false
}

async function loginStandard(page, userField, user, pass) {
  await page.locator(userField).first().fill(user)
  await page.locator('input[name="password"]').fill(pass)
  await fillCaptcha(page)
}

async function safeGoto(page, url) {
  await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 }).catch(async () => {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  })
  await page.waitForSelector('body', { timeout: 10000 })
  await page.waitForTimeout(4000)
  const is500 = (await page.locator('text=500 | SERVER ERROR').count()) > 0
  if (is500) {
    console.warn('  500 on', url, '— retrying')
    await page.waitForTimeout(3000)
    await page.reload({ waitUntil: 'networkidle', timeout: 90000 }).catch(() => {})
    await page.waitForTimeout(4000)
  }
  await page.waitForSelector('.sidebar, .sidebar-menu, .dashboard, .card', { timeout: 15000 }).catch(() => {})
}

async function ensureLoggedIn(page, cfg, loginFn) {
  await page.goto(cfg.loginUrl, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await loginFn(page, cfg.userField, cfg.user, cfg.pass)
  await submitLogin(page)

  if (await isLoginPage(page)) {
    await fillCaptcha(page)
    await submitLogin(page)
  }

  if (await isLoginPage(page)) {
    throw new Error(`Login failed for ${cfg.name} — still on login page`)
  }
  console.log(`  Logged in: ${page.url()}`)
}

async function capturePortal(browser, cfg) {
  if (!cfg.user || !cfg.pass) {
    console.warn(`Skip ${cfg.name}: credentials not set`)
    return
  }

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    ignoreHTTPSErrors: true,
  })
  const page = await context.newPage()

  const needsAuth = cfg.shots.some((s) => s.auth)

  // Login pages — fresh context (no session)
  for (const shot of cfg.shots.filter((s) => !s.auth)) {
    const loginContext = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const loginPage = await loginContext.newPage()
    await loginPage.goto(shot.url, { waitUntil: 'domcontentloaded', timeout: 60000 })
    await loginPage.waitForTimeout(1500)
    await loginPage.screenshot({
      path: path.join(OUT, `${shot.name}.png`),
      fullPage: false,
    })
    console.log('✓', shot.name)
    await loginContext.close()
  }

  if (needsAuth) {
    await ensureLoggedIn(page, cfg, loginStandard)
  }

  for (const shot of cfg.shots.filter((s) => s.auth)) {
    try {
      await safeGoto(page, shot.url)

      const file = path.join(OUT, `${shot.name}.png`)
      await page.screenshot({ path: file, fullPage: shot.fullPage ?? false })
      console.log('✓', shot.name)
    } catch (e) {
      console.error('✗', shot.name, e.message)
    }
  }

  await context.close()
}

await mkdir(OUT, { recursive: true })
const browser = await chromium.launch({ headless: true, channel: 'chrome' })

await capturePortal(browser, {
  name: 'member',
  loginUrl: `${BASE}/user/login`,
  userField: 'input[name="username"]',
  user: process.env.DOCS_MEMBER_USER,
  pass: process.env.DOCS_MEMBER_PASS,
  shots: [
    { name: 'member-login', url: `${BASE}/user/login`, auth: false, fullPage: false },
    { name: 'member-dashboard', url: `${BASE}/user/dashboard`, auth: true },
    { name: 'member-subscription', url: `${BASE}/user/subscription`, auth: true },
    { name: 'member-contribution-plans', url: `${BASE}/user/contribution/plans`, auth: true },
    { name: 'member-contribution-list', url: `${BASE}/user/contribution/list`, auth: true },
    { name: 'member-loan-plans', url: `${BASE}/user/loan/plans`, auth: true },
    { name: 'member-deposit', url: `${BASE}/user/deposit`, auth: true },
    { name: 'member-transactions', url: `${BASE}/user/transactions`, auth: true },
    { name: 'member-profile', url: `${BASE}/user/profile-setting`, auth: true },
    { name: 'member-cooperative-browse', url: `${BASE}/user/cooperative/browse`, auth: true },
  ],
})

await capturePortal(browser, {
  name: 'cooperative',
  loginUrl: `${BASE}/cooperative/`,
  userField: 'input[name="email"]',
  user: process.env.DOCS_COOP_USER,
  pass: process.env.DOCS_COOP_PASS,
  shots: [
    { name: 'cooperative-login', url: `${BASE}/cooperative/`, auth: false, fullPage: false },
    { name: 'cooperative-dashboard', url: `${BASE}/cooperative/dashboard`, auth: true },
    {
      name: 'cooperative-membership-requests',
      url: `${BASE}/cooperative/membership-requests`,
      auth: true,
    },
    { name: 'cooperative-members-all', url: `${BASE}/cooperative/users/all`, auth: true },
    { name: 'cooperative-loans-pending', url: `${BASE}/cooperative/loan/pending`, auth: true },
    { name: 'cooperative-deposits-pending', url: `${BASE}/cooperative/deposit/pending`, auth: true },
  ],
})

await capturePortal(browser, {
  name: 'affiliate',
  loginUrl: `${BASE}/affiliate/login`,
  userField: 'input[name="username"]',
  user: process.env.DOCS_AFFILIATE_USER,
  pass: process.env.DOCS_AFFILIATE_PASS,
  shots: [
    { name: 'affiliate-login', url: `${BASE}/affiliate/login`, auth: false, fullPage: false },
    { name: 'affiliate-dashboard', url: `${BASE}/affiliate/dashboard/enhanced`, auth: true },
    {
      name: 'affiliate-referral-link',
      url: `${BASE}/affiliate/marketing/referral-link`,
      auth: true,
    },
    { name: 'affiliate-verification', url: `${BASE}/affiliate/verification`, auth: true },
    { name: 'affiliate-commissions', url: `${BASE}/affiliate/commissions`, auth: true },
    { name: 'affiliate-withdrawal', url: `${BASE}/affiliate/withdrawal`, auth: true },
  ],
})

await browser.close()
console.log('Screenshots saved to', OUT)
