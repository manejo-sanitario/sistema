/* Guarda o sistema no aparelho para abrir e lançar registros sem internet.
   Os dados vão para o servidor pela fila do próprio app quando a conexão volta. */
const VERSAO = 'msa-v219';
const N = VERSAO.replace(/\D/g, '');   // v167: a página pede css/app.css?v=N e js/tudo.js?v=N (o montar.js põe o número na index.html)
const ARQUIVOS = ['index.html', 'css/app.css?v=' + N, 'js/config.js', 'js/tudo.js?v=' + N, 'js/tela/inicio.js?v=' + N, 'js/api-demo.js?v=' + N,
  'js/vendor/supabase-2.117.2.js', 'js/vendor/qrcode-generator-2.0.4.js', 'assets/icon-192.png', 'assets/escudo.svg', 'assets/icone.svg', 'assets/mapa-rn.json', 'manifest.webmanifest',
  'assets/fontes/barlow-latin-400-normal.woff2', 'assets/fontes/barlow-latin-500-normal.woff2', 'assets/fontes/barlow-latin-600-normal.woff2', 'assets/fontes/barlow-latin-700-normal.woff2',
  'assets/fontes/eb-garamond-latin-400-normal.woff2', 'assets/fontes/eb-garamond-latin-400-italic.woff2', 'assets/fontes/eb-garamond-latin-700-normal.woff2'];
const PARTES = ["ajuda-4QTJ4LGV.js","cadastro_link-LVQ55O5K.js","chunk-LMAZIO4U.js","chunk-WGMNADOA.js","fazenda-P6FUTI66.js","gestao_tudo-2DMQEERD.js","impressao_qr-FKK4RUWZ.js","relatorio_saida-EHUTONMQ.js"]; /* GERADO pelo montar.js: as partes de js/tela/ (v195) */
/* v195: a tela em partes (js/tela/). O nome de cada parte leva o resumo do conteúdo: a parte que não mudou de uma versão para a outra é
   copiada da cópia antiga do aparelho, sem baixar de novo; só a que mudou vem da internet. */
const EXTERNOS = [];   // desde a v4 as fontes ficam no próprio sistema
/* R8 (auditoria de 16/11/2026): a página só vale como cópia se pedir os arquivos DESTA versão (css/app.css?v=N e js/tudo.js?v=N, ou
   js/simulacao.js?v=N na simulação). Senão uma página nova (publicada enquanto este service worker ainda é o velho) ficava guardada sem
   o tudo.js que ela pede, e sem internet o sistema abria em branco. */
const pedeMinhaVersao = t => {
  const s = String(t || ''), n = N;
  return s.includes('app.css?v=' + n + '"') && (s.includes('tudo.js?v=' + n + '"') || s.includes('simulacao.js?v=' + n + '"'));
};
/* auditoria de 11/12/2026 (04-A1, 04-A2): na PRIMEIRA instalação os arquivos vêm do cache do navegador (a página acabou de baixá-los;
   antes o 'reload' baixava tudo de novo: ~370 KB a mais). Numa versão nova, o que não leva a versão no endereço vem da internet sem
   passar pelo cache do navegador (senão podia guardar arquivo velho), e as bibliotecas e fontes, cujo nome já diz o conteúdo, são
   copiadas da cópia anterior do aparelho. */
const FIXOS = u => /^js\/vendor\/.+-\d[\d.]*\.js$|^assets\/fontes\//.test(u);
const baixar = async (u, primeira) => {
  const r = FIXOS(u) ? await caches.match(u) : null;
  if (r && r.ok) return r;
  const x = await fetch(new Request(u, { cache: primeira || /\?v=/.test(u) ? 'default' : 'reload' }));
  if (!x.ok) throw new Error(u + ': ' + x.status);
  return x;
};
async function instalar() {
  const primeira = !(await caches.keys()).some(k => /^msa-v/.test(k) && k !== VERSAO);
  const c = await caches.open(VERSAO);
  await Promise.all(ARQUIVOS.map(u => baixar(u, primeira).then(x => c.put(u, x))));
  /* v195: a parte da tela que não mudou de uma versão para a outra é copiada da cópia antiga do aparelho */
  await Promise.all(PARTES.map(f => 'js/tela/' + f).map(u => caches.match(u).then(r => (r && r.ok ? c.put(u, r)
    : fetch(new Request(u, { cache: primeira ? 'default' : 'reload' })).then(x => { if (!x.ok) throw new Error(u + ': ' + x.status); return c.put(u, x); })))));
  /* a index.html baixada tem de ser desta versão: se o site ainda está sendo publicado (página velha com o service worker novo), a
     instalação falha e tenta de novo na próxima verificação, em vez de guardar uma mistura */
  const r = await c.match('index.html');
  if (!pedeMinhaVersao(r && (await r.text()))) throw new Error('index.html não é da versão ' + VERSAO);
}
self.addEventListener('install', e => e.waitUntil(instalar().then(() => self.skipWaiting()).catch(x => caches.delete(VERSAO).then(() => { throw x; }))));
/* R24: só apaga as cópias deste sistema (msa-v…) de versões anteriores; cache de outro site da mesma origem não é tocado */
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^msa-v/.test(k) && k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())));
/* R9/R25: só resposta boa (ok) entra no cache, e falha ao gravar (aparelho cheio) não derruba a resposta; resposta de outra origem sem
   leitura ("opaque") nunca é guardada (não há origem externa) */
const guardar = (req, r) => { if (r && r.ok) { const c = r.clone(); caches.open(VERSAO).then(x => x.put(req, c)).catch(() => {}); } return r; };
/* a página: só guarda se for desta versão (R8) */
const guardarPagina = (k, r) => { if (r && r.ok) { const c = r.clone(); r.clone().text().then(t => { if (pedeMinhaVersao(t)) guardar(k, c); }).catch(() => {}); } return r; };
// internet com prazo: se não responder em ms milissegundos, usa a cópia do aparelho (se houver)
// chave: com que nome guardar (a página vai sempre como "index.html"/"simulacao.html", sem o endereço com ?cadastro=<código> ou ?muda=…:
// o código do link de cadastro ficava guardado no aparelho e cada muda virava uma cópia nova; verificação completa de 14/11/2026)
const comPrazo = (req, ms, chave) => new Promise((ok, falha) => {
  const k = chave || req;
  let feito = false; const t = setTimeout(() => caches.match(k).then(r => { if (r && !feito) { feito = true; ok(r); } }), ms);
  /* R9: resposta 404/5xx não vale: usa a cópia boa; sem cópia, mostra a resposta do servidor mesmo assim */
  fetch(req).then(r => { clearTimeout(t); if (r.ok) { guardarPagina(k, r); if (!feito) { feito = true; ok(r); } } else caches.match(k).then(c => { if (!feito) { feito = true; ok(c || r); } }); })
    .catch(() => { clearTimeout(t); caches.match(k).then(r => { if (!feito) { feito = true; r ? ok(r) : falha(); } }); });
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const proprio = u.origin === location.origin;
  if (!proprio && !EXTERNOS.includes(u.hostname)) return;   // API do Supabase passa direto
  if (proprio && u.pathname.includes('/manuais/')) return;
  if (proprio && u.pathname.includes('/js/vendor/ocr-')) return;   // v219: leitor da lista por foto (~5 MB): só quem usa baixa, da internet   // manuais em PDF: sempre da internet, não ocupam o aparelho
  // a página: internet com prazo de 3 s (para pegar versão nova); sem sinal, abre a guardada
  if (e.request.mode === 'navigate') {
    /* a simulação (simulacao.html) nunca cai na página do sistema real: sem sinal, avisa (antes abria a index.html guardada no
       endereço da simulação, e a pessoa podia entrar no sistema de verdade achando que treinava; revisão de 10/11/2026) */
    const sim = /\/simulacao\.html$/.test(u.pathname);
    e.respondWith(comPrazo(e.request, sim ? 8000 : 3000, sim ? 'simulacao.html' : 'index.html').catch(() => sim
      ? new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Simulação sem internet</title><body style="font:16px system-ui;padding:24px;max-width:36em;margin:auto"><h1>A simulação precisa de internet</h1><p>A página de treino não fica guardada no aparelho. Tente de novo quando houver sinal.</p><p><a href="./">Abrir o sistema</a></p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
      : caches.match('index.html')));
    return;
  }
  /* auditoria de robustez de 23/11/2026: o config.js (endereço e chave pública do banco) vem da internet primeiro, com a cópia como
     reserva; antes, trocar a chave só chegava aos aparelhos com uma versão nova do sw.js */
  if (proprio && /\/js\/config\.js$/.test(u.pathname)) {
    e.respondWith(comPrazo(e.request, 3000, 'js/config.js').catch(() => caches.match('js/config.js').then(r => r || Response.error())));
    return;
  }
  // arquivos do sistema, biblioteca e fontes: abre do aparelho na hora; o que não estiver guardado vem da internet
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(x => guardar(e.request, x)))
    .catch(() => (proprio ? caches.match(e.request) : Promise.resolve()).then(r => r || Response.error())));
});

/* v137 (verificação completa de 14/11/2026): o toque no aviso abre a seção do assunto (antes, sempre a primeira tela). As etiquetas
   (tag) são as que o banco manda em avisar() (05_avisos_e_fotos.sql); etiqueta sem seção abre o sistema onde estava. */
const ABA_DO_AVISO = { conferir: 'procedimentos', aval: 'equipe', 'aval-ok': 'equipe', 'aval-dev': 'equipe', 'bolsa-lembrete': 'equipe', famacha: 'pesquisa', 'resumo-dia': 'calendario', 'gestao-aprovar': 'gaprovar', 'gestao-aprovado': 'gacoes', 'gestao-devolvido': 'gacoes', 'rt-marcada': 'gacessos' };
const abaDoAviso = tag => ABA_DO_AVISO[String(tag || '')] || '';
/* 05/11/2026: avisos no celular. O servidor manda só { titulo, corpo, tag } (sem nome de animal nem de pessoa). Tocar no aviso abre o sistema. */
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { corpo: e.data ? e.data.text() : '' }; }
  const op = { body: String(d.corpo || '').slice(0, 200), icon: 'assets/icon-192.png', badge: 'assets/icon-192.png', data: { url: './' + (abaDoAviso(d.tag) ? '#' + abaDoAviso(d.tag) : ''), aba: abaDoAviso(d.tag) }, lang: 'pt-BR' };
  if (d.tag) { op.tag = String(d.tag).slice(0, 60); op.renotify = true; }   // o mesmo assunto troca o aviso anterior em vez de empilhar
  const titulo = String(d.titulo || 'Manejo Sanitário').slice(0, 60);
  /* além da notificação, avisa a página aberta (ela busca os dados novos na hora) */
  e.waitUntil(self.registration.showNotification(titulo, op).then(() => self.clients.matchAll({ type: 'window', includeUncontrolled: true }))
    .then(l => l.forEach(c => c.postMessage({ chegouAviso: true, titulo, corpo: op.body, tag: op.tag || '' }))));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => {
    const dados = e.notification.data || {};
    const j = l.find(c => c.url.startsWith(self.registration.scope));
    if (j) { if (dados.aba) j.postMessage({ abrirAba: dados.aba }); return j.focus(); }
    return self.clients.openWindow(dados.url || './');
  }));
});
