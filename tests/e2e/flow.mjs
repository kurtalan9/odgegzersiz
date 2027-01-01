// Uçtan uca test: üretim derlemesini geçici klasöre alır, sunar ve 18 alıştırmayı baştan sona yapar.
// Kullanım: npm run e2e -- [ekran görüntüsü klasörü] [akış,akış]. Bilgisayardaki Chrome'u kullanır. Akışlar ayrı oturumlarda aynı anda koşar.
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import { build, preview } from 'vite'

const shots = process.argv[2]
const only = process.argv[3]?.split(',')
const LIMIT_MS = 60_000
const outDir = mkdtempSync(join(tmpdir(), 'odg-e2e-'))
await build({ logLevel: 'error', build: { outDir, emptyOutDir: true } })
const server = await preview({ logLevel: 'error', build: { outDir }, preview: { host: '127.0.0.1', port: 0 } })
const base = server.resolvedUrls.local[0]
const PHONE = { viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
const errors = []
const check = (ok, name) => { console.log(`${ok ? 'ok  ' : 'HATA'} ${name}`); if (!ok) process.exitCode = 1 }
const browser = await chromium.launch({ channel: 'chrome', headless: true })

async function open(options = PHONE, { clock = false, legacy } = {}) {
  const context = await browser.newContext({ locale: 'tr-TR', ...options })
  if (legacy) await context.addInitScript((raw) => localStorage.setItem('odg_egzersizleri_v1', raw), legacy)
  const page = await context.newPage()
  page.setDefaultTimeout(8000)
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('ERR_INTERNET_DISCONNECTED')) errors.push(m.text()) })
  if (clock) await page.clock.install()
  const go = async (path) => { await page.goto(`${base}#${path}`); await page.waitForSelector('main') }
  const shot = async (name) => { if (shots) await page.screenshot({ path: join(shots, `${name}.png`) }) }
  const fits = async (name) => check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${name}: yatay taşma yok`)
  const tap = (name, exact = false) => page.getByRole('button', { name, exact }).first().click()
  const start = async (kind) => { await go('/'); await go(`/calis/${kind}`); await tap('Başla', true) }
  const finished = async (kind) => { const ok = await page.getByRole('heading', { name: 'Tamam.' }).waitFor().then(() => true, () => false); check(ok, `${kind}: sonuna kadar yapılır`); await shot(`x-${kind}-son`) }
  return { context, page, go, shot, fits, tap, start, finished }
}
/** Soruların hepsine ilk şıkla yanıt verir. */
async function answerAll({ page, tap }) {
  for (let i = 0; i < 3; i++) { await page.locator('.choice').first().click(); await tap('Devam') }
}

async function pages() {
  const s = await open()
  for (const [path, name] of [['/', 'bugun'], ['/diksiyon', 'diksiyon'], ['/goz', 'goz'], ['/okuma', 'okuma'], ['/tekrar', 'tekrar'], ['/profil', 'profil']]) {
    await s.go(path); await s.page.waitForSelector('h2'); await s.shot(`p-${name}`); await s.fits(name)
  }
  await s.tap('Açık')
  await s.page.waitForSelector('html[data-theme=light]')
  await s.tap('Büyük')
  await s.tap('25 dk')
  await s.go('/'); await s.page.waitForSelector('h2'); await s.shot('p-acik'); await s.fits('açık tema, 25 dakika')
  check((await s.page.locator('ol[aria-label="Bugünün adımları"] li').count()) >= 8, 'program 25 dakikaya uzar')
  const small = await open({ ...PHONE, viewport: { width: 320, height: 568 } })
  for (const path of ['/', '/okuma', '/profil', '/calis/twister']) { await small.go(path); await small.page.waitForTimeout(200); await small.fits(`320 px ${path}`) }
  const wide = await open({ viewport: { width: 1280, height: 800 } })
  await wide.go('/'); await wide.page.waitForSelector('h2'); await wide.shot('t-bugun'); await wide.fits('tablet')
}
async function drills() {
  const s = await open()
  const { page, tap } = s
  for (const kind of ['pron', 'stress']) {
    await s.start(kind)
    await s.shot(`x-${kind}`); await s.fits(kind)
    // İlk şık seçilir; yanlışsa doğrusu öğrenilir ve madde geri geldiğinde o seçilir.
    // Son madde iki kez daha bilerek yanlış yapılır: kart yeniden açılmalı, kilitlenmemeli.
    const known = new Map()
    let lastMisses = 0
    for (let guard = 0; guard < 30 && (await page.locator('.choice').count()); guard++) {
      const key = (await page.locator('.choice').allInnerTexts()).join() + (await page.getByText('Anlamı:').allInnerTexts()).join()
      const right = known.get(key)
      const isMissing = right !== undefined && lastMisses < 2 && (await page.getByText('Kalan 1', { exact: true }).count()) > 0
      if (isMissing) lastMisses += 1
      await page.locator('.choice').nth(isMissing ? (right === 0 ? 1 : 0) : right ?? 0).click()
      known.set(key, await page.locator('.choice').evaluateAll((all) => all.findIndex((x) => x.dataset.state === 'right')))
      await tap('Söyledim'); await page.waitForTimeout(30)
    }
    await s.finished(kind)
  }
  await s.start('linking')
  for (let guard = 0; guard < 30 && (await page.getByText('Kalan').count()); guard++) {
    const gaps = page.locator('p.say button')
    const names = await gaps.evaluateAll((all) => all.map((b) => b.getAttribute('aria-label')))
    for (const [i, name] of names.entries()) {
      const [, a, b] = /^(.*) ile (.*) arası$/.exec(name)
      if (/[bcçdfgğhjklmnprsştvyz]$/i.test(a) && /^[aeıioöuüAEIİOÖUÜ]/.test(b)) await gaps.nth(i).click()
    }
    if (guard === 0) { await s.shot('x-linking'); await s.fits('ulama') }
    await tap('Kontrol et'); await tap('Söyledim'); await page.waitForTimeout(30)
  }
  await s.finished('linking')
  check((await page.getByText('5 cümle içinde 5 tanesi').count()) === 1, 'ulama: kurala göre yanıt doğru sayılır')
  await s.start('twister'); await s.shot('x-twister')
  check(!/Kaydet|Başlat|Söyledim/i.test(await page.locator('main').innerText()), 'tekerleme: kayıt ve süre yok')
  const first = await page.locator('.twister').innerText()
  await tap('Okudum')
  check((await page.locator('.twister').innerText()) !== first, 'tekerleme: Okudum sıradakine geçer')
  await tap('Zorlandım'); for (let i = 2; i < 10; i++) await tap('Okudum')
  await s.finished('twister')
  await s.go('/tekrar')
  check(await page.getByText('Zorlandıkların').first().waitFor().then(() => true, () => false), 'zorlanılan madde tekrar listesinde')
}
async function voice() {
  const s = await open(PHONE)
  const { page, tap } = s
  await s.start('prosody'); await s.fits('tonlama')
  await s.shot('x-prosody')
  for (const box of await page.getByRole('checkbox').all()) await box.check()
  await tap('Bitir', true); await s.finished('prosody')
  await s.start('speech'); await s.shot('x-speech'); await tap('Hazırım'); await tap('Konuşmam bitti'); await tap('Bitir', true); await s.finished('speech')
}
async function reading() {
  const s = await open(PHONE, { clock: true })
  const { page, tap } = s
  await s.start('timed'); await tap('Süreyi başlat'); await tap('Okudum')
  check(await page.getByText('Ölçüm sayılmadı').waitFor().then(() => true, () => false), 'okunmadan geçilen ölçüm sayılmaz')
  for (let i = 0; i < 2; i++) {
    if (i > 0) await s.start('timed')
    await tap('Süreyi başlat'); await s.shot('x-timed'); await s.fits('ölçümlü okuma')
    await page.clock.runFor(45_000); await tap('Okudum'); await answerAll(s); await s.finished('timed')
  }
  await s.go('/okuma')
  check(await page.locator('svg[role=img]').waitFor().then(() => true, () => false), 'gelişim çizgisi çizilir'); await s.shot('p-okuma-dolu')
  for (const [kind, button] of [['pacer', 'Ritmi başlat'], ['rsvp', 'Akışı başlat']]) {
    await s.start(kind); await tap(button); await page.clock.runFor(5000); await s.shot(`x-${kind}`); await s.fits(kind)
    // Sahte saat her adımda tek grup ilerletir; sonraki zamanlayıcı ekran yenilenince kurulur.
    for (let i = 0; i < 400 && !(await page.getByRole('button', { name: 'Devam' }).count()); i++) await page.clock.runFor(1500)
    await tap('Devam'); await answerAll(s); await s.finished(kind)
  }
  await s.start('repeated')
  for (let i = 0; i < 3; i++) { await tap('Turu başlat'); await page.clock.runFor(40_000 - i * 5000); await tap('Turu bitir') }
  await s.shot('x-repeated'); await tap('Bitir', true); await s.finished('repeated')
  await s.start('scan'); await s.shot('x-scan'); await s.fits('göz gezdirme')
  for (let i = 0; i < 5; i++) {
    const target = await page.locator('p[role=status] strong').innerText()
    await page.evaluate((t) => { [...document.querySelectorAll('p.reading button')].find((b) => b.textContent.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').toLocaleLowerCase('tr') === t).click() }, target)
    await page.clock.runFor(100)
  }
  await s.finished('scan')
  await s.go('/metnim'); await page.locator('textarea').fill('Bu benim yapıştırdığım kısa bir deneme metni.'); await tap('Oku', true); await tap('Ritmi başlat'); for (let i = 0; i < 10; i++) await page.clock.runFor(1500)
  await tap('Devam')
  check(await page.locator('textarea').waitFor().then(() => true, () => false), 'kendi metni okunur')
}
async function timers() {
  const s = await open(PHONE, { clock: true })
  const { page, tap } = s
  await s.start('breath'); await page.locator('.choice').first().click(); await page.clock.runFor(3000); await s.shot('x-breath'); await page.clock.runFor(90_000)
  await tap('Devam'); await tap('Başlat', true); await page.clock.runFor(12_000); await tap('Durdur'); await tap('Bitir', true); await s.finished('breath')
  await s.start('warmup'); await s.shot('x-warmup')
  for (let i = 0; i < 9; i++) await page.clock.runFor(15_500)
  await tap('Bitir', true); await s.finished('warmup')
  await s.start('syllables'); await tap('Metronomu başlat'); await page.clock.runFor(2000); await s.shot('x-syllables'); await s.fits('hece')
  for (let i = 0; i < 8 && (await page.getByText(/^Dizi/).count()); i++) await page.getByRole('button', { name: /Sonraki dizi|Bitir/ }).click()
  await s.finished('syllables')
  await s.start('schulte'); await s.shot('x-schulte'); await s.fits('schulte')
  for (let r = 0; r < 2; r++) for (let n = 1; n <= 16; n++) await page.getByRole('button', { name: String(n), exact: true }).click()
  await s.finished('schulte')
  await s.start('span')
  for (let i = 0; i < 10; i++) { await tap('Göster'); await page.clock.runFor(900); if (i === 0) await s.shot('x-span'); await page.clock.runFor(1200); await page.locator('.choice').first().click(); await tap('Devam') }
  await s.finished('span')
  await s.start('saccade'); await page.clock.runFor(500); await s.shot('x-saccade'); for (let i = 0; i < 45; i++) await page.clock.runFor(1000)
  await page.locator('.choice').first().click(); await s.finished('saccade')
}
async function eyes() {
  const s = await open(PHONE, { clock: true })
  const { page } = s
  const covers = async (selector, name) => {
    const box = await page.locator(selector).boundingBox()
    check(box.width >= 340 && box.height >= 700, `${name}: bütün ekranı kullanır (${Math.round(box.width)}×${Math.round(box.height)})`)
  }
  await s.start('eyes'); await s.shot('x-eyes-giris')
  await page.clock.runFor(4500); await covers('[data-testid=eye-field]', 'göz turu')
  const seen = []
  for (let i = 0; i < 9; i++) { await page.clock.runFor(400); seen.push((await page.locator('[data-testid=eye-dot]').boundingBox()).x) }
  check(Math.max(...seen) - Math.min(...seen) > 250, 'göz turu: nokta kenardan kenara gider'); await s.shot('x-eyes')
  for (let i = 0; i < 400 && !(await page.getByRole('heading', { name: 'Tamam.' }).count()); i++) await page.clock.runFor(2000)
  await s.finished('eyes')
  await s.start('schulte'); await covers('[data-testid=schulte]', 'schulte')
  const wide = await open({ ...PHONE, viewport: { width: 812, height: 375 } })
  await wide.start('schulte'); await wide.shot('y-schulte'); await wide.fits('yatay schulte')
}
async function road() {
  // Telefonun sesi yerine hemen biten sahte ses: sesli kipin kendiliğinden ilerlemesi sınanır.
  const s = await open(PHONE, { clock: true })
  const { page, tap } = s
  await s.context.addInitScript(() => {
    window.said = []
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text } }
    Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [{ lang: 'tr-TR', localService: true }], cancel() {}, speak(u) { window.said.push(u.text); setTimeout(() => u.onend?.(), 500) } } })
  })
  await s.go('/'); await page.getByRole('link', { name: /Yolda/ }).click()
  check((await page.getByText('4-7-8').count()) === 0, 'yolda 4-7-8 nefesi sunulmaz')
  await tap('Sesli yönlendirme'); await page.getByRole('button', { name: /yönlendirme: açık/ }).waitFor(); await s.shot('x-yol-nefes')
  await page.locator('.choice').first().click()
  for (let i = 0; i < 200 && !(await page.locator('.twister').count()); i++) await page.clock.runFor(1000)
  check(await page.locator('.twister').waitFor().then(() => true, () => false), 'yolda nefesten tekerlemeye dokunmadan geçer'); await s.shot('x-yol-tekerleme')
  for (let i = 0; i < 400 && !(await page.getByText('Yol çalışması bitti.').count()); i++) await page.clock.runFor(1000)
  check(await page.getByText('Yol çalışması bitti.').waitFor().then(() => true, () => false), 'sesli kip on tekerlemeyi kendisi ilerletir')
  const said = await page.evaluate(() => window.said)
  check(said.includes('Al') && said.includes('Ver') && new Set(said).size >= 13, 'nefes ve tekerlemeler sesli okunur')
  await s.go('/')
  check((await page.locator('ol li').filter({ hasText: /Nefes, bitti|Tekerleme, bitti/ }).count()) === 2, 'yol çalışması günlük programa sayılır')
}
async function daily() {
  const s = await open(PHONE, { legacy: JSON.stringify({ dailyDone: { '2026-12-20': 3 }, dailyMin: { '2026-12-20': 5 }, twRate: { 1: 'retry' } }) })
  const { page, tap } = s
  await s.go('/'); await page.getByRole('link', { name: /Bugünü başlat/ }).click(); await s.shot('x-giris')
  const total = Number((await page.getByText(/^1 \/ \d+$/).innerText()).split('/')[1])
  await tap('Bu adımı geç'); await page.getByText(`2 / ${total}`).waitFor()
  for (let i = 1; i < total; i++) { await tap('Bu adımı geç'); await page.waitForTimeout(50) }
  check(await page.getByText('Bu kadarı da sayılır').waitFor().then(() => true, () => false), 'günlük akış sonuna ulaşır')
  await s.go('/profil')
  check(await page.getByText('çalışılan gün').locator('..').getByText('1', { exact: true }).waitFor().then(() => true, () => false), 'eski sürümün günü taşındı')
  const [download] = await Promise.all([page.waitForEvent('download'), tap('Yedek indir')])
  const file = await download.path()
  check(JSON.parse(readFileSync(file, 'utf8')).data.results.length === 1, 'yedek veriyi içerir')
  await page.locator('input[type=file]').setInputFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from('{"app":"x"}') })
  check(await page.getByText('yedeği değil').waitFor().then(() => true, () => false), 'yabancı yedek reddedilir')
  await page.locator('input[type=file]').setInputFiles({ name: 'b.json', mimeType: 'application/json', buffer: readFileSync(file) })
  await tap('Yerine yükle'); await page.getByText('Yedek yüklendi.').waitFor()
  const [ics] = await Promise.all([page.waitForEvent('download'), tap('Takvime ekle')])
  check(readFileSync(await ics.path(), 'utf8').includes('RRULE:FREQ=DAILY'), 'takvim hatırlatması iner')
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await page.reload(); await page.waitForSelector('main')
  await s.context.setOffline(true)
  await page.reload()
  check(await page.waitForSelector('main').then(() => true, () => false), 'internetsiz açılır')
}
const flows = { pages, drills, voice, reading, timers, eyes, road, daily }
const timed = async (name, run) => {
  const start = Date.now()
  let timer
  const limit = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(`${LIMIT_MS / 1000} saniyede bitmedi`)), LIMIT_MS) })
  await Promise.race([run(), limit]).finally(() => clearTimeout(timer))
  console.log(`     ${name}: ${((Date.now() - start) / 1000).toFixed(1)} sn`)
}
await Promise.all(Object.entries(flows).filter(([name]) => !only || only.includes(name)).map(([name, run]) => timed(name, run).catch((e) => check(false, `${name} akışı yarıda kaldı: ${e.message.split('\n').slice(0, 4).join(' ')}`))))
check(errors.length === 0, `tarayıcı hatası yok ${[...new Set(errors)].slice(0, 5).join(' | ')}`)
await browser.close()
await server.close()
process.exit()
