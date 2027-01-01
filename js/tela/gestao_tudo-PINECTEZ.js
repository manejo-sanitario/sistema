import{$ as z,IC_EIXO as za,IC_LIXO as to,IC_SX as j,brl as N,by as ka,demo as no,dt as h,gravarRegistro as Ia,hoje as R,iso as E,janela as Ta,link as Ba,mesExtenso as W,render as ca,secoesDaDirecao as io,tabela as Da,toast as L}from"./chunk-BMPIPD77.js";var fa=window.SQC=window.SQC||{},{html:c,cru:x}=fa.html,pa=fa.dados,q=fa.regras,$=fa.estado,U=o=>N(o).replace("R$ ","R$\xA0"),aa=(o,a,e)=>`${o.toLocaleString("pt-BR")} ${o===1?a:e}`,Qa={acao:["A\xE7\xE3o","bandeira"],divulgacao:["Divulga\xE7\xE3o","olho"],parceria:["Parceria","gente"]},ro={gconquistas:"Ver as conquistas",gacoes:"Ir para A\xE7\xF5es",gnumeros:"Ir para N\xFAmeros do m\xEAs"},sa=o=>q.rsCurto(o),Ra=o=>o>=100?100:Math.max(0,Math.min(99,Math.round(o||0))),I=(o,a,e,s,n,t)=>{const m=2*Math.PI*18,p=Ra(o),u=c`<span class="dx-kpi-topo"
      ><span class="dx-anel" aria-hidden="true"
        ><svg viewBox="0 0 44 44" width="52" height="52" focusable="false">
          <circle cx="22" cy="22" r="18" class="tr" />
          ${p>0&&c`<circle
            cx="22"
            cy="22"
            r="18"
            class="pg"
            stroke-dasharray="${(m*p/100).toFixed(2)} ${m.toFixed(2)}"
            transform="rotate(-90 22 22)"
          />`}</svg
        ><b>${p}%</b></span
      ><span class="dx-kpi-n"><b class="${String(a).length>6?"dx-lg":""}">${a}</b><small>${e}</small></span></span
    ><span class="dx-kpi-r">${s}</span><span class="medidor fino" aria-hidden="true"><i style="width:${p}%"></i></span
    ><span class="dx-kpi-s">${n}</span>`;return t?c`<button type="button" class="dx-kpi" data-tab="${t}">${u}</button>`:c`<div class="dx-kpi">${u}</div>`};function lo(o){const a=o.ciclo,e=[];for(let n=+a.ini.slice(0,4);n<=+a.fim.slice(0,4);n++)e.push(n);const s=+E(R()).slice(0,4);return c`<div class="head dx-cab gs-cab">
    <div>
      <h2>Gestão do campus</h2>
      <p>
        Ciclo de ${h(a.ini)} a ${h(a.fim)} · ${a.pct}% do tempo ·
        ${a.faltam>1?c`faltam ${a.faltam.toLocaleString("pt-BR")} dias`:a.faltam===1?"falta 1 dia":"encerrado"}
      </p>
    </div>
    <div
      class="linha-tempo-mini"
      role="img"
      aria-label="${c`Ano ${Math.max(1,Math.min(e.length,s-e[0]+1))} de ${e.length} do ciclo`}"
      style="--n:${e.length}"
    >
      ${e.map(n=>c`<span class="${n<s?"passou":n===s?"agora":""}" title="${n}"></span>`)}
    </div>
  </div>`}function co(o,a){const e=q.direcao($.eu),s=E(R()),n=[];e&&o.esperando>0&&n.push(["pend","Aprovar",`${aa(o.esperando,"lan\xE7amento espera","lan\xE7amentos esperam")} a sua aprova\xE7\xE3o`,"S\xF3 entra no painel o que a Dire\xE7\xE3o-Geral aprova.","","gaprovar"]);const t=e?0:($.db.acoes_gestao||[]).concat($.db.numeros_gestao||[]).filter(u=>u.aprovacao==="Enviado"&&u.criado_por===$.eu.id).length;t&&n.push(["pend","Aprova\xE7\xE3o",`${aa(t,"lan\xE7amento seu","lan\xE7amentos seus")} esperando aprova\xE7\xE3o da Dire\xE7\xE3o-Geral`,"Entra no painel assim que for aprovado.","","gacoes","ver"]),[["acoes_gestao","gacoes",u=>u.titulo],["numeros_gestao","gnumeros",u=>`${u.indicador} \xB7 ${W(u.mes)}`]].forEach(([u,r,b])=>($.db[u]||[]).filter(l=>l.aprovacao==="Devolvido"&&(e||l.criado_por===$.eu.id)).forEach(l=>n.push(["pend","Devolvido",b(l),l.motivo||"Corrija e envie de novo.","",r]))),($.db.acoes_gestao||[]).filter(u=>u.aprovacao==="Aprovado"&&u.situacao!=="Feito"&&u.fim&&u.fim<s).sort((u,r)=>u.fim<r.fim?-1:1).forEach(u=>n.push(["bad","Prazo vencido",u.titulo,`${q.eixosDe(u).join(", ")}${u.setor?" \xB7 "+u.setor:""}`,u.fim,"gacoes"]));const m=(()=>{const u=new Date(s+"T12:00");return u.setDate(1),u.setMonth(u.getMonth()-1),E(u).slice(0,8)+"01"})();m>=pa.GESTAO.CICLO.ini.slice(0,8)+"01"&&!($.db.numeros_gestao||[]).some(u=>u.mes===m&&q.tipoIndicador(u.indicador)==="custo")&&n.push(["pend","N\xFAmeros do m\xEAs",`Nenhum custo lan\xE7ado em ${W(m)}`,"Energia, \xE1gua e contratos do m\xEAs passado: a fatura chega no come\xE7o do m\xEAs.","","gnumeros"]),a&&a.semConsumo&&n.push(["pend","Carbono",`Nenhum consumo lan\xE7ado nos 12 meses at\xE9 ${W(m)}`,"O balan\xE7o de carbono usa s\xF3 os meses j\xE1 fechados (o m\xEAs corrente entra quando fechar). Sem os kWh e os litros de combust\xEDvel, conta s\xF3 o rebanho.","","gnumeros"]);const p=u=>{const r=Math.round((new Date(u+"T12:00")-new Date(s+"T12:00"))/864e5);return r<0?`venceu h\xE1 ${aa(-r,"dia","dias")}`:r===0?"hoje":`em ${aa(r,"dia","dias")}`};return c`<section class="at panel ${n.some(u=>u[0]==="bad")?"crit":n.length?"pend":""}" aria-label="O que pede atenção">
    <div class="at-cab">
      <h2 class="sx c-terra">${x(j.atencao)}O que pede atenção</h2>
      <span class="chip">${n.length?aa(n.length,"aviso","avisos"):"nada pendente"}</span>
    </div>
    ${n.length?c`<div class="at-col" aria-hidden="true"><span>Problema</span><span>Prazo</span><span></span></div>
          ${(()=>{const u=g=>c`<li class="at-item ${g[0]}">
                  <div class="at-txt">
                    <span class="at-tag">${g[0]==="bad"?"Urgente":"Aten\xE7\xE3o"} · ${g[1]}</span><b>${g[2]}</b
                    ><span class="small">${g[3]}</span>
                  </div>
                  <div class="at-prazo">
                    ${g[4]?c`${h(g[4])}<small>${p(g[4])}</small>`:c`<span class="at-sem">sem prazo</span>`}
                  </div>
                  <div class="at-acao">${g[6]==="ver"?c`<button class="b" data-tab="${g[5]}">Ver</button>`:c`<button class="b res" data-tab="${g[5]}">Resolver</button>`}</div>
                </li>`,r=Math.max(10,n.filter(g=>g[0]==="bad").length),b=n.filter(g=>g[0]==="bad").concat(n.filter(g=>g[0]!=="bad")),l=n.length-r;return c`<ul class="at-lista">${(l>0?b:n).slice(0,r).map(u)}</ul>${l>0&&c`<details class="at-mais" id="at-mais"${$.atMais?x(" open"):""}><summary>Ver mais ${l} ${l===1?"aviso":"avisos"}</summary><ul class="at-lista">${b.slice(r).map(u)}</ul></details>`}`})()}`:c`<p class="small">Nada esperando aprovação, nenhum prazo vencido, números do mês passado lançados.</p>`}
  </section>`}function po(o){if(o===void 0)return c`<section class="panel box gs-sug">
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;const a=q.sugestoesGestao($.db,o||{},E(R())),e=s=>c`<li class="gs-sg ${s.tipo}">
      <span class="gs-sg-i" aria-hidden="true">${x(j[Qa[s.tipo][1]])}</span>
      <div>
        <span class="gs-sg-t">${Qa[s.tipo][0]}</span><b>${s.titulo}</b>
        <p>${s.porque}</p>
        ${s.aba&&c`<button type="button" class="b gs-sg-b" data-tab="${s.aba}">${ro[s.aba]}</button>`}
      </div>
    </li>`;return c`<section class="panel box gs-sug" aria-labelledby="gs-sug-t">
    <div class="at-cab">
      <h2 class="sx c-roxo" id="gs-sug-t">${x(j.lupa)}Sugestões para a gestão</h2>
      <span class="chip">${a.length?aa(a.length,"sugest\xE3o","sugest\xF5es"):"sem dados ainda"}</span>
    </div>
    <p class="small">Ações, divulgação e parcerias tiradas do que já foi lançado no sistema: cada uma diz o número de onde veio.</p>
    ${a.length?c`<ul class="gs-sgs">
            ${a.slice(0,6).map(e)}
          </ul>
          ${a.length>6&&c`<details class="dx-como gs-sg-mais">
            <summary>Ver as outras ${a.length-6}</summary>
            <ul class="gs-sgs">
              ${a.slice(6).map(e)}
            </ul>
          </details>`}`:c`<p>As sugestões aparecem quando houver ações, números do mês, produção ou atividades lançados.</p>`}
  </section>`}function mo(o){if(o===void 0)return"";const a=q.conquistasGestao($.db,o||{},E(R())),e=a.marcos.filter(n=>n.feito).reduce((n,t)=>n+(t.de||1),0),s=a.linha[0]&&a.linha[0].itens[0];return c`<section class="panel box gs-cq" aria-labelledby="gs-cq-t">
    <div class="at-cab">
      <h2 class="sx c-ouro" id="gs-cq-t">${x(j.bandeira)}Conquistas do ciclo</h2>
      <span class="chip ${e?"ok":""}">${aa(e,"marco alcan\xE7ado","marcos alcan\xE7ados")}</span>
    </div>
    <p>${a.texto||"Quando uma a\xE7\xE3o for marcada como feita e aprovada, ela vira conquista."}</p>
    ${s&&c`<p class="small">A mais recente: ${s.titulo} (${h(s.fim)}).</p>`}
    <div class="acts gs-cq-a"><button type="button" class="b p" data-tab="gconquistas">Ver as conquistas</button></div>
  </section>`}function uo(o){const a=q.planoAndamento($.db,o||null,E(R())),e=a.total?Math.round(100*a.feito/a.total):0,s=a.dims.slice().sort((n,t)=>n.feito/n.total-t.feito/t.total)[0];return c`<section class="panel box gs-pl" aria-labelledby="gs-pl-t">
    <h3 class="sx c-mar" id="gs-pl-t">${x(j.alvo)}Plano de ação da gestão</h3>
    <p class="gs-pl-n"><b>${a.feito}</b> de ${a.total} ações do plano contempladas (${e}%)</p>
    <span class="medidor" role="img" aria-label="${c`${e}% das ações do plano contempladas`}"><i style="width:${e}%"></i></span>
    <p class="small">
      ${a.andamento+a.planejado>0&&c`${a.andamento+a.planejado} em andamento ou planejadas. `}${s&&c`Dimensão com menos: ${s.nome} (${s.feito} de ${s.total}).`}
    </p>
    <div class="acts gs-cq-a"><button type="button" class="b" data-tab="gplano">Ver o plano</button></div>
  </section>`}function go(o){const a=o.orcamento,e=s=>U(s);return c`<section class="panel box gs-orc" aria-labelledby="gs-orc-t">
    <h3 class="sx c-ouro" id="gs-orc-t">${x(j.moeda)}Orçamento de ${a.ano}</h3>
    ${a.previsto>0?c`<p class="gs-pl-n"><b>${a.pct}%</b> executado · ${a.anterior?`ano encerrado${a.meses<12?", falta lan\xE7ar dezembro ou outro m\xEAs":""}`:`${a.tempo}% do ano at\xE9 o m\xEAs passado`}</p>
          <div class="medidor gs-orc-m" role="img" aria-label="${c`Executado ${a.pct}% do orçamento; ${a.tempo}% do ano até o mês passado`}">
            <i style="width:${Math.min(100,a.pct)}%"></i><span class="gs-orc-t" style="left:${a.tempo}%"></span>
          </div>
          <p class="small">
            ${e(a.executado)} de
            ${e(a.previsto)}${a.meses?c` · despesa de ${a.meses} ${a.meses===1?"m\xEAs":"meses"} lançada`:""}.
            ${a.anterior?"O quadro passa para o ano novo quando o or\xE7amento dele (LOA) for lan\xE7ado.":a.pct+10<a.tempo?"A execu\xE7\xE3o est\xE1 atr\xE1s do tempo do ano: vale conferir o que falta empenhar.":a.pct>a.tempo+10?"A execu\xE7\xE3o est\xE1 \xE0 frente do tempo do ano. Contratos continuados costumam ser empenhados por estimativa no come\xE7o do ano; confira se o resto chega ao fim do ano.":"A execu\xE7\xE3o acompanha o tempo do ano."}
          </p>`:c`<p class="small">
          Lance em “Números do mês” o orçamento do campus no ano (LOA) e, a cada mês, a despesa executada (empenhada): aqui aparece quanto
          do orçamento já foi executado, comparado com o tempo do ano.
        </p>`}
    <div class="acts gs-cq-a">
      ${a.anterior&&c`<button type="button" class="b" data-new="numeros_gestao" data-pre="indicador:Orçamento do campus no ano (LOA)">
          Lançar o orçamento de ${a.ano+1}
        </button>`}
      <button
        type="button"
        class="b"
        data-new="numeros_gestao"
        data-pre="${a.previsto>0?"indicador:Despesa executada no m\xEAs (empenhada)":"indicador:Or\xE7amento do campus no ano (LOA)"}"
      >
        ${a.previsto>0?"Lan\xE7ar a despesa do m\xEAs":"Lan\xE7ar o or\xE7amento do ano"}
      </button>
    </div>
  </section>`}function $o(o){if(o===void 0)return c`<div class="esq-l" aria-busy="true"><span></span><span></span><span></span></div>`;if(!o)return c`<p class="small">Os números da fazenda e do manejo aparecem aqui depois que o script 24 for rodado no banco.</p>`;const a=o.manejo||{},e=o.mudas||{},s=l=>(Math.round((+l||0)*10)/10).toLocaleString("pt-BR",{maximumFractionDigits:1}),n=[],t={L:"litros",kg:"kg",tonelada:"t",d\u00FAzia:"d\xFAzias",unidade:"unidades",cacho:"cachos"},m=l=>t[l]||l,p={};(o.producao||[]).forEach(l=>(p[l.tipo]=p[l.tipo]||[]).push(l)),Object.keys(p).forEach(l=>{const g=p[l].sort((C,K)=>(+K.qtd||0)-(+C.qtd||0)),f=g.filter(C=>+C.refeitorio).map(C=>`${s(C.refeitorio)} ${m(C.unidade)}`),_=g.filter(C=>+C.doacao).map(C=>`${s(C.doacao)} ${m(C.unidade)}`);n.push([l==="Colheita"?"Frutas e colheita":l,`${s(g[0].qtd)} ${m(g[0].unidade)}`,[g.length>1?"tamb\xE9m "+g.slice(1).map(C=>`${s(C.qtd)} ${m(C.unidade)}`).join(" e "):"",f.length?`no refeit\xF3rio: ${f.join(" e ")}`:"",_.length?`doados: ${_.join(" e ")}`:"",g.some(C=>+C.descarte)?`descartado ou perdido: ${g.filter(C=>+C.descarte).map(C=>`${s(C.descarte)} ${m(C.unidade)}`).join(" e ")}`:""].filter(Boolean).join(" \xB7 ")])}),(+e.semeadas||+e.doadas)&&n.push(["Mudas do viveiro",`${s(e.doadas)} doadas`,`${s(e.semeadas)} produzidas${+e.municipios?` \xB7 ${s(e.municipios)} ${+e.municipios==1?"munic\xEDpio":"munic\xEDpios"}`:""}`]);const u=l=>l.especie==="Abelha"||/apicultura/i.test(String(l.setor||"")),r=(o.plantel||[]).filter(l=>!u(l)).reduce((l,g)=>l+(+g.qtd||0),0),b=(o.plantel||[]).filter(u).reduce((l,g)=>l+(+g.qtd||0),0);return(r||b)&&n.push(["Rebanho hoje",`${s(r)} ${r===1?"animal":"animais"}${b?` e ${s(b)} ${b===1?"caixa":"caixas"} de abelha`:""}`,(o.plantel||[]).map(l=>`${l.setor}: ${s(l.qtd)}`).join(" \xB7 ")]),(+a.aplicacoes||+a.famacha||+a.opg||+a.cmt)&&n.push(["Sanidade do rebanho",`${s(a.aplicacoes)} ${+a.aplicacoes==1?"aplica\xE7\xE3o":"aplica\xE7\xF5es"}`,`${s(a.famacha)} ${+a.famacha==1?"avalia\xE7\xE3o":"avalia\xE7\xF5es"} FAMACHA \xB7 ${s(a.opg)} OPG \xB7 ${s(a.cmt)} CMT${+a.protocolos?` \xB7 ${s(a.protocolos)} ${+a.protocolos==1?"protocolo aprovado":"protocolos aprovados"}`:""}`]),+a.atividades&&n.push(["Forma\xE7\xE3o e extens\xE3o",`${s(a.atividades)} ${+a.atividades==1?"atividade":"atividades"}`,`${s(a.publico)} ${+a.publico==1?"participa\xE7\xE3o":"participa\xE7\xF5es"}${+a.estudantes?` \xB7 ${s(a.estudantes)} ${+a.estudantes==1?"estudante":"estudantes"}`:""}${+a.agricultores?` \xB7 ${s(a.agricultores)} ${+a.agricultores==1?"agricultor":"agricultores"}`:""}${+a.mulheres?` \xB7 ${s(a.mulheres)} ${+a.mulheres==1?"mulher":"mulheres"}`:""}`]),n.length?c`<ul class="hj-l gs-cn">
          ${n.map(l=>c`<li>
                <span><b>${l[0]}</b><small>${l[2]}</small></span
                ><span class="gs-cn-v">${l[1]}</span>
              </li>`)}
        </ul>
        <p class="small">
          Desde ${h(pa.GESTAO.CICLO.ini)}, como a Fazenda-escola e o projeto de manejo registraram: os mesmos números das abas Produção,
          Viveiro e do projeto, no mesmo período. Não é preciso lançar de novo.
        </p>`:c`<p class="small">Ainda não há produção nem manejo registrados no sistema.</p>`}function vo(){const o=q.resumoGestao($.db,E(R())),a=$.gNumCampus;a===void 0&&ia();const e=a?q.balancoCarbono(a,$.db.numeros_gestao||[],E(R())):null,s=o.feito+o.andamento+o.planejado,n=s?100*o.feito/s:0,t=o.eixos.filter(l=>l.feito+l.andamento+l.planejado>0).length,m=a&&a.mudas||{},p=s?["",`${o.feito} de ${s} lan\xE7adas`]:["","Nada aprovado ainda"],u=l=>{const g=l.feito+l.andamento+l.planejado,f=_=>g?Math.round(_/g*100):0;return c`<li class="gs-er">
      <span class="gs-er-n">${x(za[l.ic]||"")}<b>${l.nome}</b></span>
      <span class="gs-bar" role="img" aria-label="${c`${l.feito} feitas, ${l.andamento} em andamento, ${l.planejado} planejadas`}"
        ><i class="gs-b1" style="width:${f(l.feito)}%"></i><i class="gs-b2" style="width:${f(l.andamento)}%"></i
        ><i class="gs-b3" style="width:${f(l.planejado)}%"></i
      ></span>
      <span class="gs-er-q"
        >${g?c`${l.feito} de ${g} ${g===1?"feita":"feitas"}`:"nenhuma ainda"}${l.atrasado>0?c` · <span class="chip bad">${l.atrasado} com prazo vencido</span>`:""}</span
      >
    </li>`},r=o.porMes.slice(-12),b=r.length?c`<div class="gs-tmw" role="region" aria-label="Custo e arrecadação por mês" tabindex="0">
          <table class="gs-tm" data-semcartao>
            <thead>
              <tr>
                <th>Mês</th>
                <th class="n">Custo</th>
                <th class="n">Arrecadação</th>
              </tr>
            </thead>
            <tbody>
              ${r.slice().reverse().map(l=>c`<tr>
                      <td>${W(l.mes)}</td>
                      <td class="n">${U(l.custo)}</td>
                      <td class="n">${U(l.receita)}</td>
                    </tr>`)}
            </tbody>
          </table>
        </div>
        <p class="small">No ciclo: custo ${U(o.custoMeses)} · arrecadação ${U(o.receitaMeses)}</p>`:c`<p class="small">Nenhum número do mês aprovado ainda. Lance em “Números do mês”.</p>`;return c`${lo(o)}
      ${$.api&&$.api.semGestao&&c`<div class="banner">
        <span><b>Falta o script 19 no banco.</b> Rode <code>19_gestao_do_campus.sql</code> no SQL Editor do Supabase.</span>
      </div>`}
      ${co(o,e)}
      <section class="dx-topo panel gs-dx gs-dx-p" aria-label="Indicadores da gestão">
        <div class="dx-exec">
          <span class="dx-rot">Ações lançadas já concluídas</span>
          <div class="dx-exec-num"><b>${Ra(n)}%</b></div>
          <div><span class="chip ${p[0]}">${p[1]}</span></div>
          <div class="medidor" role="img" aria-label="${c`Concluídas ${Ra(n)}%, tempo do ciclo ${o.ciclo.pct}%`}">
            <i class="${p[0]}" style="width:${Math.min(100,n)}%"></i><b style="left:${o.ciclo.pct}%"></b>
          </div>
          <p class="dx-exec-sub">
            <span><b>${o.feito}</b> de ${s} ações aprovadas</span><span>Tempo do ciclo: <b>${o.ciclo.pct}%</b></span>
          </p>
          <details class="dx-como">
            <summary>Como é calculado</summary>
            <p>
              Ações feitas sobre todas as lançadas e aprovadas (feitas, em andamento e planejadas): mede o que foi lançado, não o
              cumprimento do Plano de ação (este está na aba Plano de ação). O traço na barra é quanto do ciclo de quatro anos já passou. Só
              conta o que a Direção-Geral aprovou.
            </p>
          </details>
        </div>
        <div class="dx-kpis">
          ${I(100*t/o.eixos.length,t,` / ${o.eixos.length}`,"eixos com a\xE7\xE3o lan\xE7ada",`${o.andamento} em andamento \xB7 ${o.planejado} ${o.planejado===1?"planejada":"planejadas"}`,"gacoes")}
          ${I(o.custoAcoes?Math.min(100,100*o.economia/o.custoAcoes):0,sa(o.economia),"","de economia por ano estimada (informada pelos setores) nas a\xE7\xF5es aprovadas",`${sa(o.economiaFeita)} com as j\xE1 conclu\xEDdas \xB7 custo informado ${sa(o.custoAcoes)}`,"gacoes")}
          ${I(o.custoMeses?100*o.receitaMeses/o.custoMeses:0,sa(o.receitaMeses),"","de arrecada\xE7\xE3o pr\xF3pria no ciclo",`custo de manuten\xE7\xE3o ${sa(o.custoMeses)}`,"gnumeros")}
          ${I(+m.semeadas?100*(+m.doadas||0)/+m.semeadas:0,(+m.doadas||0).toLocaleString("pt-BR"),"","mudas doadas pelo viveiro",`${+m.municipios?`${(+m.municipios).toLocaleString("pt-BR")} ${+m.municipios==1?"munic\xEDpio":"munic\xEDpios"} \xB7 `:""}${(+m.semeadas||0).toLocaleString("pt-BR")} produzidas`)}
        </div>
      </section>
      ${mo(a)}
      <div class="two">${uo(a)} ${go(o)}</div>
      ${po(a)}
      <div class="two">
        <section class="panel box" aria-labelledby="gs-cn-t">
          <h3 class="sx c-azul" id="gs-cn-t">${x(j.casa)}O campus em números</h3>
          ${$o(a)}
        </section>
        ${fo(a)}
      </div>
      <details class="dx-mais" id="gs-mais" ${$.gsMais?" open":""}>
        <summary>
          <span class="dx-mais-i" aria-hidden="true">${x(j.grafico)}</span
          ><span class="dx-mais-t"
            ><b>Eixos e custos em detalhe</b
            ><small>Quanto cada eixo da gestão já fez, ação por ação, e o custo e a arrecadação do campus mês a mês.</small></span
          ><span class="dx-mais-v" aria-hidden="true"
            ><span class="dx-mais-a">Ver os eixos e custos</span><span class="dx-mais-f">Esconder</span></span
          >
        </summary>
        <div class="two">
          <section class="panel box">
            <h3 class="sx c-mar">${x(j.alvo)}Por eixo</h3>
            <p class="gs-leg">
              <span><i class="gs-b1"></i> feitas</span><span><i class="gs-b2"></i> em andamento</span
              ><span><i class="gs-b3"></i> planejadas</span>
            </p>
            <ul class="gs-ers">
              ${o.eixos.map(u)}
            </ul>
          </section>
          <section class="panel box">
            <h3 class="sx c-terra2">${x(j.grafico)}Custo e arrecadação por mês</h3>
            ${b}
          </section>
        </div>
      </details> `}var oa=o=>(o>=100?Math.round(o):Math.round(o*10)/10).toLocaleString("pt-BR"),ta=(o,a,e)=>e(o)===e(a)?e(o):`${e(o)} a ${e(a)}`,na=o=>Math.round(o).toLocaleString("pt-BR"),bo=o=>(o.length>1?o.slice(0,-1).join(", ")+" e ":"")+o[o.length-1];function fo(o){const a=c`<h3 class="sx c-verde" id="gs-co2-t">${x(j.nuvem)}Balanço de carbono (estimativa)</h3>`;if(o===void 0)return c`<section class="panel box gs-co2">
      ${a}
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;if(!o)return c`<section class="panel box gs-co2" aria-labelledby="gs-co2-t">
      ${a}
      <p class="small">Aparece aqui depois que o script 22 for rodado no banco.</p>
    </section>`;const e=q.balancoCarbono(o,$.db.numeros_gestao||[],E(R())),s=pa.CARBONO,n=e.rebanho.filter(p=>p.t>0).map(p=>[`Rebanho: ${p.setor}`,`${na(p.qtd)} ${p.qtd===1?"animal":"animais"} \xB7 metano da digest\xE3o`,p.t]).concat(e.consumos.filter(p=>p.meses>0).map(p=>[p.indicador.replace(/ \(.*\)$/,""),`${na(p.quantidadeAno)} ${p.unidade} por ano${p.meses<12?` (m\xE9dia de ${p.meses} ${p.meses===1?"m\xEAs":"meses"})`:""}`,p.t])),t=`de ${Math.round(e.sob[0]*100)}% a ${Math.round(e.sob[e.sob.length-1]*100)}% vingando`,m=e.emite<=0?c`<p class="gs-co2-v">Ainda sem dados: o rebanho vem da Fazenda-escola e os consumos de “Números do mês”.</p>`:e.falta.length?c`<p class="gs-co2-v">
            <span class="chip f">Conta incompleta</span> ${e.falta.length>1?"Faltam":"Falta"} <b>${bo(e.falta)}</b>. Sem
            ${e.falta.length>1?"esses dados":"esse dado"}, ainda não dá para dizer se o campus é carbono neutro.
          </p>`:e.neutro&&!e.neutroCampus?c`<p class="gs-co2-v">
              <span class="chip ok">Neutro contando as mudas doadas (estimativa)</span> Só com as árvores plantadas no próprio campus a
              conta ainda não fecha; as mudas doadas para plantio contam se vingarem onde foram plantadas.
            </p>`:e.neutro?c`<p class="gs-co2-v">
                <span class="chip ok">Carbono neutro (estimativa)</span> Só as árvores plantadas no campus já capturam mais do que ele
                emite.
              </p>`:c`<p class="gs-co2-v">
                <span class="chip f">${e.talvez?"Perto de neutro":"Ainda n\xE3o \xE9 carbono neutro"}</span> Faltam
                <b>${ta(e.faltaMin,e.faltaMax,oa)} t de CO₂e por ano</b>: plantar no campus
                <b>${ta(e.mudasMin,e.mudasMax,na)} mudas de árvore</b> fecharia a conta.
              </p>`;return c`<section class="panel box gs-co2" aria-labelledby="gs-co2-t">
    ${a} ${m}
    <ul class="hj-l gs-cn">
      ${n.map(p=>c`<li>
            <span><b>${p[0]}</b><small>${p[1]}</small></span
            ><span class="gs-cn-v">${oa(p[2])} t</span>
          </li>`)}
      <li class="gs-co2-tot">
        <span><b>Emite por ano</b></span
        ><span class="gs-cn-v">${oa(e.emite)} t</span>
      </li>
      <li>
        <span
          ><b>Captura das árvores plantadas no campus</b
          ><small>${na(e.arvoresCampus)} ${e.arvoresCampus===1?"muda":"mudas"} · ${t}</small></span
        ><span class="gs-cn-v">${ta(e.capCampus[0],e.capCampus[1],oa)} t</span>
      </li>
      <li>
        <span
          ><b>Captura das mudas de árvore doadas para plantio</b
          ><small>${na(e.arvoresDoadas)} ${e.arvoresDoadas===1?"muda doada":"mudas doadas"} · ${t}</small></span
        ><span class="gs-cn-v">${ta(e.capDoadas[0],e.capDoadas[1],oa)} t</span>
      </li>
      <li class="gs-co2-tot">
        <span><b>Captura por ano</b></span
        ><span class="gs-cn-v">${ta(e.capMin,e.capMax,oa)} t</span>
      </li>
      ${e.arvoresAntes>0&&c`<li class="gs-co2-antes">
          <span
            ><b>Mudas doadas antes do sistema (fora da conta)</b
            ><small
              >${na(e.arvoresAntes)} ${e.arvoresAntes===1?"\xE1rvore":"\xE1rvores"} · ${t} · doadas antes do registro por município</small
            ></span
          ><span class="gs-cn-v">${ta(e.capAntes[0],e.capAntes[1],oa)} t</span>
        </li>`}
    </ul>
    <details class="dx-como gs-co2-d">
      <summary>Como a conta é feita</summary>
      <p>
        Em toneladas de CO₂ equivalente por ano. Rebanho: animais ativos × metano da digestão por cabeça (IPCC 2019: vaca
        ${s.ENTERICA.Bovino} kg, demais bovinos ${s.ENTERICA_DEMAIS.Bovino} kg, caprino e ovino ${s.ENTERICA.Caprino} kg, suíno ${s.ENTERICA.Su\u00EDno} kg) × ${s.GWP_CH4}. Energia: kWh ×
        ${String(s.CONSUMO["Energia consumida (kWh)"]).replace(".",",")} kg (fator médio da rede, MCTI, 2023); diesel
        ${String(s.CONSUMO["Diesel consumido (litros)"]).replace(".",",")} kg e gasolina
        ${String(s.CONSUMO["Gasolina consumida (litros)"]).replace(".",",")} kg por litro (só a parte fóssil); gás
        ${String(s.CONSUMO["G\xE1s de cozinha (kg)"]).replace(".",",")} kg por kg. Captura: as mudas de árvore plantadas no campus e as doadas
        para plantio fora dele (arborização, recuperação de área, mata ciliar, pomar, paisagismo; a doação em feira, para educação ambiental
        ou "outro" não entra, porque não diz onde a muda foi plantada), com o CO₂ da espécie em 20 anos ÷ 20. As doadas são plantadas e
        cuidadas por quem recebeu: entram na conta como contribuição do viveiro, e quem recebeu pode contá-las também. Palmeira só entra com o
        valor de CO₂ no cadastro da espécie. Fora da conta: o esterco (em suínos e aves é a maior parte da emissão), adubo, árvores que
        já existiam e o solo. É estimativa com fatores públicos, não inventário certificado nem crédito de
        carbono.
      </p>
    </details>
  </section>`}function ia(){$.gBuscando||($.gBuscando=!0,$.api.numerosCampus().catch(()=>null).then(o=>{$.gBuscando=!1,o&&o.ciclo&&o.ciclo.ini&&o.ciclo.fim&&Object.assign(pa.GESTAO.CICLO,o.ciclo),$.mudar({gNumCampus:o?q.ajustarNumerosCampus(o):null})}))}function ho(){const o=pa.GESTAO.CICLO,a=$.gNumCampus===void 0;return a&&ia(),c`<div class="hs-sec" id="hs-ciclo">
    <div class="hs-rec panel">
      <div class="hs-rec-t">
        <h2>Ciclo da gestão</h2>
        <span class="small"
          >${a?"Buscando as datas do ciclo.":c`Ações e números do mês são aceitos de ${h(o.ini)} a ${h(o.fim)}.`} Num novo mandato, estenda o fim aqui; o que já foi lançado
          continua guardado.</span
        >
      </div>
      <div class="hs-rec-a cg-l">
        <label>Começa em <input type="date" id="cg_ini" value="${a?"":o.ini}"${a?x(" disabled"):""} /></label>
        <label>Termina em <input type="date" id="cg_fim" value="${a?"":o.fim}"${a?x(" disabled"):""} /></label>
        <button type="button" class="b p" data-gciclo="1"${a?x(" disabled"):""}>${a?"Buscando\u2026":"Salvar o ciclo"}</button>
      </div>
    </div>
  </div>`}var Co=()=>$.eu&&$.eu.orgao?"setor:"+$.eu.orgao:"",qo=()=>Da("acoes_gestao",null,Co()),So=()=>Da("numeros_gestao");function Ao(){const o=[].concat(($.db.acoes_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["acoes_gestao",n])).concat(($.db.numeros_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["numeros_gestao",n])),a=n=>($.db.pessoas.find(t=>t.id===n)||{}).nome||"",e=$.gapMais||100,s=([n,t])=>{const m=n==="acoes_gestao",p=m?[t.setor,t.custo>0?`custo ${U(t.custo)}`:"",t.economia>0?`economia ${U(t.economia)} por ano`:"",+t.pessoas>0?`${t.pessoas} pessoas`:""]:[t.setor,t.fonte?`fonte: ${t.fonte}`:""],u=q.tipoIndicador(t.indicador)==="consumo"?`${(+t.valor||0).toLocaleString("pt-BR",{maximumFractionDigits:2})} ${q.unidadeIndicador(t.indicador)}`:U(t.valor),r=m?t.titulo:`${t.indicador}: ${u}`,b=m?[]:($.db.numeros_gestao||[]).filter(l=>l.id!==t.id&&l.mes===t.mes&&l.indicador===t.indicador&&(l.setor||"")!==(t.setor||""));return c`<li class="at-item gs-ap" data-id="${t.id}">
      <div class="at-txt">
        <span class="at-tag">${m?c`${q.eixosDe(t).join(", ")} · ${t.situacao}`:c`Número do mês · ${W(t.mes)}`}</span>
        <b>${m?t.titulo:c`${t.indicador}: ${u}`}</b>
        <span class="small"
          >Lançado por ${a(t.criado_por)||"um setor"}${p.filter(Boolean).length?" \xB7 "+p.filter(Boolean).join(" \xB7 "):""}</span
        >
        ${t.descricao&&c`<span class="small">${t.descricao}</span>`}
        ${t.motivo&&c`<span class="small">Corrigido depois de devolvido. Motivo da devolução: ${t.motivo}</span>`}
        ${b.length>0&&c`<span class="small"
          >Também lançado neste mês: ${b.map(l=>(l.setor||"Campus")+" ("+(q.tipoIndicador(l.indicador)==="consumo"?(+l.valor||0).toLocaleString("pt-BR")+" "+q.unidadeIndicador(l.indicador):U(l.valor))+")").join(", ")}. O painel soma os setores: confira que não é a mesma conta.</span
        >`}
        ${t.evidencia&&x(Ba(t.evidencia,"Ver a evid\xEAncia","small"))}
      </div>
      <div class="at-prazo">
        ${m&&t.fim?c`${h(t.fim)}<small>${t.situacao==="Feito"?"pronto em":"prazo"}</small>`:m?c`<span class="at-sem">sem prazo</span>`:""}
      </div>
      <div class="gs-mot" hidden>
        <label for="${"gmot-"+t.id}">Motivo da devolução (o setor vê)</label
        ><textarea id="${"gmot-"+t.id}" rows="2" data-voz-ok placeholder="Ex.: falta a data em que ficou pronto"></textarea>
        <p class="small">Escreva o motivo e toque em “Devolver” de novo.</p>
      </div>
      <div class="at-acao gs-apb">
        <label class="b gs-selb"
          ><input
            type="checkbox"
            data-gsel="${n+":"+t.id}"
            aria-label="${"Selecionar: "+r}"
            ${($.gsel||new Set).has(n+":"+t.id)?x("checked"):""}
          />Selecionar</label
        ><button type="button" class="b" data-gdevolver="${n+":"+t.id}" aria-label="${"Devolver: "+r}">Devolver</button
        ><button type="button" class="b p" data-gaprovar="${n+":"+t.id}" aria-label="${"Aprovar: "+r}">Aprovar</button>
      </div>
    </li>`};return c`<div class="head">
        <div>
          <h2>Aprovar</h2>
          <p>
            O que os setores lançaram e ainda não entrou no painel. Aprove, ou devolva com o motivo: o setor vê o motivo, corrige e o
            lançamento volta para cá.
          </p>
        </div>
      </div>
      ${o.length?c`<section class="at panel pend" aria-label="Esperando aprovação">
            <div class="gs-lote" role="group" aria-label="Aprovar vários de uma vez">
              <span class="small"
                >${o.length.toLocaleString("pt-BR")} ${o.length===1?"lan\xE7amento esperando":"lan\xE7amentos esperando"}. Marque
                “Selecionar” nos que estão certos, ou aprove todos. <span id="gs-marcados" role="status"></span
              ></span>
              <button type="button" class="b" data-gselall>
                <span class="gs-t">Selecionar todos (${o.length.toLocaleString("pt-BR")})</span></button
              ><button type="button" class="b" data-gaprovsel>Aprovar os selecionados</button
              ><button type="button" class="b p" data-gaprovtodos>
                <span class="gs-t">Aprovar todos (${o.length.toLocaleString("pt-BR")})</span>
              </button>
            </div>
            <ul class="at-lista gs-aps">
              ${o.slice(0,e).map(s)}
            </ul>
            ${o.length>e&&c`<p class="ag-mais">
              <button type="button" class="b s" data-gapmais>
                Mostrar mais ${Math.min(100,o.length-e)}
                <span class="small">(faltam ${(o.length-e).toLocaleString("pt-BR")} de ${o.length.toLocaleString("pt-BR")})</span>
              </button>
            </p>`}
          </section>`:c`<div class="panel">
            <div class="vazio">
              ${x(j.passos)}<b>Nada esperando aprovação</b>
              <p>Quando um setor lançar uma ação ou um número do mês, ele aparece aqui.</p>
            </div>
          </div>`}`}async function jo(o){if(!q.direcao($.eu))return;if(!o.length)return L("Marque \u201CSelecionar\u201D nos lan\xE7amentos que quer aprovar.");let a=0,e=0,s="";for(const m of o){const[p,u]=String(m).split(":"),r=($.db[p]||[]).find(f=>f.id===u);if(!r||r.aprovacao!=="Enviado"){e++;continue}L(`Aprovando ${a+1} de ${o.length}\u2026`);const b=Object.assign({},r,{aprovacao:"Aprovado",motivo:null}),l=q.validar($.db,p,b,r,$.eu);if(l){s=s||l;continue}const g=await Ia(p,b,r);g.ok?a++:s=s||g.msg||"N\xE3o foi poss\xEDvel gravar."}$.gsel&&o.forEach(m=>$.gsel.delete(m));const n=o.length-a-e;if(!a&&!n)return L("Os marcados j\xE1 tinham sido decididos: a lista foi atualizada."),ca(),La(0);const t=ma().length-n;L((a?`${a} ${a===1?"aprovado":"aprovados"}: j\xE1 ${a===1?"conta":"contam"} no painel.`:"Nenhum aprovado.")+(n>0?` ${n} ${n===1?"ficou":"ficaram"} na lista: ${s||"o servidor n\xE3o respondeu; tente de novo."}`:"")+(t>0?` ${t.toLocaleString("pt-BR")} ${t===1?"continua esperando":"continuam esperando"} (n\xE3o ${t===1?"estava marcado":"estavam marcados"}).`:"")),ca(),La(0)}var Ua=()=>{const o=new Set($.gsel||[]);return document.querySelectorAll("#view [data-gsel]").forEach(a=>a.checked?o.add(a.dataset.gsel):o.delete(a.dataset.gsel)),[...o]},xo=()=>{const o=new Set(ma());return Ua().filter(a=>o.has(a))};function yo(){const o=ma(),a=$.gsel||new Set,e=o.length>0&&o.every(s=>a.has(s));$.gsel=e?new Set:new Set(o),document.querySelectorAll("#view [data-gsel]").forEach(s=>s.checked=$.gsel.has(s.dataset.gsel)),Va()}function Va(){const o=xo().length,a=ma().length,e=document.querySelector("#gs-marcados"),s=document.querySelector("#view [data-gselall] .gs-t");e&&(e.textContent=o?`${o.toLocaleString("pt-BR")} de ${a.toLocaleString("pt-BR")} marcados.`:""),s&&(s.textContent=a&&o===a?"Desmarcar todos":`Selecionar todos (${a.toLocaleString("pt-BR")})`)}document.addEventListener("change",o=>{const a=o.target&&o.target.closest&&o.target.closest("#view [data-gsel]");a&&($.gsel=$.gsel||new Set,a.checked?$.gsel.add(a.dataset.gsel):$.gsel.delete(a.dataset.gsel),Va())});var ma=()=>["acoes_gestao","numeros_gestao"].flatMap(o=>($.db[o]||[]).filter(a=>a.aprovacao==="Enviado").map(a=>o+":"+a.id)),_a=new Set;async function Eo(o,a){if(!_a.has(o)){_a.add(o);try{return await Oo(o,a)}finally{_a.delete(o)}}}async function Oo(o,a){const[e,s]=String(o).split(":"),n=($.db[e]||[]).find(f=>f.id===s);if(!n||!q.direcao($.eu))return;const t=document.getElementById("gmot-"+s),m=t&&t.closest(".gs-mot"),p=t&&t.value||"";if(!a&&!p.trim()){if(m&&m.hidden){m.hidden=!1,t.focus();return}if(t){let f=m&&m.querySelector(".gs-mot-err");m&&!f&&(f=document.createElement("p"),f.className="err gs-mot-err",f.id="gmot-err-"+s,m.appendChild(f)),f&&(f.textContent="Escreva o motivo para devolver: o setor l\xEA e corrige.",t.setAttribute("aria-describedby",f.id)),t.setAttribute("aria-invalid","true"),t.focus()}L("Para devolver, escreva o motivo (o setor v\xEA).");return}const u=Object.assign({},n,{aprovacao:a?"Aprovado":"Devolvido",motivo:a?null:p.trim()}),r=q.validar($.db,e,u,n,$.eu);if(r)return L(r);const b=await Ia(e,u,n);if(!b.ok)return L(b.msg||"N\xE3o foi poss\xEDvel gravar.");L(a?"Aprovado: j\xE1 conta no painel.":"Devolvido ao setor, com o motivo.");const l=[...document.querySelectorAll("#view .gs-ap")],g=l.findIndex(f=>f.dataset.id===s);ca(),La(g)}function La(o){const a=[...document.querySelectorAll("#view .gs-ap")],e=a[Math.min(Math.max(o,0),a.length-1)],s=e&&e.querySelector("button"),n=document.querySelector("#view h1, #view h2"),t=s||n;t&&(s||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!1}))}var Mo=()=>{const o=($.db.pessoas||[]).filter(e=>q.DO_PROJETO.includes(e.perfil)&&q.CAMPUS.includes(e.campus)&&e.ativo!==!1),a=o.length>0&&c`<section class="panel box g-pr" aria-labelledby="g-pr-t">
      <h3 id="g-pr-t">Do projeto, com acesso à gestão pelo botão “Espaço”</h3>
      <p class="muted">
        Usam o mesmo e-mail e a mesma senha do projeto e trocam de espaço pelo botão “Espaço”, no alto. Para dar ou tirar esse acesso, peça
        a quem cuida do banco do sistema.
      </p>
      <ul class="g-prl">
        ${o.map(e=>c`<li>
              <b>${e.nome}</b><span class="muted">${e.email}</span
              ><span class="chip ${e.campus==="Dire\xE7\xE3o-Geral"?"ok":""}"
                >${e.campus==="Dire\xE7\xE3o-Geral"?"Dire\xE7\xE3o-Geral: aprova":"Gest\xE3o: lan\xE7a, a Dire\xE7\xE3o aprova"}</span
              >
            </li>`)}
      </ul>
    </section>`;return c`${Da("pessoas",e=>q.CAMPUS.includes(e.perfil))}${a}${q.direcao($.eu)?c`${ho()}${io()}`:""}`},ha=window.SQC=window.SQC||{},{html:O,cru:H}=ha.html,Wa=ha.dados,Ca=ha.regras,ra=ha.estado,P=o=>Math.round(+o||0).toLocaleString("pt-BR"),qa=(o,a,e)=>`${P(o)} ${Math.round(o)===1?a:e}`,Ga=o=>o.un==="R$"?`R$\xA0${P(o.v)}`:P(o.v);function Sa(o,a,e){const s=Ca.MARCOS.find(m=>m[0]===a),n=o.num[a]||0,t=s[3].find(m=>n<m);return I(t?100*n/t:100,P(n),t?` / ${P(t)}`:"",e,t?`pr\xF3ximo marco: ${P(t)}`:"todos os marcos alcan\xE7ados","gacoes")}function Na(o,a){const e=o.filter(Boolean);return e.length?O`<ul class="hj-l gs-cn">
        ${e.map(s=>O`<li>
              <span><b>${s[0]}</b>${s[2]&&O`<small>${s[2]}</small>`}</span><span class="gs-cn-v">${s[1]}</span>
            </li>`)}
      </ul>`:O`<p class="small">${a}</p>`}function wo(){const o=ra.gNumCampus;o===void 0&&ia();const a=Ca.conquistasGestao(ra.db,o||{},E(R())),e=Object.fromEntries(a.destaques.map(r=>[r.k,r])),s=(r,b)=>e[r]&&[b||e[r].rot,Ga(e[r]),e[r].sub],n=a.marcos.filter(r=>r.feito).reduce((r,b)=>r+(b.de||1),0),t=O`<div class="head dx-cab gs-cab">
    <div>
      <h2>Conquistas</h2>
      <p>O que a gestão do campus já entregou desde ${h(Wa.GESTAO.CICLO.ini)}</p>
    </div>
    <div class="acts">
      ${a.texto&&O`<button type="button" class="b" data-gcopiar>Copiar o resumo para divulgar</button>`}
      <button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button>
    </div>
  </div>`;if(!a.destaques.length&&!a.linha.length)return O`${t}
        <section class="panel box">
          <h2 class="sx c-ouro">${H(j.bandeira)}Ainda não há conquistas</h2>
          <p>
            Quando uma ação for marcada como feita em Ações e aprovada pela Direção-Geral, ela aparece aqui — e também as entregas, os
            eventos, as capacitações e os números da fazenda.
          </p>
        </section>`;const m=(ra.agAb||{}).gq||{},p=r=>O`<li>
      <span
        ><b>${r.titulo}</b
        ><small
          >${Ca.eixosDe(r).join(", ")} · pronto em
          ${h(r.fim)}${r.setor?O` · ${r.setor}`:""}${+r.pessoas>0?O` · ${qa(r.pessoas,"pessoa","pessoas")}`:""}${+r.economia>0?O` · economia de R$\u00a0${P(r.economia)} por ano`:""}</small
        ></span
      ><span class="gq-a"
        >${r.evidencia&&H(Ba(r.evidencia,O`${H('Evid\xEAncia<span class="so"> de ')}${r.titulo}${H(" (abre em outra aba)</span>")}`,"b"))}${(ra.db.fotos_gestao||[]).some(b=>b.acao===r.id)&&O`<button type="button" class="b" data-gfotos="${r.id}">Fotos<span class="so"> de ${r.titulo}</span></button>`}<button
          type="button"
          class="b"
          data-edit="acoes_gestao:${r.id}"
        >
          Abrir<span class="so"> ${r.titulo}</span>
        </button></span
      >
    </li>`,u=(r,b)=>{const l=r.mes in m?m[r.mes]:!1,g=r.itens.reduce((f,_)=>f+(+_.pessoas>0?+_.pessoas:0),0);return O`<details class="ag-g" data-agm="gq" data-agk="${r.mes}" ${H(l?"open":"")}>
      <summary>
        <span class="ag-n"
          ><b>${W(r.mes+"-01")}</b><span class="ag-q">${qa(r.itens.length,"conquista","conquistas")}</span></span
        ><span class="ag-v">${g?qa(g,"pessoa","pessoas"):""}</span>
      </summary>
      ${l&&O`<ul class="hj-l gq-l">
        ${r.itens.map(p)}
      </ul>`}
    </details>`};return O`${t}
      <section class="dx-topo panel gs-dx gs-dx-c" aria-label="Conquistas em números">
        <div class="dx-exec">
          <span class="dx-rot">Ações concluídas</span>
          <div class="dx-exec-num"><b>${P(a.num.acoes)}</b></div>
          <div><span class="chip ${n?"ok":""}">${qa(n,"marco alcan\xE7ado","marcos alcan\xE7ados")}</span></div>
          <p class="small gq-txt">${a.texto}</p>
        </div>
        <div class="dx-kpis">
          ${Sa(a,"entregas","entregas")} ${Sa(a,"parcerias","parcerias firmadas")}
          ${Sa(a,"eventos","eventos e feiras")} ${Sa(a,"capacitados","pessoas capacitadas")}
        </div>
      </section>
      <div class="two">
        <section class="panel box" aria-labelledby="gq-p-t">
          <h2 class="sx c-roxo" id="gq-p-t">${H(j.gente)}Pessoas</h2>
          ${Na([s("servidores"),s("capacitados"),e.terceirizados&&["A\xE7\xF5es com os terceirizados",P(e.terceirizados.v),e.terceirizados.sub],s("eventos","Eventos e feiras"),s("publico")],"Servidores novos, capacita\xE7\xF5es, a\xE7\xF5es com os terceirizados e eventos aparecem aqui quando forem feitos e aprovados.")}
        </section>
        <section class="panel box" aria-labelledby="gq-c-t">
          <h2 class="sx c-azul" id="gq-c-t">${H(j.casa)}Campus, fazenda e comunidade</h2>
          ${Na([s("entregas"),s("parcerias"),s("mudas"),s("refeitorio"),s("economia")],"Entregas, parcerias e os n\xFAmeros da fazenda aparecem aqui quando houver.")}
          <p class="small">
            Os números da fazenda, do viveiro e do projeto de manejo são os mesmos das abas deles, desde ${h(Wa.GESTAO.CICLO.ini)}.
          </p>
        </section>
      </div>
      <section class="panel box" aria-labelledby="gq-l-t">
        <h2 class="sx c-mar" id="gq-l-t">${H(j.cal)}Linha do tempo</h2>
        ${a.linha.length?O`<div class="ag-l gq-lt">${a.linha.map(u)}</div>`:O`<p class="small">Nenhuma ação da gestão marcada como feita e aprovada ainda.</p>`}
      </section>
      <details class="panel dx-mais gq-mais">
        <summary><span class="dx-mais-t"><b>Todos os marcos</b><small>alcançados e o próximo de cada assunto</small></span></summary>
        <p class="small">De cada assunto, o maior marco alcançado e o próximo a alcançar.</p>
        ${Na(a.marcos.map(r=>[r.titulo,r.feito?"alcan\xE7ado":`${r.meta-r.atual===1?"falta":"faltam"} ${P(r.meta-r.atual)}`,r.feito?r.de>1?`${r.de} marcos neste assunto`:"":`${P(r.atual)} de ${P(r.meta)}`]),"")}
      </details>`}async function Do(){const o=Ca.conquistasGestao(ra.db,ra.gNumCampus||{},E(R())),a={"A\xE7\xF5es conclu\xEDdas":"a\xE7\xE3o conclu\xEDda",Entregas:"entrega","Parcerias firmadas":"parceria firmada","Eventos e feiras":"evento ou feira","Pessoas capacitadas":"pessoa capacitada","A\xE7\xF5es com os terceirizados":"a\xE7\xE3o com os terceirizados","Servidores novos":"servidor novo","Participa\xE7\xF5es em eventos e forma\xE7\xF5es":"participa\xE7\xE3o em eventos e forma\xE7\xF5es","Mudas doadas":"muda doada","Litros de leite no refeit\xF3rio":"litro de leite no refeit\xF3rio"},e=n=>n.un==="R$"?`\u2022 ${n.rot}: ${Ga(n)}`:`\u2022 ${Ga(n)} ${+n.v==1&&a[n.rot]?a[n.rot]:n.rot.toLowerCase()}${n.un?" "+n.un:""}`,s=[o.texto,"",...o.destaques.map(n=>e(n)+(n.sub?` (${n.sub})`:""))].join(`
`);try{await navigator.clipboard.writeText(s),L("Resumo copiado. Cole onde quiser divulgar.")}catch{L("N\xE3o foi poss\xEDvel copiar neste navegador. Selecione o texto do resumo e copie.")}}var Aa=window.SQC=window.SQC||{},{html:S,cru:la}=Aa.html,Ro=Aa.dados,ja=Aa.regras,V=Aa.estado,Ha={EN:"c-azul",PE:"c-roxo",EX:"c-verde",GE:"c-mar",AE:"c-terra",CI:"c-ouro",IN:"c-terra2",RH:"c-oliva"},_o={feito:["ok","Contemplada"],andamento:["f","Em andamento"],planejado:["","Planejada"],relacionado:["info","S\xF3 registro relacionado"],"":["f","Ainda sem registro"]},G=o=>Math.round(+o||0).toLocaleString("pt-BR"),xa=(o,a,e)=>`${G(o)} ${Math.round(o)===1?a:e}`,Xa=o=>String(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();function Lo(o){const a=[];return o.acoes.slice().sort((e,s)=>String(s.fim||s.inicio||"").localeCompare(String(e.fim||e.inicio||""))).forEach(e=>a.push(S`<li>
          <span
            ><b>${e.titulo}</b
            ><small
              >Ação da gestão · ${e.situacao}${e.fim?S` · ${e.situacao==="Feito"?"pronta em":"prazo"} ${h(e.fim)}`:""}</small
            ></span
          ><button type="button" class="b" data-edit="acoes_gestao:${e.id}">Abrir<span class="so"> ${e.titulo}</span></button>
        </li>`)),o.outros.forEach(e=>a.push(S`<li>
        <span
          ><b>${e.un?e.un.join(" \xB7 "):e.n?xa(e.n,"registro","registros"):G(e.q)}</b
          ><small>${e.rot}${!e.un&&e.n&&e.q?S` · ${G(e.q)} no total`:""}</small></span
        >
      </li>`)),o.numeros&&a.push(S`<li>
        <span><b>${xa(o.numeros,"lan\xE7amento","lan\xE7amentos")}</b><small>Números do mês</small></span>
      </li>`),a}function Go(){const o=V.gNumCampus;o===void 0&&ia();const a=ja.planoAndamento(V.db,o||null,E(R())),e=a.total?Math.round(100*a.feito/a.total):0,s=(V.db.acoes_gestao||[]).filter(d=>d.aprovacao==="Aprovado"),n=s.filter(d=>ja.planoDe("acoes_gestao",d).length).length,t=(V.agF||{}).gpl||"",m=Xa((V.agQ||{}).gpl||"").trim(),p=(V.agAb||{}).gpl||{},u=d=>(!t||(t==="sem"?!d.estado:t==="feito"?d.estado==="feito":t==="rel"?d.estado==="relacionado":d.estado==="andamento"||d.estado==="planejado"))&&(!m||Xa(d.cod+" "+d.texto+" "+d.acoes.map(y=>y.titulo).join(" ")).includes(m)),r=d=>!d.estado,b=d=>d.itens.filter(r).length,l=a.dims.reduce((d,y)=>d+b(y),0),g=a.dims.filter(b).sort((d,y)=>b(y)-b(d)),f=ja.podeGravar(V.eu,"acoes_gestao"),_=d=>new Set((V.db.acoes_gestao||[]).filter(y=>y.aprovacao===d).flatMap(y=>ja.planoDe("acoes_gestao",y))),C=_("Enviado"),K=_("Devolvido"),va=l>0&&S`<section class="panel pl-foco" aria-labelledby="pl-f-t">
      <div>
        <h2 id="pl-f-t">${l===1?"1 a\xE7\xE3o do plano ainda sem registro":`${G(l)} a\xE7\xF5es do plano ainda sem registro`}</h2>
        <p>${g.length>1?"Onde faltam mais: ":""}${g.slice(0,3).map(d=>`${d.nome} (${b(d)})`).join(", ")}</p>
      </div>
      <button type="button" class="b" data-plfalta>Ver só essas</button>
    </section>`,ba=S`<div class="head dx-cab gs-cab">
    <div>
      <h2>Plano de ação</h2>
      <p>
        As ${G(a.total)} ações do plano de ação da gestão 2024–2028, por dimensão, com o que já foi feito para cada uma desde
        ${h(Ro.GESTAO.CICLO.ini)}
      </p>
    </div>
    <div class="acts"><button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button></div>
  </div>`,Ma=d=>S`<li class="pl-d ${Ha[d.pre]||""}">
      <span class="pl-dn">${la(j[d.ic]||"")}<b>${d.nome}</b></span>
      <span
        class="pl-db"
        role="img"
        aria-label="${S`${d.feito} de ${d.total} contempladas, ${d.andamento+d.planejado} em andamento ou planejadas`}"
        ><i class="pl-b1" style="width:${(100*d.feito/d.total).toFixed(1)}%"></i
        ><i class="pl-b2" style="width:${(100*(d.andamento+d.planejado)/d.total).toFixed(1)}%"></i
      ></span>
      <span class="pl-dq"
        >${d.feito} de ${d.total}${d.andamento+d.planejado>0&&S`<small> · ${d.andamento+d.planejado} em andamento</small>`}</span
      >
    </li>`,wa=d=>{const y=_o[d.estado],Z=Lo(d);return S`<li class="pl-i ${r(d)?"pl-falta":""}">
      <div class="pl-it">
        <span class="pl-c">${d.cod}</span>
        <p>${d.texto}</p>
        <span class="chip ${y[0]}">${y[1]}</span>
      </div>
      ${Z.length>0&&S`<ul class="hj-l gs-cn pl-o">
        ${Z}
      </ul>`}
      ${r(d)&&(C.has(d.cod)?S`<p class="small pl-esp">Já há uma ação enviada, esperando a aprovação.</p>`:K.has(d.cod)?S`<p class="small pl-esp">Já há uma ação devolvida para corrigir, na aba Ações.</p>`:f&&S`<button type="button" class="b" data-new="acoes_gestao" data-pre="plano:${d.cod}">Registrar ação<span class="so"> para ${d.cod}: ${d.texto}</span></button>`)}
    </li>`},B=(d,y)=>{const Z=d.itens.filter(u).sort((v,w)=>r(w)-r(v));if(!Z.length)return"";const i=m||t?!0:d.pre in p?p[d.pre]:!1;return S`<details class="ag-g pl-g ${Ha[d.pre]||""}" data-agm="gpl" data-agk="${d.pre}" ${la(i?"open":"")}>
      <summary>
        <span class="ag-n">${la(j[d.ic]||"")}<b>${d.nome}</b><span class="ag-q">${xa(d.total,"a\xE7\xE3o","a\xE7\xF5es")}</span></span
        ><span class="ag-v"
          >${b(d)>0&&S`<span class="chip f">${b(d)} sem registro</span>`}<span class="chip ${d.feito?"ok":""}">${d.feito} ${d.feito===1?"contemplada":"contempladas"}</span></span
        >
      </summary>
      ${i&&S`<ul class="pl-l">
        ${Z.map(wa)}
      </ul>`}
    </details>`},Y=a.dims.map(B).filter(Boolean);return S`${ba}
      ${va}
      <section class="dx-topo panel gs-dx gs-dx-p pl-topo" aria-label="Plano de ação em números">
        <div class="dx-exec">
          <span class="dx-rot">Ações do plano contempladas</span>
          <div class="dx-exec-num"><b>${e}%</b></div>
          <div><span class="chip ${a.feito?"ok":""}">${a.feito} de ${a.total}</span></div>
          <p class="small gq-txt">
            Contemplada: tem ação da gestão concluída e aprovada. O que foi registrado pelo projeto de manejo, pela fazenda ou nos números do mês aparece como registro relacionado, à parte: mostra o assunto, mas não comprova o cumprimento.
            ${a.andamento+a.planejado>0&&S`${xa(a.andamento+a.planejado,"outra est\xE1","outras est\xE3o")} em andamento ou
            planejada${a.andamento+a.planejado===1?"":"s"}.`}
          </p>
        </div>
        <div class="dx-kpis">
          ${I(e,G(a.feito),` / ${G(a.total)}`,"itens do plano contemplados",`por a\xE7\xE3o da gest\xE3o feita e aprovada \xB7 ${G(a.relacionado)} s\xF3 com registro relacionado \xB7 ${G(a.total-a.feito-a.andamento-a.planejado-a.relacionado)} sem nada`)}
          ${I(a.total?100*(a.andamento+a.planejado)/a.total:0,G(a.andamento+a.planejado),"","em andamento ou planejadas","nas a\xE7\xF5es da gest\xE3o aprovadas","gacoes")}
          ${I(a.dims.length?100*a.dims.filter(d=>d.feito).length/a.dims.length:0,G(a.dims.filter(d=>d.feito).length),` / ${a.dims.length}`,"dimens\xF5es com a\xE7\xE3o contemplada",a.dims.some(d=>!d.feito)?"faltam: "+a.dims.filter(d=>!d.feito).map(d=>d.nome).join(", "):"todas as dimens\xF5es t\xEAm a\xE7\xE3o")}
          ${I(s.length?100*n/s.length:0,G(n),` / ${G(s.length)}`,"a\xE7\xF5es da gest\xE3o ligadas ao plano",s.length?"das aprovadas em A\xE7\xF5es":"nenhuma a\xE7\xE3o aprovada ainda","gacoes")}
        </div>
      </section>
      <section class="panel box" aria-labelledby="pl-d-t">
        <h2 class="sx c-mar" id="pl-d-t">${la(j.alvo)}Por dimensão</h2>
        <ul class="pl-ds">
          ${a.dims.map(Ma)}
        </ul>
        <p class="small pl-leg">
          Na cor de cada dimensão: <span class="pl-lg1" aria-hidden="true"></span> parte cheia, contemplada;
          <span class="pl-lg2" aria-hidden="true"></span> parte clara, em andamento ou planejada
        </p>
      </section>
      <section class="panel box" aria-labelledby="pl-l-t">
        <h2 class="sx c-azul" id="pl-l-t">${la(j.lupa)}Ações do plano</h2>
        <div class="ag-f pl-f">
          <div class="fld">
            <label for="pl-sit">Situação</label>
            <select id="pl-sit" data-agf="gpl">
              ${[["","Todas"],["feito","Contempladas"],["and","Em andamento ou planejadas"],["rel","S\xF3 com registro relacionado"],["sem","Ainda sem registro"]].map(([d,y])=>S`<option value="${d}" ${la(d===t?"selected":"")}>${y}</option>`)}
            </select>
          </div>
          <div class="fld">
            <label for="pl-q">Procurar</label>
            <input id="pl-q" type="search" data-agq="gpl" value="${(V.agQ||{}).gpl||""}" placeholder="código, texto ou ação" />
          </div>
        </div>
        ${Y.length?S`<div class="ag-l pl-gs">${Y}</div>`:S`<p class="small">Nenhuma ação do plano com este filtro.</p>`}
        ${!a.registroDb&&S`<p class="small">
          Do projeto de manejo e da fazenda entra o que o tipo da atividade e o destino da produção dizem; o detalhe, registro a registro,
          aparece para quem também é do projeto.
        </p>`}
      </section>`}var ya=window.SQC=window.SQC||{},{html:X,cru:Pa}=ya.html,ua=ya.regras,M=ya.estado,J={},ga={},Ea=o=>(M.db.fotos_gestao||[]).filter(a=>a.acao===o).sort((a,e)=>(a.criado_em||"")<(e.criado_em||"")?-1:1);function Ja(o){return!o||!ua.doCampus(M.eu)?!1:ua.direcao(M.eu)||o.criado_por===M.eu.id&&o.aprovacao!=="Aprovado"}var No=o=>Ea(o).length;function Fa(o,a){const e=ka("acoes_gestao",o);if(!e)return;M.ed=null;const s=Ea(o),n=Ja(e);z("#frm").className="fm",z("#frm").innerHTML=X`<div class="fm-cab"><div><span class="fm-eye">Fotos da ação</span><h2>${e.titulo}</h2></div><button type="button" class="fm-x" data-fechar aria-label="Fechar">×</button></div>
   <div class="fm-corpo"><p class="fm-sub">${ua.eixosDe(e).join(", ")} · ${e.situacao}</p>
    <div class="fm-oque"><span>Evidência</span><p>Fotos de antes, durante e depois servem de evidência no relatório da gestão. Só a gestão do campus vê. A foto sobe reduzida e sem a localização gravada pelo celular. Até 10 por ação.${n?"":" Depois que a Dire\xE7\xE3o-Geral aprova a a\xE7\xE3o, s\xF3 ela muda as fotos."}</p></div>
    ${s.length?X`<ul class="ft-g">${s.map(t=>X`<li><div class="ft-i" data-gfimg="${t.id}" role="img" aria-label="${t.legenda||"Foto da a\xE7\xE3o"}"><span class="small">carregando…</span></div>
      <div class="ft-d">${t.legenda?X`<small>${t.legenda}</small>`:Pa("<small>sem legenda</small>")}
      ${n?X`<button type="button" class="ab d" title="Excluir foto" data-gfotodel="${t.id}">${Pa(to)}<span class="so">Excluir foto</span></button>`:""}</div></li>`)}</ul>`:Pa('<p class="small">Nenhuma foto ainda.</p>')}
    ${n&&s.length<10?X`<h3 class="fm-sec">Anexar foto</h3><div class="fields"><div class="fld w"><label for="gf_leg">Legenda (opcional)</label><input id="gf_leg" maxlength="300" placeholder="Ex.: antes da reforma; rampa pronta"></div></div>
      <div class="acts"><label class="b p imp-b">Tirar foto<input type="file" id="gf_cam" data-gfacao="${o}" accept="image/*" capture="environment" class="imp-f"></label><label class="b imp-b">Escolher foto<input type="file" id="gf_arq" data-gfacao="${o}" accept="image/jpeg,image/png,image/webp,image/heic" class="imp-f"></label></div>`:""}</div>
   <div class="fm-pe"><div class="err" id="ferr" role="alert"></div><div class="ok-msg" id="fok" role="status">${a||""}</div><div class="frow"><button type="button" class="b" data-fechar>Fechar</button></div></div>`,z("#dlg").open?z("#frm .fm-x").focus():z("#dlg").showModal(),s.forEach(async t=>{const m=document.querySelector(`[data-gfimg="${CSS.escape(t.id)}"]`);if(m)try{J[t.id]||(J[t.id]=URL.createObjectURL(await M.api.arquivoFotoGestao(t))),m.innerHTML=X`<img src="${J[t.id]}" alt="${t.legenda||"Foto da a\xE7\xE3o"}" loading="lazy">`}catch(p){m.innerHTML=X`<span class="small">${p.semRede?"Sem internet: a foto aparece quando o sinal voltar.":p.message}</span>`}})}async function Po(o,a){if(!ka("acoes_gestao",o)||!a)return;const s=Ta(),n=p=>{if(!s())return L(p,"aviso");z("#ferr").textContent=p,z("#fok").textContent=""};if(!no()&&navigator.onLine===!1)return n("A foto precisa de internet para subir. Guarde a foto no celular e anexe quando o sinal voltar.");let t;try{z("#fok").textContent="Preparando a foto\u2026",t=await ya.fotodia.reduzir(a)}catch(p){return n(p.message)}const m=((z("#gf_leg")||{}).value||"").trim();s()&&(z("#fok").textContent="Enviando\u2026");try{const p=await M.api.enviarFotoGestao(o,t,m);if(!M.eu||!M.db)return;(M.db.fotos_gestao||[]).some(u=>u.id===p.id)||(M.db.fotos_gestao=(M.db.fotos_gestao||[]).concat([p])),J[p.id]=URL.createObjectURL(t),ga[p.id]=t,ca(),s()?Fa(o,"Foto anexada."):L("Foto anexada.")}catch(p){n(p.semRede?"Sem internet agora: a foto n\xE3o subiu. Tente de novo quando o sinal voltar.":p.message)}}async function Fo(o){const a=(M.db.fotos_gestao||[]).find(s=>s.id===o);if(!a)return;const e=Ta();try{await M.api.excluirFotoGestao(a),M.db.fotos_gestao=(M.db.fotos_gestao||[]).filter(s=>s.id!==o),delete J[o],ca(),e()?Fa(a.acao,"Foto exclu\xEDda."):L("Foto exclu\xEDda.")}catch(s){const n=e()&&z("#ferr");n?n.textContent=ua.mensagemErro?ua.mensagemErro(s):s.message:L(s.message)}}async function Ka(o){try{const a=ga[o.id]||(ga[o.id]=await M.api.arquivoFotoGestao(o));return await new Promise((e,s)=>{const n=new FileReader;n.onload=()=>e(n.result),n.onerror=s,n.readAsDataURL(a)})}catch{return""}}function zo(){Object.keys(J).forEach(o=>{URL.revokeObjectURL(J[o]),delete J[o]}),Object.keys(ga).forEach(o=>delete ga[o])}var Oa=window.SQC=window.SQC||{},{html:A}=Oa.html,$a=Oa.dados,F=Oa.regras,T=Oa.estado,k=o=>Math.round(+o||0).toLocaleString("pt-BR"),Ya=(o,a,e)=>`${k(o)} ${Math.round(o)===1?a:e}`,Za={acoes:"a\xE7\xE3o conclu\xEDda",entregas:"entrega",parcerias:"parceria firmada",eventos:"evento ou feira",capacitados:"pessoa capacitada",servidores:"servidor novo",mudas:"muda doada",terceirizados:"a\xE7\xE3o com os terceirizados",publico:"participa\xE7\xE3o em evento ou forma\xE7\xE3o",refeitorio:"litro de leite no refeit\xF3rio"},ao=o=>Number(o.v)===1&&Za[o.k]?Za[o.k]:String(o.rot).toLowerCase();function oo(o){const a=$a.GESTAO.CICLO.ini,e=[["ciclo","Desde o in\xEDcio do ciclo",a,o]];for(let n=+a.slice(0,4)+1;n<=+o.slice(0,4);n++)e.push([String(n),String(n),`${n}-01-01`<a?a:`${n}-01-01`,`${n}-12-31`>o?o:`${n}-12-31`]);const s=new Date(o+"T12:00");return s.setDate(1),s.setMonth(s.getMonth()-11),e.push(["12m","\xDAltimos 12 meses",E(s)<a?a:E(s),o]),e}function eo(o){const a=oo(E(R())).find(e=>e[0]===o);a&&(T.grel={k:a[0],de:a[2],ate:a[3]})}function ko(o,a){const e=T.db,s=t=>String(t||"")>=o&&String(t||"")<=a,n=t=>String(t||"").slice(0,7)>=o.slice(0,7)&&String(t||"").slice(0,7)<=a.slice(0,7);return Object.assign({},e,{acoes_gestao:(e.acoes_gestao||[]).filter(t=>t.situacao==="Feito"&&String(t.fim||"")<=a?s(t.fim):(t.inicio?String(t.inicio)<=a:a>=E(R()))||t.situacao==="Planejado"&&a>=E(R())).map(t=>t.situacao==="Feito"&&String(t.fim||"")>a?Object.assign({},t,{situacao:"Em andamento"}):t),numeros_gestao:(e.numeros_gestao||[]).filter(t=>n(t.mes)),eventos:Array.isArray(e.eventos)?e.eventos.filter(t=>s(t.data)):e.eventos,producao:Array.isArray(e.producao)?e.producao.filter(t=>s(t.data)):e.producao})}function Io(){const o=E(R());T.grel||eo("ciclo");const{de:a,ate:e,k:s}=T.grel,n=T.gNumCampus;n===void 0&&ia();const t=ko(a,e),m=(t.acoes_gestao||[]).filter(i=>i.aprovacao==="Aprovado"),p=m.filter(i=>i.situacao==="Feito").sort((i,v)=>String(i.fim).localeCompare(String(v.fim))),u=m.filter(i=>i.situacao!=="Feito").sort((i,v)=>String(i.fim||"9").localeCompare(String(v.fim||"9"))),r=s==="ciclo",b=r?n||{}:{},l=F.conquistasGestao(t,b,e),g=F.planoAndamento(t,r&&n||null,e),f={};(t.numeros_gestao||[]).filter(i=>i.aprovacao==="Aprovado").forEach(i=>{const v=F.tipoIndicador(i.indicador);if(v!=="custo"&&v!=="receita"&&v!=="execucao"&&v!=="anulacao")return;const w=f[i.mes]=f[i.mes]||{mes:i.mes,custo:0,receita:0,execucao:0};v==="anulacao"?w.execucao-=+i.valor||0:w[v]+=+i.valor||0});const _=Object.values(f).sort((i,v)=>i.mes<v.mes?-1:1),C=i=>_.reduce((v,w)=>v+w[i],0),K=[];for(let i=+a.slice(0,4);i<=+e.slice(0,4);i++){const v=(T.db.numeros_gestao||[]).filter(D=>D.aprovacao==="Aprovado"&&String(D.mes||"").slice(0,4)===String(i)),w=v.filter(D=>F.tipoIndicador(D.indicador)==="orcamento").sort((D,Q)=>D.mes<Q.mes?1:-1)[0];if(!w)continue;const da=v.filter(D=>F.tipoIndicador(D.indicador)==="execucao").reduce((D,Q)=>D+(+Q.valor||0),0)-v.filter(D=>F.tipoIndicador(D.indicador)==="anulacao").reduce((D,Q)=>D+(+Q.valor||0),0),ea=D=>v.filter(Q=>F.tipoIndicador(Q.indicador)===D).reduce((Q,so)=>Q+(+so.valor||0),0);K.push([i,(+w.valor||0)+ea("credito")-ea("corte"),da])}const va=p.map(i=>[i,Ea(i.id)[0]]).filter(i=>i[1]).slice(-12),ba=i=>F.planoDe("acoes_gestao",i).join(", ")||"\u2014",Ma=oo(o),wa=A`<div class="rel-topo noprint">
    <div class="rel-per" role="group" aria-label="Período do relatório">
      ${Ma.map(([i,v])=>A`<button type="button" class="b s${i===s?" on":""}" data-grp="${i}" aria-pressed="${String(i===s)}">${v}</button>`)}
    </div>
    <div class="rel-bts acts">
      <button type="button" class="b" data-print>Imprimir</button><button type="button" class="b" data-relpdf>Compartilhar PDF</button
      ><button type="button" class="b p" data-relword>Baixar para o Word</button>
    </div>
  </div>`,B=(i,v,w)=>v.length?A`<div class="scroll" role="region" aria-label="${i.join(", ")}" tabindex="0">
          <table>
            <thead>
              <tr>
                ${i.map(da=>A`<th>${da}</th>`)}
              </tr>
            </thead>
            <tbody>
              ${v.map(da=>A`<tr>
                    ${da.map(ea=>/^-?R\$|^\d+%$/.test(String(ea).trim())?A`<td class="n">${ea}</td>`:A`<td>${ea}</td>`)}
                  </tr>`)}
            </tbody>
          </table>
        </div>`:A`<p>${w}</p>`,Y=i=>F.aprovadoPelaMesmaPessoa(i)?"lan\xE7ado e aprovado pela Dire\xE7\xE3o-Geral":i.alterado_dg?"alterado pela Dire\xE7\xE3o-Geral":"",d=[].concat(m.map(i=>["A\xE7\xE3o",i.titulo+(i.setor?` (${i.setor})`:""),i])).concat((t.numeros_gestao||[]).filter(i=>i.aprovacao==="Aprovado").map(i=>["N\xFAmero do m\xEAs",`${i.indicador}, ${W(i.mes)}${i.setor?` (${i.setor})`:""}`,i])).filter(([,,i])=>Y(i)),y=i=>Y(i)?` [${Y(i)}]`:"",Z=A`<div class="rel gr-rel">
    <header class="panel rel-doc rd-cab">
      <div class="rdc-top">
        <span class="rdc-tag"
          ><img src="assets/icone.svg" alt="" width="40" height="40" /><span class="rel-sup">Relatório da gestão</span></span
        ><span class="rdc-per"><span class="so">Período: </span>${h(a)} a ${h(e)}</span>
      </div>
      <div class="rdc-tit">
        <h2>Gestão do IFRN Campus Apodi</h2>
        <p class="rdc-sub">Ciclo de gestão de ${h($a.GESTAO.CICLO.ini)} a ${h($a.GESTAO.CICLO.fim)}</p>
      </div>
      <dl class="rdc-meta">
        <div>
          <dt>Período</dt>
          <dd>${h(a)} a ${h(e)}</dd>
        </div>
        <div>
          <dt>O que entra</dt>
          <dd>
            Das ações e números do mês, só o que a Direção-Geral aprovou; os dados da fazenda e do manejo vêm dos registros dessas áreas
          </dd>
        </div>
      </dl>
      <p class="rdc-ger">Gerado em ${h(o)}, com base nos registros do sistema.</p>
    </header>
    <section class="panel rel-doc rs gr-s">
      <h3>1. Resumo</h3>
      <p>
        ${l.texto?s==="ciclo"?l.texto:l.texto.replace(/^Desde [0-9/]+,/,`De ${h(a)} a ${h(e)},`):"Nenhuma a\xE7\xE3o da gest\xE3o foi conclu\xEDda e aprovada neste per\xEDodo."}
      </p>
      <p>
        ${Ya(p.length,"a\xE7\xE3o conclu\xEDda","a\xE7\xF5es conclu\xEDdas")} no período e ${Ya(u.length,"a\xE7\xE3o","a\xE7\xF5es")} em andamento ou
        ${u.length===1?"planejada":"planejadas"}. ${g.feito} das ${g.total} ações do plano de ação da gestão
        ${g.feito===1?"foi contemplada":"foram contempladas"} por ações da gestão concluídas e aprovadas${g.relacionado>0&&A`; ${g.relacionado===1?"outra tem":`outras ${g.relacionado} t\xEAm`} só registro relacionado (números do mês, projeto de
        manejo ou fazenda), que não é conferido contra o plano`}.
      </p>
      <h4>Aprovação</h4>
      <p>
        ${d.length?`Dos itens aprovados no per\xEDodo, ${d.length===1?"um n\xE3o passou":d.length+" n\xE3o passaram"} pela aprova\xE7\xE3o de outra pessoa: foram lan\xE7ados e aprovados pela pr\xF3pria Dire\xE7\xE3o-Geral, ou alterados por ela depois de o setor enviar.`:m.length+(t.numeros_gestao||[]).filter(i=>i.aprovacao==="Aprovado").length?"Todos os itens aprovados no per\xEDodo foram lan\xE7ados por um setor e aprovados pela Dire\xE7\xE3o-Geral, sem altera\xE7\xE3o dela.":"Nenhum item aprovado no per\xEDodo."}
      </p>
      ${d.length>0&&B(["Tipo","Item","Aprova\xE7\xE3o"],d.map(([i,v,w])=>[i,v,Y(w)]),"")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>2. Plano de ação da gestão</h3>
      <p>
        Ação do plano contemplada: tem ação da gestão concluída e aprovada no período, ligada a ela por quem lançou e conferida pela
        Direção-Geral. Registro relacionado: algo do projeto de manejo, da fazenda ou dos números do mês que as palavras ou o tipo ligam a
        ela; mostra atividade, mas não comprova o cumprimento.
      </p>
      ${B(["Dimens\xE3o","Contempladas","Em andamento ou planejadas","S\xF3 registro relacionado","Total"],g.dims.map(i=>[i.nome,k(i.feito),k(i.andamento+i.planejado),k(i.relacionado),k(i.total)]).concat([["Total",k(g.feito),k(g.andamento+g.planejado),k(g.relacionado),k(g.total)]]),"")}
      <h4>Ações do plano contempladas</h4>
      ${B(["C\xF3digo","A\xE7\xE3o do plano","O que contemplou"],g.dims.flatMap(i=>i.itens).filter(i=>i.estado==="feito").map(i=>[i.cod,i.texto,i.acoes.filter(v=>v.situacao==="Feito").map(v=>v.titulo).join("; ")]),"Nenhuma a\xE7\xE3o do plano contemplada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>3. O que ficou pronto</h3>
      ${B(["Eixo","A\xE7\xE3o","Pronta em","Custo","Plano"],p.map(i=>[F.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:"")+y(i),h(i.fim),i.custo?N(i.custo):"\u2014",ba(i)]),"Nenhuma a\xE7\xE3o conclu\xEDda e aprovada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>4. Em andamento e planejado</h3>
      ${B(["Eixo","A\xE7\xE3o","Situa\xE7\xE3o","Prazo","Plano"],u.map(i=>[F.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:"")+y(i),i.situacao,i.fim?h(i.fim):"\u2014",ba(i)]),"Nenhuma a\xE7\xE3o em andamento ou planejada aprovada.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>5. Custo, arrecadação e orçamento</h3>
      ${B(["M\xEAs","Custo de manuten\xE7\xE3o","Arrecada\xE7\xE3o pr\xF3pria","Despesa executada"],_.map(i=>[W(i.mes),N(i.custo),N(i.receita),N(i.execucao)]).concat(_.length?[["Total",N(C("custo")),N(C("receita")),N(C("execucao"))]]:[]),"Nenhum n\xFAmero do m\xEAs aprovado no per\xEDodo.")}
      ${K.length>0&&A`<h4>Execução do orçamento (ano inteiro)</h4>
        ${B(["Ano","Or\xE7amento (LOA)","Executado","%"],K.map(([i,v,w])=>[String(i),N(v),N(w),v?Math.round(100*w/v)+"%":"\u2014"]),"")}`}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>6. O campus em números</h3>
      ${n&&!r?A`<ul>
              ${l.destaques.map(i=>A`<li>${i.un==="R$"?N(i.v):k(i.v)} ${ao(i)}${i.sub?A` (${i.sub})`:""}</li>`)}
            </ul>
            <p>
              Os números da fazenda, do viveiro e do projeto de manejo saem só no relatório desde o início do ciclo: o servidor entrega o
              total desde ${h($a.GESTAO.CICLO.ini)}, não por período.
            </p>`:n?A`<ul>
                ${l.destaques.map(i=>A`<li>${i.un==="R$"?N(i.v):k(i.v)} ${ao(i)}${i.sub?A` (${i.sub})`:""}</li>`)}
              </ul>
              <p>Os números da fazenda, do viveiro e do projeto de manejo valem desde ${h($a.GESTAO.CICLO.ini)}, como nas abas deles.</p>`:A`<p>Os números da fazenda e do projeto de manejo aparecem depois que o banco os entregar (script 24 ou mais novo).</p>`}
    </section>
    ${va.length>0&&A`<section class="panel rel-doc rs gr-s">
      <h3>7. Fotos das ações concluídas</h3>
      <ul class="gr-fotos">
        ${va.map(([i,v])=>A`<li>
              <figure data-relfoto="${v.id}" data-grfoto="${v.id}">
                <span class="small">carregando a foto…</span>
                <figcaption>${i.titulo} · pronta em ${h(i.fim)}${v.legenda?A` · ${v.legenda}`:""}</figcaption>
              </figure>
            </li>`)}
      </ul>
    </section>`}
    <div class="panel rel-doc rd-ass" role="group" aria-label="Assinatura">
      <p class="rd-ass-d">Apodi/RN, ${h(o)}.</p>
      <div class="rd-ass-g">
        <div class="rd-ass-b">
          <span class="rd-ass-l" aria-hidden="true"></span><b>${F.direcao(T.eu)&&T.eu.nome?T.eu.nome:""}</b
          ><span>Direção-Geral do IFRN Campus Apodi</span>
        </div>
      </div>
    </div>
  </div>`;return setTimeout(To,0),A`<div class="head dx-cab gs-cab noprint">
        <div>
          <h2>Relatório da gestão</h2>
          <p>Para o Conselho Escolar, a prestação de contas e a reitoria: monte por período, confira e baixe em PDF ou Word.</p>
        </div>
      </div>
      ${wa} ${Z}`}async function To(){for(const o of document.querySelectorAll("#view .gr-rel [data-grfoto]")){if(o.querySelector("img")||o.dataset.erro)continue;const a=(T.db.fotos_gestao||[]).find(t=>t.id===o.dataset.grfoto),e=a?await Ka(a):"",s=o.querySelector("span.small");if(!e){o.dataset.erro="1",s&&(s.textContent="A foto n\xE3o carregou.");continue}const n=document.createElement("img");n.src=e,n.alt=(o.querySelector("figcaption")||{}).textContent||"Foto da a\xE7\xE3o",s&&s.replaceWith(n)}}export{za as IC_EIXO,Fa as abrirFotosGestao,I as anel,Po as anexarFotoGestao,jo as aprovarVarios,ia as carregarNumerosCampus,Do as copiarConquistas,Eo as decidir,eo as escolherPeriodo,zo as esquecerFotosGestao,Fo as excluirFotoGestao,Ka as fotoParaRelatorio,Ea as fotosDe,Ua as marcados,yo as marcarTodos,No as nFotos,Ja as podeFoto,sa as rsCurto,Mo as telaGAcessos,qo as telaGAcoes,Ao as telaGAprovar,wo as telaGConquistas,So as telaGNumeros,vo as telaGPainel,Go as telaGPlano,Io as telaGRelatorio,ma as todos};
