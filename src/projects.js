// Project cards. vite.config.js renders these into index.html at build time.
// `repo` makes the whole card a link; `live` adds a separate demo button.
// `role` says what I did on a team project.

import * as covers from './covers.js';

const GH = 'https://github.com/';
export const projects = [
  {
    name: 'RehabLens',
    kind: 'AI physiotherapy assessment',
    text: 'A final-year project that uses one phone camera to assess rehab exercises, and holds back its judgement when the view is not reliable enough.',
    role: 'Built the Android and iOS apps, the live exercise screens and the model training setup.',
    stack: ['React Native', 'MediaPipe', 'PyTorch', 'FastAPI'],
    repo: `${GH}AliAqdas2/RehabLens`,
    cover: covers.rehabLens,
  },
  {
    name: 'xgScout',
    kind: 'Multi-agent football scouting',
    text: 'A recruitment committee of AI agents that combines player statistics, tactical playbooks and live news into one scouting report.',
    stack: ['LangGraph', 'Gemini', 'MCP', 'FastAPI'],
    repo: `${GH}muhammadraza2005/xgScout`,
    cover: covers.xgScout,
  },
  {
    name: 'AutoGuardian',
    kind: 'Vehicle enrolment & verification',
    text: 'An Android-first app for registering vehicles, uploading evidence and verifying signed QR seals, with strict access rules per tenant.',
    stack: ['React Native', 'Expo', 'NestJS', 'Supabase'],
    repo: `${GH}muhammadraza2005/autoguardian`,
    cover: covers.autoGuardian,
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
    cover: covers.noCaps,
  },
  {
    name: 'Dental Caries Segmentation',
    kind: 'Medical imaging research',
    text: 'A two-stage pipeline for panoramic X-rays: YOLOv8 finds the suspect area, then a U-Net outlines the caries.',
    stack: ['YOLOv8', 'U-Net', 'OpenCV', 'Python'],
    repo: `${GH}muhammadraza2005/Dental-Caries-Segmentation`,
    cover: covers.dental,
  },
  {
    name: 'Swift Response',
    kind: 'Emergency coordination platform',
    text: 'Connects citizens, volunteers, NGOs and government bodies during emergencies.',
    role: 'Led the backend, database schema and access rules.',
    stack: ['Next.js', 'PostgreSQL', 'Supabase', 'Google Maps'],
    repo: `${GH}muhammadraza2005/swift-response`,
    cover: covers.swift,
  },
  {
    name: 'YOLO Possession Tracking',
    kind: 'Football video analysis',
    text: 'Tracks players and the ball in broadcast footage, bridges short gaps with a Kalman filter, then estimates possession.',
    stack: ['YOLOv8', 'ByteTrack', 'Kalman filter'],
    repo: `${GH}muhammadraza2005/yolo-football-possession-tracking`,
    cover: covers.yolo,
  },
  {
    name: 'F1 3D UI',
    kind: 'Interactive 3D interface',
    text: 'An interactive 3D user interface themed around Formula 1.',
    stack: ['3D', 'UI', 'Motion'],
    repo: `${GH}muhammadraza2005/F1-3d-ui`,
    cover: covers.f1,
  },
  {
    name: 'NovaFetch',
    kind: 'AI tech review aggregator',
    text: 'Pulls YouTube and Reddit reviews together, then uses a language model to summarise them and read the sentiment.',
    role: 'Built the product category pages and linked them from the home page.',
    stack: ['Next.js', 'YouTube API', 'Reddit API', 'LLM'],
    repo: `${GH}nosherwan537/NovaFetch`,
    cover: covers.novaFetch,
  },
  {
    name: 'EdSorcerer',
    kind: 'Virtual study group platform',
    text: 'A place for students to form study groups, share resources and get AI help, with roles for every session.',
    role: 'Built the front end, with responsive screens in Tailwind CSS.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'MySQL'],
    repo: `${GH}nosherwan537/EdSorcerer`,
    cover: covers.edSorcerer,
  },
  {
    name: 'VulneraMind',
    kind: 'AI penetration testing platform',
    text: 'Built during my NSTP internship. Finds hosts, scans ports, maps known vulnerabilities and writes risk-scored reports with a local model.',
    stack: ['FastAPI', 'Next.js', 'Ollama', 'Metasploit'],
    repo: `${GH}M-Umair-J/vulneramind`,
    cover: covers.vulneraMind,
  },
];

const card = (p) => `
<article class="card reveal">
  <div class="cover">${p.cover}</div>
  <div class="card-body">
    <p class="kind">${p.kind}</p>
    <h3><a class="stretch" href="${p.repo}" target="_blank" rel="noopener noreferrer" aria-label="${p.name} on GitHub">${p.name}</a></h3>
    <p class="desc">${p.text}</p>
    ${p.role ? `<p class="role"><b>What I did</b> ${p.role}</p>` : ''}
    <p class="stack">${p.stack.join(' · ')}</p>
    <div class="card-links"><span class="btn sm" aria-hidden="true">GitHub ↗</span>${p.live ? `<a class="btn sm live" href="${p.live}" target="_blank" rel="noopener noreferrer" aria-label="${p.name} live demo">Live demo ↗</a>` : ''}</div>
  </div>
</article>`;

export const renderProjects = () => projects.map(card).join('');
