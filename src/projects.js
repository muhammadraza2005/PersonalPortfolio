// Project cards. vite.config.js renders these into index.html at build time.
// `repo` makes the whole card a link; `live` adds a separate demo button.

const GH = 'https://github.com/';
const svg = (bg, body) =>
  `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="480" height="300" fill="${bg}"/>${body}</svg>`;
const photo = (name, alt) =>
  `<img src="/img/${name}.webp" alt="${alt}" width="960" height="600" loading="lazy" decoding="async">`;
const label = (x, y, w, text, fill = '#fff', color = '#141414') =>
  `<g transform="translate(${x} ${y})"><rect width="${w}" height="34" rx="17" y="4" fill="#141414"/><rect width="${w}" height="34" rx="17" fill="${fill}" stroke="#141414" stroke-width="2"/><text x="${w / 2}" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="${color}">${text}</text></g>`;

export const projects = [
  {
    name: 'RehabLens',
    kind: 'AI physiotherapy assessment',
    text: 'A final-year project that uses one phone camera to assess rehab exercises, and holds back its judgement when the view is not reliable enough.',
    stack: ['React Native', 'MediaPipe', 'PyTorch', 'FastAPI'],
    repo: `${GH}AliAqdas2/RehabLens`,
    cover: `<div class="phones"><img src="/img/rehab-exe.webp" alt="RehabLens tracking a knee bend" loading="lazy" decoding="async"><img src="/img/rehab-cue.webp" alt="RehabLens showing a movement cue" loading="lazy" decoding="async"></div>`,
  },
  {
    name: 'xgScout',
    kind: 'Multi-agent football scouting',
    text: 'A recruitment committee of AI agents that combines player statistics, tactical playbooks and live news into one scouting report.',
    stack: ['LangGraph', 'Gemini', 'MCP', 'FastAPI'],
    repo: `${GH}muhammadraza2005/xgScout`,
    cover: svg('#00843d', `<g fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2"><rect x="24" y="22" width="432" height="256"/><path d="M240 22v256M24 90h60v120H24M456 90h-60v120h60"/><circle cx="240" cy="150" r="46"/></g><g class="dash" fill="none" stroke="#c9f24b" stroke-width="3"><path d="M106 150 210 84M106 150l104 66M268 84l98 66M268 216l98-66"/></g>${label(40, 132, 96, 'Data scout')}${label(178, 62, 116, 'Tactical fit', '#c9f24b')}${label(178, 200, 116, 'Market risk', '#ff8a2b')}${label(334, 132, 110, 'Director')}`),
  },
  {
    name: 'AutoGuardian',
    kind: 'Vehicle enrolment & verification',
    text: 'An Android-first app for registering vehicles, uploading evidence and verifying signed QR seals, with strict access rules per tenant.',
    stack: ['React Native', 'Expo', 'NestJS', 'Supabase'],
    repo: `${GH}muhammadraza2005/autoguardian`,
    cover: svg('#ff8a2b', `<path d="M36 206c0-24 14-34 40-37l34-40c8-9 17-13 30-13h74c14 0 24 5 33 15l33 36c30 4 44 14 44 39v18H36z" fill="#fff" stroke="#141414" stroke-width="4"/><path d="M122 166l24-27c4-5 8-7 15-7h16v34zM192 132h20c8 0 14 3 19 9l22 25h-61z" fill="#141414"/><g fill="#141414"><circle cx="104" cy="226" r="27"/><circle cx="258" cy="226" r="27"/></g><g fill="#fff"><circle cx="104" cy="226" r="10"/><circle cx="258" cy="226" r="10"/></g><g transform="rotate(7 390 140)"><rect x="336" y="70" width="112" height="146" rx="16" fill="#141414"/><rect x="332" y="64" width="112" height="146" rx="16" fill="#fff" stroke="#141414" stroke-width="3"/><path fill="#141414" d="M350 82h26v26h-26zM400 82h26v26h-26zM350 132h26v26h-26zM384 82h8v14h-8zM384 104h8v20h-8zM350 116h18v8h-18zM400 116h10v10h-10zM416 124h10v14h-10zM384 132h12v10h-12zM400 146h12v12h-12zM418 148h8v10h-8z"/><path fill="#fff" d="M358 90h10v10h-10zM408 90h10v10h-10zM358 140h10v10h-10z"/><rect x="350" y="172" width="76" height="22" rx="11" fill="#00843d"/><text x="388" y="187" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Verified</text></g>`),
  },
  {
    name: 'Aaj Kiya Banoan',
    kind: 'Pakistani meal recommendations',
    text: 'Answers “what should I cook today?” with an explainable scoring engine built on family preferences, meal history and variety.',
    stack: ['Next.js', 'TypeScript', 'Supabase'],
    repo: `${GH}muhammadraza2005/Aj-Kiya-Banoan`,
    live: 'https://ajkiyabanaun.vercel.app',
    cover: `<div class="dishes">${[['chicken-biryani', 'Chicken biryani'], ['chicken-karahi', 'Chicken karahi'], ['bhindi-masala', 'Bhindi masala'], ['daal-chawal', 'Daal chawal']].map(([f, a]) => `<img src="/img/${f}.webp" alt="${a}" loading="lazy" decoding="async">`).join('')}<b>Aaj kya banaun?</b></div>`,
  },
  {
    name: 'NO CAPS',
    kind: 'E-commerce storefront',
    text: 'A cap store with catalogues, brand and price filters, product pages, and a cart that remembers what you picked.',
    stack: ['Next.js', 'Tailwind CSS', 'Zustand', 'Supabase'],
    repo: `${GH}muhammadraza2005/no-caps`,
    live: 'https://no-caps-sandy.vercel.app',
    cover: photo('nocaps', 'NO CAPS storefront home page'),
  },
  {
    name: 'Dental Caries Segmentation',
    kind: 'Medical imaging research',
    text: 'A two-stage pipeline for panoramic X-rays: YOLOv8 finds the suspect area, then a U-Net outlines the caries.',
    stack: ['YOLOv8', 'U-Net', 'OpenCV', 'Python'],
    repo: `${GH}muhammadraza2005/Dental-Caries-Segmentation`,
    cover: photo('caries', 'X-ray crop, target mask and model prediction side by side'),
  },
  {
    name: 'Swift Response',
    kind: 'Emergency coordination platform',
    text: 'Connects citizens, volunteers, NGOs and government bodies during emergencies. I led the backend, schema and access rules.',
    stack: ['Next.js', 'PostgreSQL', 'Supabase', 'Google Maps'],
    repo: `${GH}muhammadraza2005/swift-response`,
    cover: svg('#dff3e4', `<g stroke="#fff" stroke-width="15" fill="none"><path d="M-10 84 180 62 300 120 500 82M80-10l34 330M330-10l-44 320M-10 232l210-26 300 42"/></g><path d="M380 150c44-14 70 6 110 0v90H360z" fill="#b5e2c2"/><path class="dash" d="M112 214 200 205 292 160 306 118 398 100" fill="none" stroke="#00843d" stroke-width="6" stroke-linecap="round"/><g stroke="#141414" stroke-width="3"><path d="M112 216c-22-28-28-38-28-52a28 28 0 0 1 56 0c0 14-6 24-28 52z" fill="#ff8a2b"/><path d="M398 102c-22-28-28-38-28-52a28 28 0 0 1 56 0c0 14-6 24-28 52z" fill="#00843d"/></g><path d="M112 151v26M99 164h26M398 37v26M385 50h26" stroke="#fff" stroke-width="6"/>${label(262, 218, 148, 'Help on the way')}`),
  },
  {
    name: 'YOLO Possession Tracking',
    kind: 'Football video analysis',
    text: 'Tracks players and the ball in broadcast footage, bridges short gaps with a Kalman filter, then estimates possession.',
    stack: ['YOLOv8', 'ByteTrack', 'Kalman filter'],
    repo: `${GH}muhammadraza2005/yolo-football-possession-tracking`,
    cover: photo('yolo', 'Broadcast frame with players, referees and ball labelled'),
  },
  {
    name: 'F1 3D UI',
    kind: 'Interactive 3D interface',
    text: 'An interactive 3D user interface themed around Formula 1.',
    stack: ['3D', 'UI', 'Motion'],
    repo: `${GH}muhammadraza2005/F1-3d-ui`,
    cover: svg('#141414', `<g stroke="#fff" stroke-opacity=".13">${Array.from({ length: 13 }, (_, i) => `<path d="M${240 + (i - 6) * 22} 90 ${240 + (i - 6) * 95} 300"/>`).join('')}${[100, 118, 144, 180, 230].map((y) => `<path d="M0 ${y}h480"/>`).join('')}</g><path d="M92 214c-24-34 6-60 50-62l84-6c26-3 18-34 44-44 40-14 118 4 124 40 5 30-38 28-42 54-3 22 30 28 12 46-28 24-228 26-272-28z" fill="none" stroke="#00843d" stroke-width="18"/><path class="lap" pathLength="100" d="M92 214c-24-34 6-60 50-62l84-6c26-3 18-34 44-44 40-14 118 4 124 40 5 30-38 28-42 54-3 22 30 28 12 46-28 24-228 26-272-28z" fill="none" stroke="#ff8a2b" stroke-width="6" stroke-linecap="round"/><text x="30" y="58" font-size="34" font-weight="800" fill="#fff">F1 / 3D</text>`),
  },
  {
    name: 'NovaFetch',
    kind: 'AI tech review aggregator',
    text: 'Pulls YouTube and Reddit reviews together, then uses a language model to summarise them and read the sentiment.',
    stack: ['Next.js', 'YouTube API', 'Reddit API', 'LLM'],
    repo: `${GH}nosherwan537/NovaFetch`,
    cover: svg('#f4f4f1', `<g class="dash" fill="none" stroke="#00843d" stroke-width="3"><path d="M150 92c60 0 50 56 104 56M150 208c60 0 50-56 104-56"/></g>${label(36, 74, 118, 'YouTube', '#ff8a2b')}${label(36, 190, 118, 'Reddit')}<rect x="254" y="68" width="190" height="172" rx="20" fill="#141414"/><rect x="250" y="62" width="190" height="172" rx="20" fill="#00843d" stroke="#141414" stroke-width="2"/><text x="272" y="98" font-size="17" font-weight="800" fill="#fff">In short</text><g fill="#fff" fill-opacity=".85"><rect x="272" y="114" width="142" height="9" rx="4"/><rect x="272" y="132" width="118" height="9" rx="4"/><rect x="272" y="150" width="132" height="9" rx="4"/></g><rect x="272" y="184" width="146" height="16" rx="8" fill="#fff" fill-opacity=".25"/><rect x="272" y="184" width="104" height="16" rx="8" fill="#c9f24b"/>`),
  },
  {
    name: 'EdSorcerer',
    kind: 'Virtual study group platform',
    text: 'A place for students to form study groups, share resources and get AI help, with roles for every session.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'MySQL'],
    repo: `${GH}nosherwan537/EdSorcerer`,
    cover: svg('#c9f24b', `<path d="M250 34 330 206H170z" fill="#00843d" stroke="#141414" stroke-width="4" stroke-linejoin="round"/><ellipse cx="250" cy="208" rx="122" ry="24" fill="#00843d" stroke="#141414" stroke-width="4"/><path d="M184 178c40 16 92 16 132 0l12 28c-50 18-106 18-156 0z" fill="#ff8a2b" stroke="#141414" stroke-width="4"/><path d="m246 92 7 17 18 1-14 12 5 18-16-10-15 10 4-18-14-12 18-1z" fill="#fff"/>${label(34, 78, 112, 'Study group')}${label(352, 112, 98, 'Ask AI', '#141414', '#fff')}${label(50, 238, 108, 'Resources', '#ff8a2b')}`),
  },
  {
    name: 'VulneraMind',
    kind: 'AI penetration testing platform',
    text: 'Built during my NSTP internship. Finds hosts, scans ports, maps known vulnerabilities and writes risk-scored reports with a local model.',
    stack: ['FastAPI', 'Next.js', 'Ollama', 'Metasploit'],
    repo: `${GH}M-Umair-J/vulneramind`,
    cover: svg('#0c2417', `<g fill="none" stroke="#38c172" stroke-opacity=".45" stroke-width="2"><circle cx="240" cy="150" r="46"/><circle cx="240" cy="150" r="90"/><circle cx="240" cy="150" r="134"/><path d="M90 150h300M240 0v300"/></g><path class="sweep" d="M240 150V16a134 134 0 0 1 95 39z" fill="#38c172" fill-opacity=".35"/><g fill="#c9f24b"><circle cx="292" cy="96" r="7"/><circle cx="176" cy="186" r="7"/><circle cx="314" cy="206" r="7"/></g><circle cx="164" cy="92" r="9" fill="#ff8a2b"/>${label(34, 46, 112, 'Host found', '#ff8a2b')}${label(334, 230, 118, 'Risk scored')}`),
  },
];

const card = (p) => `
<article class="card reveal">
  <div class="cover">${p.cover}</div>
  <div class="card-body">
    <p class="kind">${p.kind}</p>
    <h3><a class="stretch" href="${p.repo}" target="_blank" rel="noopener noreferrer" aria-label="${p.name} on GitHub">${p.name}</a></h3>
    <p class="desc">${p.text}</p>
    <p class="stack">${p.stack.join(' · ')}</p>
    <div class="card-links"><span class="btn sm" aria-hidden="true">GitHub ↗</span>${p.live ? `<a class="btn sm live" href="${p.live}" target="_blank" rel="noopener noreferrer" aria-label="${p.name} live demo">Live demo ↗</a>` : ''}</div>
  </div>
</article>`;

export const renderProjects = () => projects.map(card).join('');
