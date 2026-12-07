import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const SECTION_IDS = [
  'home',
  'about',
  'services',
  'skills',
  'experience',
  'projects',
  'education',
  'insights',
  'contact',
]

const PROJECT_SLUGS = [
  'school-van-tracking',
  'resume-maker',
  'room-booking',
  'ecommerce-platform',
  'saas-dashboard',
]

test.describe('Portfolio Hybrid Architecture, SEO, A11y & Responsive Overflow', () => {
  test('renders all 9 sections, passes WCAG AA axe scan, and has zero horizontal overflow', async ({
    page,
  }) => {
    await page.goto('/')

    for (const id of SECTION_IDS) {
      await expect(page.locator(`#${id}`)).toBeAttached()
    }

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }))
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth)

    const axeResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()

    const seriousOrCritical = axeResults.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious',
    )
    expect(seriousOrCritical).toEqual([])
  })

  test('validates all 5 project routes, lightbox modal, sequence nav, and zero overflow', async ({
    page,
  }) => {
    for (const slug of PROJECT_SLUGS) {
      await page.goto(`/projects/${slug}`)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }))
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth)
    }

    // Test lightbox + next project + back to portfolio on first project
    await page.goto('/projects/school-van-tracking')
    await page.getByRole('button', { name: /full-screen preview/i }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeHidden()

    await page.getByRole('link', { name: /next project/i }).click()
    await expect(page).toHaveURL(/\/projects\/resume-maker/)

    await page.getByRole('link', { name: /back to portfolio/i }).first().click()
    await expect(page).toHaveURL(/\/#projects/)
  })

  test('renders /resume cleanly, passes axe scan, and never serves fake HTML as PDF', async ({
    page,
    request,
  }) => {
    await page.goto('/resume')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Curriculum Vitae')

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }))
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth)

    const apiRes = await request.get('/api/resume')
    const contentType = apiRes.headers()['content-type'] ?? ''
    if (apiRes.status() === 200) {
      expect(contentType).toContain('application/pdf')
    } else {
      expect(apiRes.status()).toBe(404)
      expect(contentType).toContain('application/json')
    }
  })

  test('persists theme preference across page reloads', async ({ page }) => {
    await page.goto('/')
    const darkBtn = page.getByRole('button', { name: /switch to dark theme/i }).first()
    if (await darkBtn.isVisible()) {
      await darkBtn.click()
      await expect(page.locator('html')).toHaveClass(/dark/)
      await page.reload()
      await expect(page.locator('html')).toHaveClass(/dark/)
    }
  })

  test('supports Ctrl+K command palette and mobile drawer navigation', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Control+k')
    await expect(page.getByRole('dialog', { name: /command palette/i })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog', { name: /command palette/i })).toBeHidden()

    const mobileMenuBtn = page.getByRole('button', { name: /open navigation menu/i })
    if (await mobileMenuBtn.isVisible()) {
      await mobileMenuBtn.click()
      await expect(page.getByRole('dialog', { name: /mobile navigation/i })).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(page.getByRole('dialog', { name: /mobile navigation/i })).toBeHidden()
    }
  })

  test('renders technical insight MDX route and SEO metadata routes cleanly', async ({
    page,
    request,
  }) => {
    await page.goto('/insights/clean-architecture-flutter-mvvm')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Clean Architecture')

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }))
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth)

    const [healthRes, sitemapRes, robotsRes] = await Promise.all([
      request.get('/api/health'),
      request.get('/sitemap.xml'),
      request.get('/robots.txt'),
    ])
    expect(healthRes.status()).toBe(200)
    expect(sitemapRes.status()).toBe(200)
    expect(robotsRes.status()).toBe(200)
  })

  test('respects prefers-reduced-motion without hiding content or breaking navigation', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('#projects')).toBeAttached()
  })
})
