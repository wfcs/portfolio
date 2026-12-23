/* Flux: site de portfólio. Todos os dados dos casos são fictícios. */
let en = false;
const $ = i => document.getElementById(i), E = (pt, ing) => en ? ing : pt;
const N = (v, d = 0) => v.toLocaleString(en ? 'en-US' : 'pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
const nb = '\u00a0';
const M = v => 'R$' + E(nb, '') + N(v, 2);
const R = v => {
  const a = Math.abs(v), s = v < 0 ? '−' : '', c = 'R$' + E(nb, '');
  return s + c + (a >= 999500 ? N(a / 1e6, 1) + E(nb + 'mi', 'M') : a >= 1000 ? N(a / 1e3) + E(nb + 'mil', 'K') : N(a));
};
const soma = a => a.reduce((x, y) => x + y, 0), d2 = n => String(n).padStart(2, '0');
const pl = (n, s, p) => n + ' ' + (n == 1 ? s : p);

/* Gerador com semente fixa: os números são sempre os mesmos */
let sem = 20261;
const rnd = (a = 0, b = 1) => { sem = (sem * 16807) % 2147483647; return a + (b - a) * sem / 2147483647; };

const FROTA = [["01", 2.1452], ["02", 2.5584], ["03", 2.9328], ["04", 2.9346], ["05", 2.3516], ["06", 2.4189], ["07", 2.5686], ["08", 3.5427], ["09", 2.3397], ["10", 3.6239], ["11", 2.5015], ["12", 2.6162], ["13", 3.4167], ["14", 3.1222], ["15", 2.0337], ["16", 2.9654], ["17", 2.0527], ["18", 3.3789], ["19", 3.287], ["20", 3.4695], ["21", 3.2943], ["22", 2.6017], ["23", 2.9409], ["24", 2.2395], ["25", 2.4123], ["26", 2.7589], ["27", 3.103], ["28", 2.8309], ["29", 3.259], ["30", 3.3257], ["31", 2.3216], ["32", 2.6852], ["33", 2.8666], ["34", 3.2198], ["35", 2.1299], ["36", 3.0293], ["37", 3.1517], ["38", 2.2276], ["39", 3.0066], ["40", 2.8573]];
const MES = [2.3769, 2.6738, 2.5784, 2.7252, 2.6295, 2.6925, 2.6866, 2.78, 2.693, 2.7088, 2.636, 2.6528, 2.8642, 2.6867, 2.8459, 2.7552, 2.8149, 2.8552, 2.718, 2.7896, 2.957, 2.7893, 2.8613, 2.786];
const CPK = 2.8094, CPKA = 2.6536;
const LOJAS = Array.from({ length: 20 }, (_, i) => {
  const m = Math.round(rnd(180, 520)) * 1000, f = rnd(.76, 1.12);
  return { i: d2(i + 1), m, d: Array.from({ length: 20 }, (_, k) => m / 30 * f * rnd(.7, 1.3) * (k % 7 == 5 ? 1.25 : k % 7 == 6 ? .7 : 1)) };
});
const PROD = Array.from({ length: 40 }, (_, i) => {
  const v = rnd(2, 40), t = rnd(), c = t < .15 ? rnd(4, 14) : t < .72 ? rnd(20, 68) : rnd(80, 210);
  return { i: d2(i + 1), v, e: Math.round(v * c), k: rnd(15, 140) };
}).map(p => ({ ...p, c: p.e / p.v, r: p.e * p.k }));
const ENT = Array.from({ length: 26 }, (_, i) => Math.round(rnd(205, 255) * (i > 7 && i < 14 ? .84 : i > 16 ? 1.06 : 1)) * 1000);
const SAI = Array.from({ length: 26 }, (_, i) => Math.round(rnd(205, 235) + (i == 10 ? 70 : i == 12 ? 60 : 0)) * 1000);
const CLI = Array.from({ length: 40 }, (_, i) => {
  const h = Math.round(rnd(12, 60)), t = rnd(), x = t < .7 ? rnd(.1, 1.2) : t < .86 ? rnd(1.4, 2.3) : rnd(2.4, 4.4);
  return { i: d2(i + 1), h, u: Math.max(1, Math.round(h * x)), r: Math.round(rnd(18, 310)) * 1000 };
}).map(c => ({ ...c, x: c.u / c.h }));

const proj = l => soma(l.d) / 20 * 30, MIN = 150000;
const saldo = n => { let s = 320000; return ENT.map((_, t) => s += .7 * ENT[t] + (t >= n ? .3 * ENT[t - n] : 0) - SAI[t]); };
const cam = n => E('Caminhão', 'Truck') + nb + n, loja = l => E('Loja', 'Store') + nb + l.i;
const prod = p => E('Produto', 'Product') + nb + p.i, cli = c => E('Cliente', 'Client') + nb + c.i, seman = n => E('Semana', 'Week') + nb + n;

/* Topo: uma pergunta por vez, respondida pelas barras */
const P = () => [
  { id: 'frota', a: E('Frota', 'Fleet'), q: E('Qual caminhão custa mais para rodar?', 'Which truck costs the most to run?'), b: FROTA.map(f => ({ n: cam(f[0]), v: f[1], t: M(f[1]) + E(' por km', ' per km') })), ref: CPK, rt: E('Média da frota: ', 'Fleet average: ') + M(CPK), on: (b, i, A) => i == A.length - 1, l: A => `<b>${A.at(-1).n}</b> ${E('custa', 'costs')} ${M(A.at(-1).v)} ${E('por km', 'per km')}` },
  { id: 'vendas', a: E('Vendas', 'Sales'), q: E('Qual loja não vai bater a meta?', 'Which store will miss its target?'), b: LOJAS.map(l => ({ n: loja(l), v: proj(l) / l.m * 100, t: N(proj(l) / l.m * 100, 1) + E('% da meta', '% of target') })), ref: 100, rt: E('Meta', 'Target'), on: b => b.v < 100, l: (A, H) => E(`<b>${H.length} de ${A.length} lojas</b> devem fechar abaixo da meta`, `<b>${H.length} of ${A.length} stores</b> are on course to miss the target`) },
  { id: 'estoque', a: E('Estoque', 'Stock'), q: E('Qual produto está parado no estoque?', 'Which product is sitting in stock?'), b: PROD.map(p => ({ n: prod(p), v: p.c, t: N(p.c) + E(' dias de estoque', ' days of stock') })), ref: 60, rt: E('60 dias', '60 days'), on: b => b.v > 60, l: (A, H) => E(`<b>${H.length} de ${A.length} produtos</b> têm estoque para mais de 60 dias`, `<b>${H.length} of ${A.length} products</b> have more than 60 days of stock`) },
  { id: 'caixa', a: E('Caixa', 'Cash'), q: E('Em que semana o caixa aperta?', 'Which week does cash get tight?'), b: saldo(0).map((v, i) => ({ n: seman(i + 1), v: Math.max(v, 0), t: E('saldo de ', 'balance of ') + R(v) })), ns: 1, ref: MIN, rt: E('Mínimo: ', 'Minimum: ') + R(MIN), on: b => b.v < MIN, l: (A, H) => H.length ? `<b>${H[0].n}</b> ${E('é a primeira abaixo do mínimo', 'is the first below the minimum')}` : E('Nenhuma semana abaixo do mínimo', 'No week below the minimum') },
  { id: 'clientes', a: E('Clientes', 'Clients'), q: E('Qual cliente parou de comprar?', 'Which client stopped buying?'), b: CLI.map(c => ({ n: cli(c), v: c.x, t: N(c.x, 1) + E('× o intervalo normal', '× the usual gap') })), ref: 2, rt: E('2 vezes o intervalo normal', 'Twice the usual gap'), on: b => b.v >= 2, l: (A, H) => E(`<b>${H.length} de ${A.length} clientes</b> passaram do dobro do intervalo normal`, `<b>${H.length} of ${A.length} clients</b> are past twice their usual gap`) }
];
for (let i = 0; i < 40; i++) $('faixa').appendChild(document.createElement('i'));
const bs = [...document.querySelectorAll('.faixa i')];
let sel = 0;
function topo(k) {
  sel = k;
  const p = P()[k], A = p.ns ? p.b : p.b.sort((x, y) => x.v - y.v), mx = Math.max(p.ref, ...A.map(b => b.v)) * 1.02, H = A.filter((b, i) => p.on(b, i, A));
  $('h1').textContent = p.q; $('ir').href = '#' + p.id; $('leg').innerHTML = p.l(A, H);
  $('ref').style.bottom = p.ref / mx * 100 + '%'; $('ref').firstElementChild.textContent = p.rt;
  bs.forEach((e, i) => {
    const b = A[i];
    e.style.flexGrow = b ? 1 : 0; e.style.padding = b ? '' : 0; e.style.height = b ? b.v / mx * 100 + '%' : 0;
    e.title = b ? b.n + ': ' + b.t : '';
    e.style.setProperty('--c', b && p.on(b, i, A) ? 'var(--indigo)' : 'var(--cinza)');
  });
  $('faixa').setAttribute('aria-label', $('leg').textContent + '. ' + p.rt + '.');
  document.querySelectorAll('#abas button').forEach((b, i) => b.setAttribute('aria-pressed', i == k));
}

/* Peças dos gráficos em SVG */
const T = (x, y, t, a = 'start', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
const L = (p, c, w = 2.5, d = '') => `<polyline points="${p.map(q => q.map(z => z.toFixed(1)).join()).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${d && `stroke-dasharray="${d}"`}/>`;
const H = (x, y, z, c, w = 1, d = '') => `<line x1="${x}" x2="${z}" y1="${y}" y2="${y}" stroke="${c}" stroke-width="${w}" ${d && `stroke-dasharray="${d}"`}/>`;
const S = (id, h, f, r) => { const e = $(id), w = e.clientWidth; e.innerHTML = `<svg viewBox="0 0 ${w} ${h}" height="${h}" role="img" aria-label="${r}">${f(w)}</svg>`; };

function frota() {
  const a = MES.slice(12), b = MES.slice(0, 12), v = N((CPK / CPKA - 1) * 100, 1);
  $('r-frota').textContent = E(`Cada km ficou ${v}% mais caro em um ano: de ${M(CPKA)} para ${M(CPK)}`, `Each km became ${v}% more expensive in a year: from ${M(CPKA)} to ${M(CPK)}`);
  S('g-frota', 270, w => {
    const X = i => 8 + i * (w - 16) / 11, Y = v => 36 + (3 - v) / .7 * 190;
    const ms = E('dez jan fev mar abr mai jun jul ago set out nov', 'Dec Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov').split(' ');
    return H(0, 230, w, '#D3D8E6') + L(b.map((v, i) => [X(i), Y(v)]), '#9AA1B5') + L(a.map((v, i) => [X(i), Y(v)]), '#1B1457', 3.5)
      + a.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="#1B1457"><title>${ms[i]}: ${M(v)}, ${E('antes', 'before')} ${M(b[i])}</title></circle>` + (w > 420 || i % 2 == 0 ? T(X(i), 252, ms[i], i == 0 ? 'start' : i == 11 ? 'end' : 'middle') : '')).join('')
      + H(0, 10, 22, '#1B1457', 3.5) + T(30, 14, E('Últimos 12 meses', 'Last 12 months'), 'start', 'f') + H(160, 10, 182, '#9AA1B5', 2.5) + T(190, 14, E('12 anteriores', 'Previous 12'));
  }, E('Custo por km mês a mês, últimos 12 meses e 12 anteriores', 'Cost per km by month, last 12 months and previous 12'));
}

function vendas() {
  const s = $('loja').value, l = s === 't' ? { m: soma(LOJAS.map(x => x.m)), d: LOJAS[0].d.map((_, k) => soma(LOJAS.map(x => x.d[k]))) } : LOJAS[+s];
  const r = soma(l.d), p = proj(l), f = l.m - r, pc = N(p / l.m * 100, 1), n = s === 't' ? E('A rede', 'The chain') : loja(l);
  $('r-vendas').textContent = E(`${n} deve fechar em ${R(p)}, ${pc}% da meta. `, `${n} is on course for ${R(p)}, ${pc}% of target. `)
    + (f > 0 ? E(`Precisa vender ${R(f / 10)} por dia; hoje faz ${R(r / 20)}.`, `It needs ${R(f / 10)} a day; today it makes ${R(r / 20)}.`) : E('A meta já foi batida.', 'The target has already been met.'));
  S('g-vendas', 270, w => {
    const mx = Math.max(l.m, p) * 1.12, X = d => d * (w - 6) / 30, Y = v => 236 - v / mx * 210; let a = 0;
    const q = [[X(0), Y(0)]].concat(l.d.map((v, i) => [X(i + 1), Y(a += v)]));
    return H(0, 236, w, '#D3D8E6') + H(0, Y(l.m), w, '#0F6F57', 2, '6 5') + T(0, Y(l.m) - 8, E('Meta: ', 'Target: ') + R(l.m)) + L(q, '#1B1457', 3.5) + L([q[20], [X(30), Y(p)]], '#1B1457', 2.5, '3 5')
      + `<circle cx="${q[20][0]}" cy="${q[20][1]}" r="5" fill="#1B1457"/><circle cx="${X(30)}" cy="${Y(p)}" r="5" fill="#fff" stroke="#1B1457" stroke-width="2.5"/>`
      + T(w > 420 ? X(20) + 8 : w, q[20][1] + 24, E('Vendido: ', 'Sold: ') + R(r), w > 420 ? 'start' : 'end', 'f') + T(0, 258, E('1/11', 'Nov 1')) + T(X(20), 258, E('20/11', 'Nov 20'), 'middle') + T(w, 258, E('30/11', 'Nov 30'), 'end');
  }, E('Vendas acumuladas no mês, projeção e meta', 'Sales to date, projection and target'));
}

function estoque() {
  const a = +$('alvo').value, A = PROD.filter(p => p.c > a), x = soma(A.map(p => (p.c - a) * p.v * p.k)), F = PROD.filter(p => p.c < 15), top = Math.max(...PROD.map(p => p.r));
  $('alvo-v').textContent = a;
  $('r-estoque').textContent = E(`${pl(A.length, 'produto passa', 'produtos passam')} de ${a} dias e ${A.length == 1 ? 'guarda' : 'guardam'} ${R(x)} além do necessário. ${pl(F.length, 'produto acaba', 'produtos acabam')} em menos de 15 dias.`,
    `${pl(A.length, 'product exceeds', 'products exceed')} ${a} days and ${A.length == 1 ? 'holds' : 'hold'} ${R(x)} more than needed. ${pl(F.length, 'product runs', 'products run')} out in under 15 days.`);
  S('g-estoque', 304, w => {
    const X = v => 10 + v / 220 * (w - 20), Y = v => 262 - v / (top * 1.08) * 230;
    return `<rect x="${X(a)}" y="22" width="${w - X(a)}" height="240" fill="#1B1457" opacity=".06"/>` + H(0, 262, w, '#D3D8E6') + T(0, 12, E('Valor em estoque, até ', 'Stock value, up to ') + R(top))
      + PROD.map(p => `<circle cx="${X(p.c)}" cy="${Y(p.r)}" r="6.5" fill="${p.c > a ? '#1B1457' : p.c < 15 ? '#C8102E' : '#9AA1B5'}" stroke="#F3F5F9" stroke-width="1.5"><title>${prod(p)}: ${N(p.c)} ${E('dias', 'days')}, ${R(p.r)}</title></circle>`).join('')
      + T(X(0), 280, '0') + T(X(a), 280, a + E(' dias', ' days'), 'middle', 'f') + T(w, 280, E('220 dias', '220 days'), 'end')
      + `<circle cx="6" cy="298" r="5" fill="#C8102E"/>${T(16, 302, E('Vai faltar', 'Running out'))}<circle cx="106" cy="298" r="5" fill="#1B1457"/>${T(116, 302, E('Está sobrando', 'Too much'))}`;
  }, E('Produtos por dias de estoque e valor', 'Products by days of stock and value'));
}

function caixa() {
  const n = +$('atraso').value, s = saldo(n), z = saldo(0), i = s.findIndex(v => v < MIN), m = Math.min(...s), k = s.indexOf(m) + 1;
  $('atraso-v').textContent = pl(n, E('semana', 'week'), E('semanas', 'weeks'));
  $('r-caixa').textContent = (i < 0 ? E('O saldo fica acima do mínimo nas 26 semanas. ', 'The balance stays above the minimum for all 26 weeks. ') : E(`O saldo fica abaixo do mínimo na semana ${i + 1}. `, `The balance falls below the minimum in week ${i + 1}. `))
    + E(`O pior ponto é ${R(m)}, na semana ${k}.`, `The lowest point is ${R(m)}, in week ${k}.`);
  S('g-caixa', 270, w => {
    const hi = 460000, lo = -260000, X = t => 6 + t * (w - 12) / 25, Y = v => 14 + (hi - v) / (hi - lo) * 224;
    return H(0, Y(0), w, '#9AA1B5') + T(w, Y(0) - 6, E('Zero', 'Zero'), 'end') + H(0, Y(MIN), w, '#0F6F57', 2, '6 5') + T(w, Y(MIN) - 7, E('Mínimo', 'Minimum'), 'end')
      + (n ? L(z.map((v, t) => [X(t), Y(v)]), '#9AA1B5', 2) : '') + L(s.map((v, t) => [X(t), Y(v)]), '#1B1457', 3.5)
      + s.map((v, t) => `<circle cx="${X(t)}" cy="${Y(v)}" r="${v < MIN ? 5 : 3}" fill="${v < MIN ? '#C8102E' : '#1B1457'}"><title>${seman(t + 1)}: ${R(v)}</title></circle>`).join('')
      + T(0, 262, seman(1)) + T(w / 2, 262, seman(13), 'middle') + T(w, 262, seman(26), 'end');
  }, E('Saldo de caixa previsto por semana', 'Forecast cash balance by week'));
}

let fx = 2;
function clientes() {
  const A = CLI.filter(c => c.x >= fx).sort((a, b) => b.r - a.r), t = R(soma(A.map(c => c.r))), th = (s, n) => `<th scope="col"${n ? ' class="n"' : ''}>${s}</th>`;
  $('r-clientes').textContent = E(`${pl(A.length, 'cliente sumiu', 'clientes sumiram')}. Juntos, compraram ${t} nos últimos 12 meses.`, `${pl(A.length, 'client has', 'clients have')} gone quiet. Together they bought ${t} in the last 12 months.`);
  $('g-clientes').innerHTML = `<table><thead><tr>${th(E('Cliente', 'Client'))}${th(E('Intervalo normal', 'Usual gap'), 1)}${th(E('Sem comprar há', 'Last order'), 1)}${th(E('Comprou em 12 meses', 'Bought in 12 months'), 1)}</tr></thead><tbody>`
    + A.slice(0, 6).map(c => `<tr><td>${cli(c)}</td><td class="n">${c.h} ${E('dias', 'days')}</td><td class="n">${c.u} ${E('dias', 'days ago')}</td><td class="n">${R(c.r)}</td></tr>`).join('') + '</tbody></table>';
  document.querySelectorAll('#op button').forEach(b => { b.textContent = N(+b.value, b.value % 1 ? 1 : 0) + E(' vezes o normal', '× the usual gap'); b.setAttribute('aria-pressed', +b.value == fx); });
}

/* Montagem, idioma e eventos */
const tudo = () => { frota(); vendas(); estoque(); caixa(); };
const botao = (pai, f) => { const b = document.createElement('button'); b.type = 'button'; b.onclick = f; $(pai).appendChild(b); return b; };
for (let i = 0; i < 5; i++) botao('abas', () => topo(i));
[1.5, 2, 3].forEach(v => botao('op', () => { fx = v; clientes(); }).value = v);
$('loja').innerHTML = '<option value="t"></option>' + LOJAS.map((l, i) => `<option value="${i}"></option>`).join('');
$('loja').onchange = vendas; $('alvo').oninput = estoque; $('atraso').oninput = caixa;

const TR = [...document.querySelectorAll('[data-en]')].map(e => [e, e.textContent, e.dataset.en]);
const ALT = [...document.querySelectorAll('[data-en-label]')].map(e => { const a = e.hasAttribute('alt') ? 'alt' : 'aria-label'; return [e, a, e.getAttribute(a), e.dataset.enLabel]; });
function idioma(v) {
  en = v;
  document.documentElement.lang = E('pt-BR', 'en');
  document.title = E('Flux | Dados que respondem perguntas do negócio', 'Flux | Data that answers business questions');
  TR.forEach(([e, p, i]) => e.textContent = E(p, i));
  ALT.forEach(([e, a, p, i]) => e.setAttribute(a, E(p, i)));
  $('lang').textContent = E('EN', 'PT'); $('lang').setAttribute('aria-label', E('View in English', 'Ver em português')); $('lang').lang = E('en', 'pt-BR');
  document.querySelectorAll('#abas button').forEach((b, i) => b.textContent = P()[i].a);
  [...$('loja').options].forEach((o, i) => o.textContent = i ? loja(LOJAS[i - 1]) : E('Todas as lojas', 'All stores'));
  topo(sel); clientes(); tudo();
}
$('lang').onclick = () => {
  idioma(!en);
  const u = new URL(location.href); en ? u.searchParams.set('lang', 'en') : u.searchParams.delete('lang');
  try { history.replaceState(null, '', u); } catch (e) { /* arquivo local */ }
};
idioma(new URLSearchParams(location.search).get('lang') === 'en');
let lw = innerWidth;
addEventListener('resize', () => { if (innerWidth != lw) { lw = innerWidth; tudo(); } });
