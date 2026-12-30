import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const day = 86400000
const iso = time => new Date(time).toISOString().slice(0, 10)

export function summarize(days, now) {
  const end = Date.parse(iso(now)) - ((now.getUTCDay() || 7) * day)
  const start = end - 83 * day
  const counts = new Map(days.map(d => [d.date, d.contributionCount]))
  const weeks = Array(12).fill(0)
  let active = 0, streak = 0, longest = 0
  for (let i = 0; i < 84; i++) {
    const date = iso(start + i * day)
    const count = counts.get(date)
    if (!Number.isSafeInteger(count) || count < 0) throw Error('Нет корректных данных за ' + date)
    weeks[Math.floor(i / 7)] += count
    active += Number(count > 0)
    streak = count ? streak + 1 : 0
    longest = Math.max(longest, streak)
  }
  return { start, end, weeks, active, longest, total: weeks.reduce((a, b) => a + b) }
}

function chart({ weeks, start }, ink, line, surface) {
  const max = Math.max(1, ...weeks)
  const points = weeks.map((n, i) => [445 + i * 53, Math.round(200 - n / max * 111)])
  const path = 'M' + points.join(' L')
  const peak = weeks.indexOf(max)
  const labels = points.map(([x, y], i) => {
    const date = iso(start + (i * 7 + 6) * day).slice(5).split('-').reverse().join('.')
    return `<circle cx="${x}" cy="${y}" r="${i === peak ? 6 : 4}" fill="${surface}" stroke="${line}" stroke-width="3"/>
      ${i % 2 ? `<text x="${x}" y="232">${date}</text>` : ''}
      ${i === peak ? `<text x="${x}" y="${y - 16}" font-weight="700" fill="${line}">${max}</text>` : ''}`
  })
  return `<g stroke="${ink}" stroke-opacity=".18" stroke-dasharray="4 6">
    <path d="M445 90H1028M445 145H1028M445 200H1028"/>
  </g>
  <path d="${path} V207 H445Z" fill="url(#area)"/>
  <path d="${path}" fill="none" stroke="${line}" stroke-width="3.5" stroke-linejoin="round"/>
  <g text-anchor="middle" font-size="16" fill="${ink}">${labels.join('\n    ')}</g>`
}

function render(data, night) {
  const [surface, sky, text, ink, line] = night
    ? ['#09142a', '#172f53', '#f3f8ff', '#b5cee8', '#85d7ff']
    : ['#f4f9ff', '#dceefa', '#102b45', '#345775', '#126694']
  const { start, end, total, active, longest } = data
  const date = t => new Date(t).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', timeZone: 'UTC' })
  const period = date(start) + ' — ' + date(end) + ' ' + iso(end).slice(0, 4)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="264" viewBox="0 0 1080 264">
  <title>Активность за 12 недель · ${period}</title>
  <desc>Всего вкладов: ${total}. Активных дней: ${active}. Лучшая серия в днях: ${longest}. По неделям: ${data.weeks.join(', ')}.</desc>
  <defs>
    <linearGradient id="sky" x2="1" y2=".6"><stop stop-color="${surface}"/><stop offset="1" stop-color="${sky}"/></linearGradient>
    <linearGradient id="area" x2="0" y2="1"><stop stop-color="${line}" stop-opacity=".5"/><stop offset="1" stop-color="${line}" stop-opacity=".03"/></linearGradient>
  </defs>
  <rect width="1080" height="264" rx="16" fill="url(#sky)"/>
  <g font-family="Segoe UI, Arial, sans-serif" fill="${text}">
    <text x="44" y="48" font-size="25" font-weight="600">Активность за 12 недель</text>
    <text x="41" y="125" font-size="66" font-weight="700">${total.toLocaleString('ru-RU')}</text>
    <text x="45" y="155" font-size="21" fill="${ink}">Всего вкладов</text>
    <g transform="translate(246 68)">
      <circle cx="66" cy="27" r="18" fill="${night ? '#e5f5ff' : '#ffc386'}"/>
      <path d="M0 65L37 29 60 51 84 33 111 65Z" fill="${night ? '#48618e' : '#789bb6'}"/>
      <path d="M20 46L37 29 52 43 38 37 34 43 33 38Z" fill="#effaff"/>
      <path d="M0 65L23 52 49 61 74 47 111 65Z" fill="${ink}"/>
      <path d="M24 71H89M41 76H67" stroke="${line}" stroke-width="2" stroke-linecap="round"/>
      <path fill="${line}" d="M13 11l1.5 6 6 1.5-6 1.5-1.5 6-1.5-6-6-1.5 6-1.5Z"/>
    </g>
    <text x="45" y="199" font-size="21" fill="${ink}">Активных дней</text>
    <text x="45" y="233" font-size="21" fill="${ink}">Лучшая серия, дней</text>
    <g text-anchor="end" font-size="23" font-weight="600">
      <text x="355" y="199">${active} / 84</text><text x="355" y="233">${longest}</text>
    </g>
    <path stroke="${ink}" opacity=".28" d="M399 33V232"/>
    <text x="445" y="48" font-size="22" font-weight="600">По неделям</text>
    <text x="1030" y="48" text-anchor="end" font-size="20" fill="${ink}">${period}</text>
    ${chart(data, ink, line, surface)}
  </g>
</svg>\n`
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const query = 'query { user(login:"Gupkagrop") { contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } } } }'
  const response = execFileSync('gh', ['api', 'graphql', '-f', 'query=' + query], {
    encoding: 'utf8', timeout: 30000, stdio: ['ignore', 'pipe', 'inherit']
  })
  const { weeks } = JSON.parse(response).data.user.contributionsCollection.contributionCalendar
  const data = summarize(weeks.flatMap(w => w.contributionDays), new Date())
  for (const theme of ['night', 'dawn']) {
    writeFileSync(`assets/activity-${theme}.svg`, render(data, theme === 'night'))
  }
}
