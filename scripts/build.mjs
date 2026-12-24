import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('public');
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'guides'), { recursive: true });

const SITE = {
  name: 'RemoteDev & Stages',
  tagline: 'Portails carrières vérifiés pour stages tech, alternances et postes développeurs remote en Europe',
  url: 'https://autosuffi-89-job-board-niche.vercel.app',
  updated: 'Décembre 2026'
};

// Direct links to verified official careers pages of remote-friendly tech companies (no fake listings!)
const OPPORTUNITIES = [
  { company:'GitLab', role:'Ingénierie logicielle & Stages (Full Remote)', type:'CDI Remote', level:'Junior / Senior', stack:['Go','Ruby','Vue','DevOps'], zone:'Europe / Mondial', policy:'100 % Remote', url:'https://about.gitlab.com/jobs/', note:'Entreprise pionnière du travail asynchrone, manuel public.' },
  { company:'Supabase', role:'Backend, Postgres, TypeScript & Developer Tools', type:'CDI Remote', level:'Confirmé / Senior', stack:['TypeScript','Postgres','Rust','Go'], zone:'Europe / Mondial', policy:'100 % Remote', url:'https://supabase.com/careers', note:'Équipe distribuée mondialement, forte culture open source.' },
  { company:'Mistral AI', role:'Stages Recherche, ML Engineering & Backend (Paris / Europe)', type:'Stage', level:'Étudiant / Junior', stack:['Python','PyTorch','Rust','TypeScript'], zone:'France / Europe', policy:'Hybride / Flexible', url:'https://mistral.ai/careers/', note:'Stages ingénieur & recherche IA à Paris et en Europe.' },
  { company:'Alan', role:'Software Engineering & Stages Tech (Full Remote France/UE)', type:'Stage', level:'Étudiant / Junior', stack:['Python','TypeScript','React'], zone:'France / Belgique / Espagne', policy:'Full Remote possible', url:'https://alan.com/careers', note:'Culture écrite asynchrone, grilles de salaire transparentes.' },
  { company:'Vercel', role:'Frontend, Next.js, Infrastructure & Edge', type:'CDI Remote', level:'Confirmé / Senior', stack:['TypeScript','Next.js','Rust','Go'], zone:'Europe / Amérique', policy:'Remote-first', url:'https://vercel.com/careers', note:'Forte présence européenne pour les profils web & infra.' },
  { company:'Automattic', role:'Développement Web, Produit & Sécurité (Full Remote)', type:'CDI Remote', level:'Junior / Senior', stack:['PHP','TypeScript','React','Go'], zone:'Mondial', policy:'100 % Remote', url:'https://automattic.com/work-with-us/', note:'WordPress.com, WooCommerce, Tumblr — 100 % distribué.' },
  { company:'Qonto', role:'Stages & Alternances Dev Backend/Frontend/Mobile', type:'Alternance', level:'Étudiant / Junior', stack:['Go','Ruby','TypeScript','iOS/Android'], zone:'France / Europe', policy:'Hybride / Remote partiel', url:'https://qonto.com/fr/careers', note:'Recrutement régulier de stagiaires et alternants tech.' },
  { company:'Doctolib', role:'Stages Ingénieur Logiciel, Data & Cybersécurité', type:'Stage', level:'Étudiant / Junior', stack:['Ruby','TypeScript','React','Python'], zone:'France / Allemagne / Italie', policy:'Hybride / Flexible', url:'https://careers.doctolib.com/', note:'Programmes stages et juniors structurés.' },
  { company:'Linear', role:'Product Engineering (Design-minded Engineers)', type:'CDI Remote', level:'Senior', stack:['TypeScript','React','Node.js'], zone:'Europe / US', policy:'100 % Remote', url:'https://linear.app/careers', note:'Petite équipe distribuée exigeante sur la qualité produit.' },
  { company:'Datadog', role:'Stages & New Grad Software Engineer (Paris / Madrid / Remote)', type:'Stage', level:'Étudiant / Junior', stack:['Go','Rust','Python','TypeScript'], zone:'France / Europe', policy:'Hybride', url:'https://careers.datadoghq.com/', note:'Très actif auprès des écoles d’ingénieurs et profils systèmes.' },
  { company:'PostHog', role:'Product Engineer & Open Source (Full Remote)', type:'CDI Remote', level:'Confirmé / Senior', stack:['TypeScript','Python','React','ClickHouse'], zone:'Europe / US', policy:'100 % Remote', url:'https://posthog.com/careers', note:'Salaires publics, handbook transparent, open source.' },
  { company:'Brevo', role:'Alternances & Stages Fullstack / DevOps', type:'Alternance', level:'Étudiant / Junior', stack:['TypeScript','Go','PHP','Kubernetes'], zone:'France / Europe', policy:'Remote flexible', url:'https://www.brevo.com/careers/', note:'Offres régulières pour étudiants en informatique.' }
];

const GUIDES = [
  { slug:'trouver-stage-dev-sans-reseau', title:'Trouver un stage ou une alternance développeur en 2026 sans piston', excerpt:'CV lisible par les ATS, 2 projets GitHub propres et candidatures ciblées : la méthode qui convertit.', body:'<p>Un recruteur technique passe moins de 30 secondes sur un CV étudiant. Deux projets déployés et documentés valent mieux que dix TP d’école non publiés.</p><h2>Les 4 leviers qui font la différence</h2><ol><li><strong>Un CV sobre sur une page</strong> : stack réelle, liens cliquables vers GitHub et projets en ligne, zéro jauge de compétences en pourcentage.</li><li><strong>Un README impeccable</strong> sur vos 2 meilleurs dépôts : problème résolu, capture d’écran, architecture, commande pour lancer en local.</li><li><strong>Candidatures directes</strong> sur les pages carrières officielles plutôt que uniquement via les boutons « candidature simplifiée ».</li><li><strong>Timing</strong> : visez octobre–janvier pour un stage de fin d’études (avril–septembre), et mars–juin pour une alternance de rentrée.</li></ol>' },
  { slug:'reussir-entretien-technique-remote', title:'Réussir un entretien technique en télétravail : checklist pratique', excerpt:'Audio, partage d’écran, réflexion à voix haute et questions à poser sur la culture asynchrone.', body:'<p>En entretien remote, la communication compte autant que l’algorithme. Expliquez toujours vos hypothèses avant de coder, testez les cas limites à voix haute et préparez deux questions précises sur la revue de code et l’onboarding à distance.</p>' }
];

const CSS = `
:root { --bg:#f8fafc; --surface:#ffffff; --ink:#0f172a; --muted:#475569; --accent:#4f46e5; --accent-soft:#eef2ff; --border:#e2e8f0; }
* { box-sizing:border-box; }
body { margin:0; font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif; background:var(--bg); color:var(--ink); line-height:1.6; }
a { color:var(--accent); text-decoration:none; }
.wrap { max-width:1060px; margin:0 auto; padding:0 20px; }
header { background:var(--surface); border-bottom:1px solid var(--border); position:sticky; top:0; z-index:10; }
.nav { display:flex; justify-content:space-between; align-items:center; height:64px; }
.brand { font-weight:800; font-size:1.15rem; color:var(--ink); }
.brand span { color:var(--accent); }
.nav-links { display:flex; gap:18px; align-items:center; font-size:0.94rem; }
.btn { background:var(--accent); color:#fff !important; padding:9px 15px; border-radius:9px; font-weight:600; font-size:0.9rem; display:inline-block; }
.hero { padding:44px 0 24px; }
.hero h1 { font-size:clamp(1.75rem,3.5vw,2.5rem); margin:0 0 10px; letter-spacing:-0.03em; }
.hero p { color:var(--muted); max-width:680px; }
.controls { display:flex; gap:10px; flex-wrap:wrap; margin:18px 0 22px; }
input, select { padding:10px 14px; border:1px solid var(--border); border-radius:10px; background:var(--surface); font-size:0.94rem; }
input { flex:1; min-width:220px; }
.list { display:flex; flex-direction:column; gap:14px; margin-bottom:44px; }
.job { background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:20px; display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap; }
.job h2 { margin:4px 0; font-size:1.1rem; }
.meta { display:flex; gap:8px; flex-wrap:wrap; font-size:0.8rem; margin-bottom:6px; }
.badge { background:var(--accent-soft); color:var(--accent); padding:2px 9px; border-radius:999px; font-weight:600; }
.badge.gray { background:#f1f5f9; color:#334155; }
.article { max-width:780px; margin:32px auto; background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:30px; }
footer { background:var(--surface); border-top:1px solid var(--border); padding:28px 0; color:var(--muted); font-size:0.86rem; margin-top:40px; }
`;

const layout = ({ title, desc, body, canonical='/' }) => `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} — ${SITE.name}</title><meta name="description" content="${desc}">
<link rel="canonical" href="${SITE.url}${canonical}"><style>${CSS}</style></head><body>
<header><div class="wrap nav">
  <a class="brand" href="/">RemoteDev<span>&amp;Stages</span></a>
  <nav class="nav-links">
    <a href="/">Offres &amp; Portails</a>
    <a href="/#guides">Guides</a>
    <a class="btn" href="/publier.html">Publier une annonce</a>
  </nav>
</div></header>
<main class="wrap">${body}</main>
<footer><div class="wrap">
  <p><strong>${SITE.name}</strong> — Sélection d’entreprises tech recrutant en remote, stage et alternance en France et en Europe (${SITE.updated}).</p>
  <p>Chaque lien renvoie directement vers le portail carrières officiel de l’entreprise. Les annonces sponsorisées publiées par des recruteurs sont clairement étiquetées.</p>
</div></footer></body></html>`;

const homeBody = `
<section class="hero">
  <h1>Stages tech, alternances et postes dev remote en Europe</h1>
  <p>Accès direct aux portails carrières vérifiés d’entreprises tech remote-friendly et aux programmes stages/alternances — sans intermédiaires ni fausses annonces.</p>
</section>
<div class="controls">
  <input id="q" type="search" placeholder="Filtrer par techno (TypeScript, Python, Rust, Go...) ou entreprise">
  <select id="type"><option value="all">Tous contrats</option><option value="Stage">Stage</option><option value="Alternance">Alternance</option><option value="CDI Remote">CDI Remote</option></select>
</div>
<div class="list" id="list">
  ${OPPORTUNITIES.map(o => `<article class="job" data-text="${(o.company+' '+o.role+' '+o.stack.join(' ')+' '+o.zone).toLowerCase()}" data-type="${o.type}">
    <div>
      <div class="meta">
        <span class="badge">${o.type}</span>
        <span class="badge gray">${o.policy}</span>
        <span class="badge gray">${o.zone}</span>
      </div>
      <h2>${o.company} — ${o.role}</h2>
      <p style="margin:4px 0;color:var(--muted);font-size:0.92rem">${o.note}</p>
      <div class="meta">${o.stack.map(s=>`<span class="badge gray">${s}</span>`).join('')}</div>
    </div>
    <a class="btn" rel="noopener" target="_blank" href="${o.url}">Voir les offres →</a>
  </article>`).join('')}
</div>
<section id="guides">
  <h2>Guides carrière tech</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;margin:16px 0 40px">
    ${GUIDES.map(g=>`<div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:20px">
      <h3 style="margin-top:0"><a href="/guides/${g.slug}.html">${g.title}</a></h3>
      <p style="color:var(--muted);font-size:0.92rem">${g.excerpt}</p>
      <a href="/guides/${g.slug}.html">Lire →</a>
    </div>`).join('')}
  </div>
</section>
<script>
const q = document.getElementById('q'), t = document.getElementById('type');
function run() {
  const s = q.value.trim().toLowerCase(), tv = t.value;
  document.querySelectorAll('#list .job').forEach(el => {
    const ok = (!s || el.dataset.text.includes(s)) && (tv === 'all' || el.dataset.type === tv);
    el.style.display = ok ? 'flex' : 'none';
  });
}
q.addEventListener('input', run); t.addEventListener('change', run);
</script>`;

fs.writeFileSync(path.join(OUT, 'index.html'), layout({ title:'Stages tech & emplois dev remote Europe', desc:SITE.tagline, body:homeBody }));
for (const g of GUIDES) {
  fs.writeFileSync(path.join(OUT, 'guides', `${g.slug}.html`), layout({
    title:g.title, desc:g.excerpt, canonical:`/guides/${g.slug}.html`,
    body:`<article class="article"><h1>${g.title}</h1>${g.body}<p style="margin-top:24px"><a href="/">← Retour aux offres</a></p></article>`
  }));
}
fs.writeFileSync(path.join(OUT, 'publier.html'), layout({
  title:'Publier une offre d’emploi ou de stage', desc:'Touchez des développeurs remote et étudiants tech francophones.', canonical:'/publier.html',
  body:`<article class="article"><h1>Publier une annonce sur RemoteDev &amp; Stages</h1>
  <p>Diffusez votre offre de stage, d’alternance ou de poste développeur 100 % remote auprès d’un public ciblé.</p>
  <ul>
    <li><strong>Annonce Stage / Alternance (30 jours) — 29 €</strong> (placeholder paiement Stripe : <code>STRIPE_LINK_STAGE</code>)</li>
    <li><strong>Annonce CDI / Freelance Remote (30 jours) — 49 €</strong> (placeholder paiement Stripe : <code>STRIPE_LINK_CDI</code>)</li>
    <li><strong>Annonce Mise en Avant (épinglée 30 jours) — 99 €</strong> (placeholder paiement Stripe : <code>STRIPE_LINK_FEATURED</code>)</li>
  </ul>
  <p><a href="/">← Retour aux offres</a></p></article>`
}));

const urls = ['/', '/publier.html', ...GUIDES.map(g=>`/guides/${g.slug}.html`)];
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${SITE.url}${u}</loc></url>`).join('')}</urlset>`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log('Built site 89:', OPPORTUNITIES.length, 'employers,', urls.length, 'pages');
