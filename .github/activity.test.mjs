import assert from 'node:assert/strict'
import test from 'node:test'
import { summarize } from './activity.mjs'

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
