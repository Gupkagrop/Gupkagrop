const palettes = {
  winter: ['#9bc7ea','#ffdfcf','#506da2','#294978','#6084a5','#335e7d','#15355b','#0b1c36','#80e4ef','#0b668e'],
  spring: ['#b2ddeb','#ffdfdf','#886694','#3d507d','#739ba6','#3c826f','#24516a','#112c42','#ffbbda','#a23862'],
  summer: ['#80c9f3','#ffe8ac','#3767a5','#235884','#5496a4','#248475','#115069','#08333e','#81efce','#00745d'],
  autumn: ['#e5bfab','#ffe2a5','#95617a','#69445c','#a47469','#af5c2f','#683b47','#321f37','#ffc180','#9b4416']
}

export function seasonAt(now) {
  const local = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Yekaterinburg', month: 'numeric' })
  return ['winter', 'spring', 'summer', 'autumn'][Math.floor(Number(local.format(now)) / 3) % 4]
}

export function palette(season, dark) {
  const [day, dawn, dusk, ridge, rock, hill, shadow, deep, glow, accent] = palettes[season]
  return {
    season, dark, sky: dark ? '#081631' : day, horizon: dark ? dusk : dawn,
    ridge: dark ? ridge : rock, hill: dark ? shadow : hill, shore: dark ? deep : shadow,
    ice: dark ? '#b7dafa' : '#fffaf3', line: dark ? glow : accent,
    water: dark ? '#21456b' : '#91c4d9', ink: dark ? '#f3f8ff' : '#102b45'
  }
}

function forest(start, count, step, base, scale = 1) {
  return Array.from({ length: count }, (_, i) => {
    const x = start + i * step
    const h = Math.round((13 + (i * 13) % 25) * scale)
    return `<use href="#fir" transform="translate(${x} ${Math.round(base(x))}) scale(${h / 40})"/>`
  }).join('\n      ')
}

function weather({ season, dark }) {
  if (season === 'summer') return `<g class="float" fill="none" stroke="${dark ? '#c8e9ff' : '#234c63'}" stroke-width="2">
    <path d="M629 70q9-2 14 5 5-9 13-9M671 45q6-1 10 4 3-7 9-7M602 87q5-1 9 3 2-5 8-6"/></g>`
  if (season === 'autumn') return `<g fill="#fff1db" opacity=".42" class="float">
    <path d="M530 146q90-12 139-3l140 4ZM831 153q71-14 145-2l112 3ZM678 160q102-12 199 0Z"/></g>`
  if (season === 'spring') return ''
  const flakes = Array.from({ length: 68 }, (_, i) =>
    `M${530 + i * 131 % 570} ${i * 67 % 240}h.1`).join('')
  return `<g stroke="white" opacity=".83" stroke-linecap="round" stroke-width="3">
    <g class="fall"><path id="snow" d="${flakes}"/><use href="#snow" y="-240"/></g>
  </g>`
}

function grove({ season, dark }) {
  if (!['spring', 'autumn'].includes(season)) return ''
  const colors = season === 'spring' ? ['#ffb4ca','#ffdfed','#e88fb2'] : ['#ee8739','#ffc55e','#bd5126']
  const trees = [625, 650, 968, 991, 1024, 1055, 1072].map((x, i) => {
    const y = x < 700 ? 158 + (x - 604) / 4 : 240 - (x - 877) * .4
    return `<g transform="translate(${x} ${Math.round(y)}) scale(${.62 + i * .12})">
      <path d="M0 1V-36" stroke="#573649" stroke-width="4"/>
      <path d="M-17-31q-6-12 5-18 6-14 19-7 10 1 11 14 8 14-9 19-20 6-26-8" fill="${colors[i % 3]}"/>
      <path d="M-17-31q-6-12 5-18 6-14 19-7L-3-45Z" fill="${colors[1]}"/>
      <path d="M-14-35l7-9 4 5 7-11 5 6-3 7-12 6Z" fill="${colors[2]}" opacity=".35"/>
      <path d="M-12-47h1m11-6h1m7 13h1m-15 7h1" stroke="${colors[1]}" stroke-width="4" stroke-linecap="round"/>
    </g>`
  })
  return `<g opacity="${dark ? .78 : 1}">${trees.join('\n')}</g>`
}

const motion = `<style>
  @media (prefers-reduced-motion: no-preference) {
    .float {animation: drift 16s ease-in-out infinite alternate}
    .fall {animation: snow 22s linear infinite}
    .glint {animation: shine 4s ease-in-out infinite alternate}
    .wave {animation: wave 7s ease-in-out infinite alternate}
    .delay {animation-delay:-3s}
  }
  @keyframes drift {from{transform:translateX(-22px)}to{transform:translateX(22px)}}
  @keyframes snow {to{transform:translate(-12px,240px)}}
  @keyframes shine {from{opacity:.35}to{opacity:1}}
  @keyframes wave {from{transform:translateX(-6px);opacity:.45}to{transform:translateX(6px);opacity:.95}}
</style>`

function heavens(p, footer) {
  const stars = Array.from({length: 50}, (_, i) => `M${i * 137 % 1080} ${6 + i * 43 % 102}h.1`).join('')
  const aurora = p.dark && p.season === 'winter' ? `<g class="float">
    <path fill="url(#aurora)" d="M-30-10H1120V48C962 4 852 94 750 63S538 29 430 84 81 20-30 70Z"/>
    <path class="glint" fill="url(#aurora)" d="M-30-20H1120V16Q960 82 824 41T535 66L-30 35Z"/>
  </g>` : ''
  const sky = p.dark ? `<g stroke="#f4fbff" stroke-linecap="round">
    <path d="${stars}" stroke-width="1.8"/>
    <path class="glint" stroke-width="3" d="M613 76h.1M727 31h.1M952 68h.1M1042 16h.1M791 89h.1"/>
    <path fill="white" d="M666 36l1 6 6 1-6 1-1 6-1-6-6-1 6-1Z"/>
  </g>` : `<path class="float" fill="#fffffa" opacity=".7" d="M528 95q85-8 108-5l85 5ZM892 69q68-6 79-4l80 4ZM66 49q75-9 89-5l88 5Z"/>`
  return `${aurora}${sky}<g transform="${footer ? 'translate(785 48) scale(.5)' : 'translate(850 91)'}">
    <circle r="149" fill="url(#halo)"/><circle r="${p.dark ? 36 : 52}" fill="${p.dark ? '#effaff' : '#fff9dc'}"/>
  </g>`
}

function water(p, y, x) {
  return `<g transform="translate(0 ${y})">
    <rect width="1080" height="90" fill="${p.water}"/>
    <path d="M0 0H1080L815 5 584 2 278 6Z" fill="${p.horizon}" opacity=".72"/>
    <g transform="translate(${x} 0)" stroke="${p.dark ? '#c2eeff' : '#fff8d5'}" stroke-linecap="round" stroke-width="2">
      <path class="wave" d="M-37 6h64m-43 8h55m-73 7h28m11 10h17m-53 11h49m-127-28h41m137-5h26"/>
      <path class="wave delay" d="M-2 10h55m-108 6h38m27 6h26m-67 6h31m-7 9h43m-108-8h14m-8 21h59"/>
    </g>
  </g>`
}

function banner(p, mobile) {
  const snow = { winter: 1, spring: .65, summer: .14, autumn: .42 }[p.season]
  return `<path fill="${p.ridge}" d="M420 166L586 109 627 124 699 79 741 117 757 113 821 155 862 143 922 108 944 110 996 63 1080 120V179H420Z"/>
    <path fill="${p.ice}" opacity="${snow}" d="M641 115L699 79 741 117 709 99 712 109 693 94 676 110 679 101ZM944 110L996 63 1050 100 1011 83 1015 94 992 76 976 100 978 87Z"/>
    <path fill="${p.hill}" d="M400 167L562 118 618 147 667 132 722 155 743 151 815 174 924 138 964 143 1080 87V179H400Z"/>
    ${water(p, 176, 850)}
    <g fill="${p.shore}">
      <path d="M398 160L603 157 740 192 494 205 398 210ZM877 240L1080 159V240Z"/>
      ${forest(604, 15, 7, x => 161 + (x - 604) * .25)}
      ${forest(911, 22, 8, x => 243 - (x - 877) * .4, 1.4)}
    </g>
    ${grove(p)}${weather(p)}
    <rect width="1080" height="240" fill="url(#veil)"/>
    ${mobile ? `<text x="400" y="79" fill="${p.ink}" font-size="55" font-weight="700">Денис<tspan x="400" dy="56">Лопухов</tspan></text>
    <text x="402" y="189" fill="${p.line}" font-size="34">@Gupkagrop</text>` :
    `<text x="49" y="115" fill="${p.ink}" font-size="61" font-weight="700" letter-spacing="-2">Денис Лопухов</text>
    <text x="52" y="167" fill="${p.line}" font-size="31" letter-spacing="1">@Gupkagrop</text>`}`
}

function footer(p) {
  return `<path fill="${p.ridge}" d="M0 30L85 54 151 23 263 70 333 53 478 91 615 85 711 62 752 75 848 38 890 58 960 21 1080 57V101H0Z"/>
    <path fill="${p.ice}" opacity=".8" d="M111 42L151 23 202 45 159 32 155 38 146 30ZM918 43L960 21 1010 36 970 30 963 36 954 29Z"/>
    <path fill="${p.hill}" d="M0 40L142 73 233 62 395 92 669 99 790 80 905 68 1080 41V103H0Z"/>
    ${water(p, 100, 785)}
    <path fill="${p.ridge}" opacity=".48" d="M0 100H444L263 110 151 139 85 119 0 135ZM645 100H1080V147L958 141 852 119 802 105Z"/>
    <g fill="${p.shore}">
      <path d="M0 66L297 114 0 170ZM1080 64L865 110 1080 155Z"/>
      ${forest(0, 24, 9, x => 69 + x * .16)}
      ${forest(926, 18, 9, x => 68 + (1080 - x) * .21)}
    </g>
    <path class="wave" stroke="${p.ice}" stroke-width="2" d="M301 125h78m-33 10h67m111-16h66m-199 28h89m141-8h43m-205-10h41"/>
    <path class="glint" fill="${p.ice}" d="M567 129l1 6 6 1-6 1-1 6-1-6-6-1 6-1ZM265 120l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z"/>
    <rect x="321" y="29" width="438" height="56" rx="28" fill="${p.dark ? '#0c203c' : '#f7fbff'}" opacity=".96"/>
    <g transform="translate(364 48)" fill="none" stroke="${p.line}" stroke-width="2.4">
      <rect width="27" height="19" rx="3"/><path d="M1 2L13.5 12 26 2"/>
    </g>
    <text x="410" y="65" font-size="24" font-weight="600" fill="${p.ink}">denislopuhov3@gmail.com</text>`
}

export function landscape(p, isFooter, still, mobile = false) {
  const height = isFooter ? 160 : 240
  const width = mobile ? (isFooter ? 600 : 720) : 1080
  const x = mobile ? (isFooter ? 240 : 360) : 0
  const base = p.dark ? '#09142a' : '#f4f9ff'
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${x} 0 ${width} ${height}">
  <title>${isFooter ? 'Написать на denislopuhov3@gmail.com' : 'Денис Лопухов — @Gupkagrop'}</title>
  ${still ? '' : motion}
  <defs>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="${p.sky}"/><stop offset=".7" stop-color="${p.horizon}"/></linearGradient>
    <linearGradient id="aurora" x2="0" y2="1"><stop stop-color="#4879ff" stop-opacity="0"/><stop offset="1" stop-color="#61ffd6" stop-opacity=".46"/></linearGradient>
    <linearGradient id="veil"><stop offset="${mobile && !isFooter ? '.56' : '.43'}" stop-color="${base}"/><stop offset=".65" stop-color="${base}" stop-opacity="0"/></linearGradient>
    <radialGradient id="halo"><stop stop-color="${p.dark ? '#bbf6ff' : '#ffae65'}" stop-opacity=".78"/><stop offset="1" stop-color="${p.horizon}" stop-opacity="0"/></radialGradient>
    <clipPath id="frame"><rect${mobile ? ` x="${x}"` : ''} width="${width}" height="${height}" rx="16"/></clipPath>
    <path id="fir" d="M0-40L-6-22H-3L-9-9H-5L-11 0H11L5-9H9L3-22H6Z"/>
  </defs>
  <g clip-path="url(#frame)" font-family="Segoe UI, Arial, sans-serif">
    <rect width="1080" height="${height}" fill="url(#sky)"/>
    ${heavens(p, isFooter)}
    ${isFooter ? footer(p) : banner(p, mobile)}
  </g>
</svg>\n`.replace(/^ +\n/gm, '')
}
