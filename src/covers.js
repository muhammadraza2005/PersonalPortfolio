// Animated project covers. They are inline SVGs that loop like GIFs, but stay
// sharp at any size. main.js pauses the ones that are off screen, and holds
// them at `data-still` seconds for visitors who prefer reduced motion.

const GREEN = '#00843d';
const ORANGE = '#ff8a2b';
const LIME = '#c9f24b';
const INK = '#141414';

const svg = (bg, still, body) =>
  `<svg viewBox="0 0 480 298" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-still="${still}"><rect width="480" height="298" fill="${bg}"/>${body}</svg>`;

// Looping attribute animation. `times` are the matching points in the loop, 0 to 1.
const anim = (attr, values, dur, times) =>
  `<animate attributeName="${attr}" values="${values.join(';')}" dur="${dur}s" repeatCount="indefinite"${times ? ` keyTimes="${times.join(';')}"` : ''}/>`;
const move = (type, values, dur, times, ease) =>
  `<animateTransform attributeName="transform" type="${type}" values="${values.join(';')}" dur="${dur}s" repeatCount="indefinite"${times ? ` keyTimes="${times.join(';')}"` : ''}${ease ? ` calcMode="spline" keySplines="${Array(values.length - 1).fill('.4 0 .2 1').join(';')}"` : ''}/>`;

const label = (x, y, w, text, fill = '#fff', color = INK, inner = '') =>
  `<g transform="translate(${x} ${y})"><g>${inner}<rect width="${w}" height="32" rx="16" y="4" fill="${INK}"/><rect width="${w}" height="32" rx="16" fill="${fill}" stroke="${INK}" stroke-width="2"/><text x="${w / 2}" y="21" text-anchor="middle" font-size="13" font-weight="700" fill="${color}">${text}</text></g></g>`;

/* RehabLens: a tracked knee bend, with the angle read out live */
const bend = [0, 78, 78, 0, 0];
const bendT = [0, 0.38, 0.5, 0.88, 1];
export const rehabLens = svg(LIME, 1.7, `
  <g fill="none" stroke="${INK}" stroke-opacity=".1" stroke-width="2"><circle cx="196" cy="160" r="150"/><circle cx="196" cy="160" r="205"/><circle cx="196" cy="160" r="260"/></g>
  <g transform="rotate(-4 196 170)">
    <rect x="104" y="28" width="190" height="330" rx="30" fill="${INK}"/><rect x="112" y="36" width="174" height="314" rx="23" fill="#263033"/>
    <text x="199" y="62" text-anchor="middle" font-size="12" font-weight="650" fill="#fff">Knee bend</text>
    <g font-size="44" font-weight="800" fill="#fff"><text x="126" y="112">1${anim('opacity', [1, 0, 0, 1], 9, [0, 0.334, 0.999, 1]).replace('/>', ' calcMode="discrete"/>')}</text><text x="126" y="112" opacity="0">2${anim('opacity', [0, 1, 0, 0], 9, [0, 0.334, 0.667, 1]).replace('/>', ' calcMode="discrete"/>')}</text><text x="126" y="112" opacity="0">3${anim('opacity', [0, 1, 1], 9, [0, 0.667, 1]).replace('/>', ' calcMode="discrete"/>')}</text></g>
    <text x="127" y="128" font-size="11" fill="#b9c4c2">reps</text>
    <g fill="none" stroke="#4be0b4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="212" cy="104" r="14"/><path d="M212 119v66M212 130l-24 26 6 26M212 130l22 28-4 26"/><path d="M212 185l-8 48 0 50h14" stroke-opacity=".45"/>
      <path d="M212 185l10 46"/>
      <g transform="translate(222 231)"><path d="M0 0v48h13">${move('rotate', bend, 3, bendT, true)}</path></g>
    </g>
    <circle cx="222" cy="231" r="11" fill="${ORANGE}" fill-opacity=".35">${anim('r', [11, 19, 11], 1.5)}</circle><circle cx="222" cy="231" r="7" fill="${ORANGE}"/><g fill="#4be0b4"><circle cx="212" cy="185" r="5"/><circle cx="212" cy="130" r="5"/></g>
  </g>
  ${label(312, 62, 126, 'Clear view ✓', '#fff')}
  <g transform="translate(374 196)"><circle r="54" cy="5" fill="${INK}"/><circle r="54" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M-36 14A38 38 0 1 1 36 14" fill="none" stroke="#e3e3dd" stroke-width="9" stroke-linecap="round"/><path d="M-36 14A38 38 0 1 1 36 14" pathLength="100" fill="none" stroke="${GREEN}" stroke-width="9" stroke-linecap="round" stroke-dasharray="4 120">${anim('stroke-dasharray', ['4 120', '86 120', '86 120', '4 120', '4 120'], 3, bendT)}</path><text y="6" text-anchor="middle" font-size="17" font-weight="800" fill="${INK}">Angle</text></g>`);

/* xgScout: agents pick a player, then the report card fills in */
const players = [[84, 78], [66, 150], [88, 224], [142, 112], [136, 190], [196, 70], [204, 152], [192, 232], [250, 110], [252, 200]];
const picks = [[142, 112], [204, 152], [192, 232], [142, 112]];
const radar = (r) => r.map((v, i) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2; return `${(Math.cos(a) * v).toFixed(1)},${(Math.sin(a) * v).toFixed(1)}`; }).join(' ');
const shapes = [[40, 28, 44, 30, 36, 22], [24, 44, 30, 46, 26, 38], [46, 38, 22, 26, 44, 42], [40, 28, 44, 30, 36, 22]].map(radar);
const hop = [0, 0.27, 0.33, 0.6, 0.67, 0.94, 1];
const twice = (v) => [v[0], v[0], v[1], v[1], v[2], v[2], v[3]];
export const xgScout = svg(GREEN, 0.5, `
  <g fill="#fff" fill-opacity=".055"><path d="M24 0h52v298H24zM128 0h52v298h-52zM232 0h52v298h-52z"/></g>
  <g fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2"><path d="M24 24h432v250H24zM240 24v250M24 88h58v122H24"/><circle cx="240" cy="149" r="44"/></g>
  <path fill="none" stroke="${LIME}" stroke-width="2.5" stroke-dasharray="6 7" d="M84 78 142 112 204 152 192 232 136 190">${anim('stroke-dashoffset', [26, 0], 1.2)}</path>
  <g stroke="${INK}" stroke-width="2">${players.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="${i % 3 === 2 ? ORANGE : '#fff'}">${move('translate', ['0 0', `${(i % 3) * 5 - 5} ${(i % 2) * 8 - 4}`, `${4 - (i % 2) * 8} ${(i % 3) * 4 - 4}`, '0 0'], 4 + (i % 4), null, true)}</circle>`).join('')}</g>
  <g fill="none" stroke="${LIME}" stroke-width="4"><g>${move('translate', twice(picks).map((p) => p.join(' ')), 6, hop, true)}<circle r="19">${anim('r', [17, 23, 17], 1.4)}</circle><path d="M0-32v9M0 32v-9M-32 0h9M32 0h-9"/></g></g>
  <g transform="rotate(3 372 150)"><rect x="284" y="40" width="172" height="226" rx="20" fill="${INK}"/><rect x="284" y="34" width="172" height="226" rx="20" fill="#fff" stroke="${INK}" stroke-width="2"/>
    <text x="302" y="62" font-size="16" font-weight="800" fill="${INK}">Scout report</text>
    <g transform="translate(370 130)"><g fill="none" stroke="#d8d8d2" stroke-width="1.5"><polygon points="${radar([50, 50, 50, 50, 50, 50])}"/><polygon points="${radar([33, 33, 33, 33, 33, 33])}"/><polygon points="${radar([17, 17, 17, 17, 17, 17])}"/></g><polygon points="${shapes[0]}" fill="${GREEN}" fill-opacity=".3" stroke="${GREEN}" stroke-width="3" stroke-linejoin="round">${anim('points', twice(shapes), 6, hop)}</polygon></g>
    ${['Tactical fit', 'Market risk'].map((t, i) => `<g transform="translate(302 ${206 + i * 26})"><text y="4" font-size="12" font-weight="650" fill="${INK}">${t}</text><rect x="78" y="-5" width="58" height="9" rx="4.5" fill="#e6e6e0"/><rect x="78" y="-5" width="${i ? 22 : 48}" height="9" rx="4.5" fill="${i ? ORANGE : GREEN}">${anim('width', twice(i ? [22, 34, 16, 22] : [48, 38, 52, 48]), 6, hop)}</rect></g>`).join('')}
  </g>`);

/* AutoGuardian: the real app screens, scrolling slowly */
export const autoGuardian = `<div class="ag"><div class="ag-phone"><img src="/img/autoguardian.webp" alt="AutoGuardian vehicle enrolment screen" loading="lazy" decoding="async"></div><div class="ag-phone"><img src="/img/autoguardian-check.webp" alt="AutoGuardian vehicle check screen" loading="lazy" decoding="async"></div><svg class="ag-badge" viewBox="0 0 80 92" aria-hidden="true"><path d="M40 7 74 19v26c0 22-14 35-34 44C20 80 6 67 6 45V19z" fill="${INK}"/><path d="M40 3 74 15v26c0 22-14 35-34 44C20 76 6 63 6 41V15z" fill="${LIME}" stroke="${INK}" stroke-width="3"/><path d="m25 43 11 11 20-22" pathLength="100" stroke-dasharray="100" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;

/* NO CAPS: a floating cap that changes colour with the swatches */
const capColours = [ORANGE, ORANGE, LIME, LIME, '#f4f4f1', '#f4f4f1', ORANGE];
const capT = [0, 0.28, 0.33, 0.61, 0.66, 0.95, 1];
export const noCaps = svg(INK, 0.5, `
  <g font-size="112" font-weight="800" letter-spacing="-6" fill="#fff" fill-opacity=".11"><text y="108">NO CAPS NO CAPS NO CAPS${move('translate', ['0 0', '-492 0'], 14)}</text><text y="214" x="-492">NO CAPS NO CAPS NO CAPS${move('translate', ['0 0', '492 0'], 14)}</text><text y="320">NO CAPS NO CAPS NO CAPS${move('translate', ['0 0', '-492 0'], 14)}</text></g>
  <ellipse cx="236" cy="246" rx="120" ry="11" fill="#000" fill-opacity=".55">${anim('rx', [120, 98, 120], 3.4)}</ellipse>
  <g><g transform="rotate(-7 240 150)">
    <path d="M124 186C116 106 164 58 232 58c70 0 112 48 114 122-66 22-152 26-222 6z" fill="${ORANGE}" stroke="#000" stroke-width="3">${anim('fill', capColours, 7.5, capT)}</path>
    <path d="M232 58c-34 32-46 78-44 138M232 58c42 30 60 76 60 134" fill="none" stroke="#000" stroke-opacity=".38" stroke-width="2.5" stroke-dasharray="6 4"/>
    <path d="M330 118c12 18 16 40 16 62-66 22-152 26-222 6-1-10-1-20 1-30 62 18 146 10 205-38z" fill="#000" fill-opacity=".13"/>
    <path d="M262 192c30-2 58-6 84-14 44-2 84 12 92 34 3 9-6 13-18 11-54-10-104-10-158-31z" fill="${ORANGE}" stroke="#000" stroke-width="3" stroke-linejoin="round">${anim('fill', capColours, 7.5, capT)}</path>
    <path d="M276 193c52 12 98 10 152 22" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="2" stroke-dasharray="6 4"/><ellipse cx="232" cy="57" rx="11" ry="6" fill="${INK}" stroke="#000" stroke-width="2"/>
    <rect x="214" y="112" width="56" height="42" rx="9" fill="${INK}"/><text x="242" y="141" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">NC</text>
  </g>${move('translate', ['0 0', '0 -13', '0 0'], 3.4, null, true)}</g>
  <g transform="translate(34 254)">${[ORANGE, LIME, '#f4f4f1'].map((c, i) => `<circle cx="${i * 34}" r="10" fill="${c}"/>`).join('')}<circle r="15" fill="none" stroke="#fff" stroke-width="2.5">${anim('cx', [0, 0, 34, 34, 68, 68, 0], 7.5, capT)}</circle></g>`);

/* Dental caries: scan, detect, then outline */
const tooth = (x, y, w, up, i) => {
  const s = up ? -1 : 1;
  const h = 30 + (i % 3) * 2;
  const r = 44 + (i % 2) * 8;
  return `<path d="M${x - w / 2} ${y}q0 ${-s * h * 0.55} ${w * 0.22} ${-s * h * 0.55}h${w * 0.56}q${w * 0.22} 0 ${w * 0.22} ${s * h * 0.55}l${-w * 0.12} ${s * h * 0.5}q${-w * 0.12} ${s * r * 0.7} ${-w * 0.26} ${s * r}q${-w * 0.12} ${s * 5} ${-w * 0.24} 0q${-w * 0.14} ${-s * r * 0.3} ${-w * 0.26} ${-s * r}z" fill="url(#tooth${up ? 'U' : 'L'})" stroke="#e9fff4" stroke-opacity=".35"/><path d="M${x} ${y + s * 4}v${s * (h * 0.4 + r * 0.7)}" stroke="#0a1611" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>`;
};
const arch = (up) => Array.from({ length: 13 }, (_, i) => { const x = 36 + i * 34; const c = ((x - 240) / 204) ** 2; return tooth(x, (up ? 128 : 174) - c * 30, 29, up, i); }).join('');
const scanT = [0, 0.34, 1];
export const dental = svg('#07110d', 4.6, `
  <defs><linearGradient id="toothU" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#f3fff9"/><stop offset=".5" stop-color="#a9beb4"/><stop offset="1" stop-color="#46584f"/></linearGradient><linearGradient id="toothL" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f3fff9"/><stop offset=".5" stop-color="#a9beb4"/><stop offset="1" stop-color="#46584f"/></linearGradient><radialGradient id="jaw"><stop stop-color="#53685d"/><stop offset=".65" stop-color="#26352d"/><stop offset="1" stop-color="#07110d"/></radialGradient><linearGradient id="beam"><stop stop-color="${LIME}" stop-opacity="0"/><stop offset="1" stop-color="${LIME}" stop-opacity=".45"/></linearGradient></defs>
  <ellipse cx="240" cy="140" rx="290" ry="158" fill="url(#jaw)"/>${arch(true)}${arch(false)}
  <path d="M299 118c7-6 18-3 19 5 1 9-9 15-17 12-7-3-8-12-2-17z" fill="#0a1611" fill-opacity=".85"/>
  <path d="M296 114c10-9 25-5 26 7 1 13-13 21-24 17-10-4-11-17-2-24z" fill="${ORANGE}" fill-opacity=".8" stroke="${ORANGE}" stroke-width="3">${anim('opacity', [0, 0, 1, 1, 0], 7, [0, 0.52, 0.6, 0.94, 1])}</path>
  <rect x="284" y="62" width="48" height="88" rx="5" pathLength="100" fill="none" stroke="${LIME}" stroke-width="3.5" stroke-dasharray="100 100">${anim('stroke-dashoffset', [100, 100, 0, 0, 100], 7, [0, 0.3, 0.44, 0.94, 1])}</rect>
  <g><path d="M-90 0h90v298h-90z" fill="url(#beam)"/><path d="M0 0v298" stroke="${LIME}" stroke-width="3"/>${move('translate', ['-10 0', '580 0', '580 0'], 7, scanT)}</g>
  <g>${label(236, 20, 116, '1 · YOLOv8', LIME)}${anim('opacity', [0, 0, 1, 1, 0], 7, [0, 0.36, 0.44, 0.94, 1])}</g><g>${label(362, 20, 98, '2 · U-Net', ORANGE)}${anim('opacity', [0, 0, 1, 1, 0], 7, [0, 0.54, 0.62, 0.94, 1])}</g>`);

/* Swift Response: help travels across the map to an incident */
const route = 'M92 236 C130 214 150 226 178 196 S214 150 262 152 S340 128 372 86';
export const swift = svg('#e3f4e7', 2.6, `
  <path d="M-10 190C60 160 90 200 150 150S250 60 330 40 430 20 500-20V-60H-10z" fill="#cfead6"/><path d="M300 310c20-60 70-60 90-110s50-60 100-70v190z" fill="#a9dcc9"/>
  <g fill="#fff" stroke="#c4dfcb" stroke-width="2">${[[24, 24, 60, 38], [98, 20, 44, 48], [26, 78, 42, 50], [84, 86, 54, 34], [168, 24, 60, 40], [170, 82, 40, 44], [244, 30, 48, 52], [244, 184, 46, 40], [30, 150, 48, 34], [200, 236, 56, 38], [130, 250, 50, 30], [308, 166, 40, 34], [400, 26, 52, 32], [410, 120, 46, 40]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>`).join('')}</g>
  <path d="${route}" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="${route}" fill="none" stroke="${GREEN}" stroke-opacity=".3" stroke-width="6" stroke-linecap="round"/>
  <path d="${route}" pathLength="100" fill="none" stroke="${GREEN}" stroke-width="6" stroke-linecap="round" stroke-dasharray="100 100">${anim('stroke-dashoffset', [100, 0, 0], 5, [0, 0.76, 1])}</path>
  <g fill="none" stroke="${ORANGE}" stroke-width="4">${[0, 0.7, 1.4].map((b) => `<circle cx="372" cy="86" r="10" opacity="0"><animate attributeName="r" values="10;58" dur="2.1s" begin="${-b}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="2.1s" begin="${-b}s" repeatCount="indefinite"/></circle>`).join('')}</g>
  <g transform="translate(372 86)"><path d="M0 4c-26-30-31-40-31-54a31 31 0 0 1 62 0c0 14-5 24-31 54z" fill="${ORANGE}" stroke="${INK}" stroke-width="3"/><path d="M0-68v20M0-39v2" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>
  <g transform="translate(92 236)"><circle r="21" cy="4" fill="${INK}"/><circle r="21" fill="${GREEN}" stroke="${INK}" stroke-width="3"/><path d="M0-10v20M-10 0h20" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>
  <g><g transform="translate(-25 -17)"><rect width="50" height="31" y="4" rx="8" fill="${INK}"/><rect width="50" height="30" rx="8" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M35 5h9l4 10H35z" fill="${INK}"/><path d="M17 7v16M9 15h16" stroke="${ORANGE}" stroke-width="5"/><rect x="20" y="-6" width="12" height="7" rx="3" fill="${ORANGE}" stroke="${INK}" stroke-width="2">${anim('fill', [ORANGE, '#fff', ORANGE], 0.5)}</rect><circle cx="13" cy="31" r="6" fill="${INK}"/><circle cx="38" cy="31" r="6" fill="${INK}"/></g><animateMotion path="${route}" dur="5s" keyPoints="0;1;1" keyTimes="0;.76;1" calcMode="linear" repeatCount="indefinite"/></g>
  ${label(276, 240, 142, 'Help on the way', LIME)}`);

/* YOLO: a real annotated frame with the same scan bar as the demo above */
export const yolo = `<div class="yolo-cover"><img src="/img/yolo.webp" alt="Broadcast frame with players, referees and ball labelled" width="960" height="600" loading="lazy" decoding="async"><i class="scan" aria-hidden="true"></i></div>`;

/* F1 3D UI: a car at speed, with interface hotspots */
const wheel = (x) => `<g transform="translate(${x} 208)"><circle r="33" fill="#0b0b0b" stroke="#3a3a3a" stroke-width="2"/><circle r="25" fill="none" stroke="${LIME}" stroke-width="2.5" stroke-dasharray="52 27">${move('rotate', [0, 360], 0.7)}</circle><circle r="18" fill="#2b2b2b"/><g stroke="#a8a8a8" stroke-width="3.5"><path d="M0-16V16M-16 0H16M-11-11 11 11M11-11-11 11"/>${move('rotate', [0, 360], 0.7)}</g><circle r="5" fill="${ORANGE}"/></g>`;
const spot = (x, y, tx, ty, text, w, delay) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="#fff" stroke-width="1.5" stroke-opacity=".7"/><circle cx="${x}" cy="${y}" r="5" fill="${LIME}"/><circle cx="${x}" cy="${y}" fill="none" stroke="${LIME}" stroke-width="2" r="6"><animate attributeName="r" values="6;18" dur="1.8s" begin="${-delay}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.8s" begin="${-delay}s" repeatCount="indefinite"/></circle>${label(tx - w / 2, ty - 32, w, text)}`;
export const f1 = svg('#17181a', 0.3, `
  <defs><linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#303236"/><stop offset="1" stop-color="#121314"/></linearGradient><linearGradient id="paint" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffb06b"/><stop offset=".45" stop-color="${ORANGE}"/><stop offset="1" stop-color="#d8620c"/></linearGradient></defs>
  <g stroke="#fff" stroke-opacity=".08"><path d="M0 40h480M0 80h480M0 120h480M0 160h480"/><g>${Array.from({ length: 15 }, (_, i) => `<path d="M${i * 40} 0v200"/>`).join('')}${move('translate', ['0 0', '-40 0'], 0.9)}</g></g>
  <path d="M0 200h480v98H0z" fill="url(#floor)"/>
  <g><path d="${Array.from({ length: 14 }, (_, i) => `M${i * 48} 200h24v9h-24z`).join('')}" fill="${ORANGE}"/><path d="${Array.from({ length: 14 }, (_, i) => `M${i * 48 + 24} 200h24v9h-24z`).join('')}" fill="#fff"/>${move('translate', ['0 0', '-48 0'], 0.22)}</g>
  <g fill="#fff" fill-opacity=".5"><path d="${Array.from({ length: 7 }, (_, i) => `M${i * 120} 270h62v5h-62z`).join('')}"/>${move('translate', ['0 0', '-120 0'], 0.36)}</g>
  <g stroke="#fff" stroke-linecap="round" stroke-width="3">${[[64, 0.8, 0], [104, 0.6, 0.3], [138, 0.7, 0.5], [176, 0.5, 0.1]].map(([y, d, b]) => `<path d="M0 ${y}h70" stroke-opacity=".35"><animateTransform attributeName="transform" type="translate" values="520 0;-120 0" dur="${d}s" begin="${-b}s" repeatCount="indefinite"/></path>`).join('')}</g>
  <ellipse cx="244" cy="240" rx="196" ry="8" fill="#000" fill-opacity=".6"/>
  <g>
    <path d="M56 128h50l5 14H60zM60 146h50l3 9H63z" fill="${GREEN}" stroke="#000" stroke-width="2"/><path d="M52 122h16l10 52H60z" fill="${INK}" stroke="#4a4a4a" stroke-width="1.5"/><path d="M92 154l22 34" stroke="#555" stroke-width="6"/>
    <path d="M96 196c26-14 58-26 88-46 14-10 24-26 36-34 6-4 16-4 20 4l10 28 50 4c44 6 86 24 124 44 6 4 6 12-2 13l-92 9H118c-16 0-26-12-22-22z" fill="url(#paint)" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M168 218c0-28 22-44 58-44h50c24 2 34 20 40 44z" fill="${INK}"/><path d="M182 212c4-18 20-28 46-28h40" fill="none" stroke="${LIME}" stroke-width="4" stroke-linecap="round"/>
    <path d="M222 128c4-6 12-6 15 0l5 13h-26z" fill="#0b0b0b"/><path d="M116 192c40-14 66-28 88-46" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-opacity=".85"/>
    <circle cx="272" cy="142" r="15" fill="${LIME}" stroke="#000" stroke-width="2.5"/><path d="M274 137h13v8h-12z" fill="${INK}"/><path d="M246 150h64l-6 10h-52z" fill="#0b0b0b"/><path d="M250 146c6-28 46-30 62 8" fill="none" stroke="#26282b" stroke-width="7" stroke-linecap="round"/>
    <text x="238" y="211" font-size="19" font-weight="800" fill="#fff">RK</text>
    <path d="M398 214h62l2-9-50-8z" fill="${GREEN}" stroke="#000" stroke-width="2"/><path d="M446 192h16v32h-20z" fill="${INK}" stroke="#4a4a4a" stroke-width="1.5"/>
    ${wheel(118)}${wheel(366)}
    ${move('translate', ['0 0', '2 -1.5', '-1 .5', '1 -1', '0 0'], 0.45)}
  </g>
  ${spot(281, 122, 322, 74, 'Halo', 66, 0)}${spot(84, 128, 98, 74, 'Rear wing', 100, 0.9)}`);

/* NovaFetch: reviews stream in, the summary writes itself */
const review = (y, src, w1, w2) => `<g transform="translate(0 ${y})"><rect width="158" height="62" y="4" rx="13" fill="${INK}"/><rect width="158" height="62" rx="13" fill="#fff" stroke="${INK}" stroke-width="2"/>${src === 'yt' ? `<rect x="12" y="13" width="32" height="23" rx="7" fill="${ORANGE}"/><path d="m24 19 9 5.500-9 5.500z" fill="#fff"/>` : `<circle cx="28" cy="25" r="13" fill="${GREEN}"/><path d="M28 18v13M22 24l6-6 6 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`}<text x="54" y="24" font-size="12" font-weight="700" fill="${INK}">${src === 'yt' ? 'YouTube' : 'Reddit'}</text><g fill="#d5d5ce"><rect x="54" y="32" width="${w1}" height="6" rx="3"/><rect x="12" y="45" width="${w2}" height="6" rx="3"/></g></g>`;
const stack = [['yt', 86, 118], ['rd', 70, 132], ['yt', 78, 104], ['rd', 88, 124]];
const line = (y, w, a, b) => `<rect x="258" y="${y}" width="${w}" height="8" rx="4" fill="#fff" fill-opacity=".9">${anim('width', [0, 0, w, w, 0], 6, [0, a, b, 0.96, 1])}</rect>`;
export const novaFetch = svg('#f1f1ec', 3.6, `
  <g transform="translate(26 0)"><g>${[...stack, ...stack].map(([s, a, b], i) => review(i * 78 - 20, s, a, b)).join('')}${move('translate', ['0 0', '0 -312'], 9)}</g></g>
  <g fill="none" stroke="${GREEN}" stroke-width="3" stroke-dasharray="6 8">${[60, 149, 238].map((y) => `<path d="M190 ${y}C214 ${y} 210 149 234 149">${anim('stroke-dashoffset', [14, 0], 0.6)}</path>`).join('')}</g>
  <rect x="234" y="42" width="218" height="222" rx="22" fill="${INK}"/><rect x="234" y="35" width="218" height="222" rx="22" fill="${GREEN}" stroke="${INK}" stroke-width="2"/>
  <path d="M268 54l4.500 10 10 4.500-10 4.500-4.500 10-4.500-10-10-4.500 10-4.500z" fill="${LIME}">${anim('opacity', [1, 0.35, 1], 1.2)}</path><text x="290" y="75" font-size="16" font-weight="800" fill="#fff">The short version</text>
  ${line(98, 170, 0.05, 0.2)}${line(116, 148, 0.2, 0.33)}${line(134, 162, 0.33, 0.46)}
  <g font-size="12" font-weight="700" fill="#fff">${[['Liked', LIME, 146, 168], ['Mixed', '#fff', 54, 194], ['Disliked', ORANGE, 32, 220]].map(([t, c, w, y], i) => `<text x="258" y="${y + 9}">${t}</text><rect x="314" y="${y}" width="116" height="11" rx="5.500" fill="#000" fill-opacity=".22"/><rect x="314" y="${y}" width="${w * 0.75}" height="11" rx="5.500" fill="${c}">${anim('width', [0, 0, w * 0.75, w * 0.75, 0], 6, [0, 0.46 + i * 0.05, 0.62 + i * 0.05, 0.96, 1])}</rect>`).join('')}</g>`);

/* EdSorcerer: a live study room with an AI wizard */
const seat = (x, y, bg, skin, hair, body, talk) => `<g transform="translate(${x} ${y})"><rect width="118" height="92" rx="14" fill="${bg}"/><path d="M22 92c0-24 16-33 37-33s37 9 37 33z" fill="${body}"/><circle cx="59" cy="42" r="18" fill="${skin}"/>${hair}<g fill="${INK}"><circle cx="53" cy="42" r="2"/><circle cx="65" cy="42" r="2"/></g><path d="M54 49q5 4 10 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><rect x="1.500" y="1.500" width="115" height="89" rx="13" fill="none" stroke="${LIME}" stroke-width="5" opacity="0"><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.03;.3;.33;1" dur="6s" begin="${talk - 6}s" repeatCount="indefinite"/></rect></g>`;
export const edSorcerer = svg(GREEN, 4.6, `
  <g fill="#fff" fill-opacity=".09"><circle cx="440" cy="40" r="90"/><circle cx="20" cy="280" r="110"/></g>
  <rect x="22" y="36" width="272" height="236" rx="22" fill="${INK}"/><text x="42" y="60" font-size="13" font-weight="700" fill="#fff">Study room</text><circle cx="268" cy="55" r="5" fill="${ORANGE}">${anim('opacity', [1, 0.2, 1], 1.4)}</circle>
  ${seat(34, 72, '#ffd9b8', '#c98a5b', `<path d="M40 42c-2-26 40-26 38 0-6-10-26-14-38 0z" fill="${INK}"/>`, GREEN, 0)}${seat(162, 72, '#d9efc0', '#e8b48c', '<path d="M39 58c-6-46 46-46 40 0-4-10-2-18-8-24-10 4-22 2-26 0-4 8-2 16-6 24z" fill="#5a3420"/>', ORANGE, 2)}${seat(34, 170, '#cfeadb', '#a56a43', `<path d="M39 40c0-28 40-28 40 0-4-8-8-10-20-10s-16 2-20 10z" fill="${INK}"/><path d="M45 42h12v8H45zM61 42h12v8H61z" fill="none" stroke="${INK}" stroke-width="2"/>`, '#fff', 4)}
  <g transform="translate(162 170)"><rect width="118" height="92" rx="14" fill="${LIME}"/><g>${move('translate', ['0 0', '0 -5', '0 0'], 2.4, null, true)}<path d="M61 6 84 50H38z" fill="${GREEN}" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"/><path d="m60 24 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="${ORANGE}"/><ellipse cx="61" cy="51" rx="34" ry="7" fill="${GREEN}" stroke="${INK}" stroke-width="2.500"/><rect x="38" y="55" width="46" height="27" rx="11" fill="#fff" stroke="${INK}" stroke-width="2.500"/><circle cx="52" cy="68" r="3.500" fill="${INK}"/><circle cx="70" cy="68" r="3.500" fill="${INK}"/></g></g>
  <g>${label(314, 52, 138, 'Explain recursion?', '#fff')}${anim('opacity', [0, 1, 1, 0], 6, [0, 0.06, 0.95, 1])}</g>
  <g><rect x="314" y="106" width="144" height="98" rx="18" fill="${INK}"/><rect x="314" y="101" width="144" height="98" rx="18" fill="${LIME}" stroke="${INK}" stroke-width="2"/><text x="330" y="126" font-size="13" font-weight="800" fill="${INK}">AI wizard</text><g fill="${INK}" fill-opacity=".7">${[[138, 112, 0.26, 0.38], [154, 94, 0.38, 0.5], [170, 104, 0.5, 0.62]].map(([y, w, a, b]) => `<rect x="330" y="${y}" width="${w}" height="7" rx="3.500">${anim('width', [0, 0, w, w], 6, [0, a, b, 1])}</rect>`).join('')}</g>${anim('opacity', [0, 0, 1, 1, 0], 6, [0, 0.2, 0.25, 0.95, 1])}</g>
  <g>${label(346, 222, 106, 'Got it!', ORANGE)}${anim('opacity', [0, 0, 1, 1, 0], 6, [0, 0.68, 0.73, 0.95, 1])}</g>
  <g fill="#fff">${[[306, 34, 0], [464, 92, 0.6], [304, 246, 1.1], [300, 150, 1.6]].map(([x, y, b]) => `<path transform="translate(${x} ${y})" d="M0-9 2.500-2.500 9 0 2.500 2.500 0 9-2.500 2.500-9 0-2.500-2.500z"><animate attributeName="opacity" values="0;1;0" dur="2.200s" begin="${-b}s" repeatCount="indefinite"/></path>`).join('')}</g>`);

/* VulneraMind: hosts light up as the sweep passes, then get scored */
const hosts = [[196, 84, LIME, 0.12], [214, 176, ORANGE, 0.33], [96, 214, LIME, 0.6], [70, 112, '#ff5a4d', 0.82]];
export const vulneraMind = svg('#081a11', 3.9, `
  <defs><linearGradient id="sweep" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#38c172" stop-opacity="0"/><stop offset="1" stop-color="#38c172" stop-opacity=".75"/></linearGradient></defs>
  <g fill="none" stroke="#38c172" stroke-opacity=".38" stroke-width="2"><circle cx="142" cy="149" r="40"/><circle cx="142" cy="149" r="80"/><circle cx="142" cy="149" r="120"/><path d="M22 149h240M142 29v240"/></g>
  <g stroke="#c9f24b" stroke-opacity=".4" stroke-width="1.500">${hosts.map(([x, y]) => `<path d="M142 149 ${x} ${y}"/>`).join('')}</g>
  <g><path d="M142 149V29a120 120 0 0 1 85 35z" fill="url(#sweep)"/><path d="M142 149 227 64" stroke="#7dffb2" stroke-width="3"/>${move('rotate', ['0 142 149', '360 142 149'], 4)}</g>
  ${hosts.map(([x, y, c, t]) => `<g><circle cx="${x}" cy="${y}" r="7" fill="${c}"/><circle cx="${x}" cy="${y}" r="8" fill="none" stroke="${c}" stroke-width="2.500">${anim('r', [8, 8, 24, 24], 4, [0, t, Math.min(t + 0.17, 0.99), 1])}${anim('opacity', [0, 1, 0, 0], 4, [0, t, Math.min(t + 0.17, 0.99), 1])}</circle></g>`).join('')}
  <circle cx="142" cy="149" r="9" fill="#fff"/>
  <g transform="rotate(2 370 150)"><rect x="284" y="38" width="176" height="230" rx="18" fill="#000"/><rect x="284" y="32" width="176" height="230" rx="18" fill="#10271b" stroke="#38c172" stroke-width="2"/><g><circle cx="302" cy="50" r="4.500" fill="#ff5a4d"/><circle cx="316" cy="50" r="4.500" fill="${ORANGE}"/><circle cx="330" cy="50" r="4.500" fill="${LIME}"/></g>
    <g font-family="monospace" class="code" font-size="12" fill="#a8f5c6"><text x="300" y="80">$ discover hosts</text><text x="300" y="98">$ scan ports${anim('opacity', [0, 0, 1, 1], 8, [0, 0.12, 0.14, 1])}</text><text x="300" y="116">$ match CVEs${anim('opacity', [0, 0, 1, 1], 8, [0, 0.26, 0.28, 1])}</text></g>
    <g font-size="12" font-weight="700" fill="#fff">${[['Critical', '#ff5a4d', 30], ['High', ORANGE, 48], ['Medium', LIME, 72], ['Low', '#38c172', 56]].map(([t, c, w], i) => `<text x="300" y="${154 + i * 26}">${t}</text><rect x="358" y="${145 + i * 26}" width="86" height="10" rx="5" fill="#fff" fill-opacity=".12"/><rect x="358" y="${145 + i * 26}" width="${w}" height="10" rx="5" fill="${c}">${anim('width', [0, 0, w, w, 0], 8, [0, 0.34 + i * 0.05, 0.46 + i * 0.05, 0.97, 1])}</rect>`).join('')}</g>
  </g>`);
