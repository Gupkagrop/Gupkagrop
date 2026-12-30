import assert from 'node:assert/strict'
import test from 'node:test'
import { render, summarize } from './activity.mjs'
import { landscape, palette, seasonAt } from './landscape.mjs'

const monday = new Date('2026-01-05T00:00:00Z')
const days = Array.from({ length: 85 }, (_, i) => ({
  date: new Date(+monday + (i - 84) * 86400000).toISOString().slice(0, 10),
  contributionCount: i === 84 ? 100 : 0
}))

test('Сегодняшние вклады исключены до полуночи UTC', () => {
  const empty = summarize(days, monday)
  assert.equal(empty.total, 0)
  assert.equal(empty.longest, 0)
  assert.deepEqual(summarize(days, new Date('2026-01-05T23:59:59Z')), empty)
})

test('Каждые сутки добавляется вчерашний день и исключается самый старый', () => {
  const data = summarize([{ ...days[0], contributionCount: 7 }, ...days.slice(1)], new Date('2026-01-06T00:00Z'))
  assert.equal(data.total, 100)
  assert.equal(data.weeks.at(-1), 100)
  assert.equal(data.active, 1)
  assert.equal(data.end, +monday)
  assert.equal(data.start, +monday - 83 * 86400000)
})

test('Серия продолжается через границу недели', () => {
  const data = summarize(days.map((d, i) => i >= 6 && i <= 8 ? { ...d, contributionCount: 2 } : d), monday)
  assert.deepEqual(data.weeks.slice(0, 2), [2, 4])
  assert.equal(data.total, 6)
  assert.equal(data.active, 3)
  assert.equal(data.longest, 3)
})

test('Неполный календарь не заменяет график нулями', () => {
  assert.throws(() => summarize(days.slice(1), monday), /Нет корректных данных/)
})

test('Сезон меняется по календарю Екатеринбурга', () => {
  const seasons = ['winter', 'spring', 'summer', 'autumn', 'winter']
  for (const [i, month] of ['03', '06', '09', '12'].entries()) {
    const midnight = Date.parse(`2028-${month}-01T00:00:00+05:00`)
    assert.equal(seasonAt(new Date(midnight - 1)), seasons[i])
    assert.equal(seasonAt(new Date(midnight)), seasons[i + 1])
  }
})

test('Для каждого сезона доступны обе темы и статичные версии', () => {
  for (const dark of [true, false]) {
    const banners = new Set()
    for (const season of ['winter', 'spring', 'summer', 'autumn']) {
      const p = palette(season, dark)
      banners.add(landscape(p, false, false))
      for (const footer of [true, false]) {
        assert.match(landscape(p, footer, false), /prefers-reduced-motion/)
        assert.doesNotMatch(landscape(p, footer, true), /animation|@keyframes/)
      }
    }
    assert.equal(banners.size, 4)
  }
})

test('Высоты 12 точек пропорциональны вкладам, включая пустой период', () => {
  const empty = summarize(days, monday)
  const p = palette('winter', true)
  for (const weeks of [empty.weeks, Array.from({ length: 12 }, (_, i) => i * 2)]) {
    for (const mobile of [true, false]) {
      const svg = render({ ...empty, weeks }, p, mobile)
      const values = [...svg.matchAll(/<circle cx="(\d+)" cy="(\d+)"/g)]
        .filter(m => Number(m[1]) >= 445).map(m => Number(m[2]))
      assert.deepEqual(values, weeks.map(n => Math.round(194 - n / Math.max(1, ...weeks) * 101)))
      assert.equal(svg.match(/>\d\d\.\d\d<\/text>/g).length, mobile ? 4 : 6)
    }
  }
})
