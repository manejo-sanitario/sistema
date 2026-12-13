/* Vigia da abertura (auditoria completa de 12/12/2026): na primeira visita, se um arquivo principal do sistema não chega (internet que
   oscila) ou o sistema não abre em 25 s, a tela parava para sempre em "Abrindo o sistema…". Agora diz o que houve e oferece
   "Tentar de novo". Arquivo à parte, pedido antes de tudo: se o tudo.js ou a tela não chegam, este já está aqui. Sem dependências. */
(function () {
  const PRAZO = 25000;
  let feito = false;
  function aberto() {
    const c = document.getElementById('carregando');
    /* aberto: a tela de entrada, o sistema, a página da muda ou do link de cadastro escondem o aviso; depois de entrar ele volta como
       "Carregando os dados…" (classe dados), que tem o seu próprio tratamento */
    return !c || c.hidden || c.classList.contains('dados');
  }
  function falhou() {
    if (feito || aberto()) return;
    feito = true;
    const c = document.getElementById('carregando'),
      t = document.getElementById('carregando-txt');
    if (!c || !t) return;
    c.classList.add('falhou');
    t.textContent = 'Não consegui abrir o sistema. Confira a internet e tente de novo.';
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'b p cg-de-novo';
    b.textContent = 'Tentar de novo';
    b.addEventListener('click', function () {
      location.reload();
    });
    t.insertAdjacentElement('afterend', b);
    try {
      b.focus();
    } catch (e) {
      /* sem foco */
    }
  }
  window.addEventListener(
    'error',
    function (e) {
      const el = e && e.target;
      if (el && el.tagName === 'SCRIPT' && /js\/(tudo|tela\/)/.test(el.src || '')) setTimeout(falhou, 300);
    },
    true
  );
  /* módulo da tela que não chega não dispara o "error" acima em todo navegador: o prazo cobre */
  setTimeout(falhou, PRAZO);
  window.SQC = window.SQC || {};
  window.SQC._aberturaFalhou = falhou; /* para os testes */
})();
