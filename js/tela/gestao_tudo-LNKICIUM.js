import{$ as P,IC_EIXO as Da,IC_LIXO as Za,IC_SX as S,brl as R,by as Ra,demo as ao,dt as h,gravarRegistro as La,hoje as O,iso as y,link as _a,mesExtenso as Y,render as sa,secoesDaDirecao as oo,tabela as xa,toast as F}from"./chunk-MWUMWLQV.js";var ma=window.SQC=window.SQC||{},{html:d,cru:M}=ma.html,Sa=ma.dados,C=ma.regras,g=ma.estado,B=o=>R(o).replace("R$ ","R$\xA0"),W=(o,a,e)=>`${o.toLocaleString("pt-BR")} ${o===1?a:e}`,Na={acao:["A\xE7\xE3o","bandeira"],divulgacao:["Divulga\xE7\xE3o","olho"],parceria:["Parceria","gente"]},eo={gconquistas:"Ver as conquistas",gacoes:"Ir para A\xE7\xF5es",gnumeros:"Ir para N\xFAmeros do m\xEAs"},J=o=>C.rsCurto(o),k=(o,a,e,s,n,t)=>{const m=2*Math.PI*18,u=Math.max(0,Math.min(100,Math.round(o||0))),c=d`<span class="dx-kpi-topo"
      ><span class="dx-anel" aria-hidden="true"
        ><svg viewBox="0 0 44 44" width="52" height="52" focusable="false">
          <circle cx="22" cy="22" r="18" class="tr" />
          ${u>0&&d`<circle
            cx="22"
            cy="22"
            r="18"
            class="pg"
            stroke-dasharray="${(m*u/100).toFixed(2)} ${m.toFixed(2)}"
            transform="rotate(-90 22 22)"
          />`}</svg
        ><b>${u}%</b></span
      ><span class="dx-kpi-n"><b class="${String(a).length>6?"dx-lg":""}">${a}</b><small>${e}</small></span></span
    ><span class="dx-kpi-r">${s}</span><span class="medidor fino" aria-hidden="true"><i style="width:${u}%"></i></span
    ><span class="dx-kpi-s">${n}</span>`;return t?d`<button type="button" class="dx-kpi" data-tab="${t}">${c}</button>`:d`<div class="dx-kpi">${c}</div>`};function so(o){const a=o.ciclo,e=[];for(let n=+a.ini.slice(0,4);n<=+a.fim.slice(0,4);n++)e.push(n);const s=+y(O()).slice(0,4);return d`<div class="head dx-cab gs-cab">
    <div>
      <h2>Gestão do campus</h2>
      <p>
        Ciclo de ${h(a.ini)} a ${h(a.fim)} · ${a.pct}% do tempo ·
        ${a.faltam>1?d`faltam ${a.faltam.toLocaleString("pt-BR")} dias`:a.faltam===1?"falta 1 dia":"encerrado"}
      </p>
    </div>
    <div
      class="linha-tempo-mini"
      role="img"
      aria-label="${d`Ano ${Math.max(1,Math.min(e.length,s-e[0]+1))} de ${e.length} do ciclo`}"
      style="--n:${e.length}"
    >
      ${e.map(n=>d`<span class="${n<s?"passou":n===s?"agora":""}" title="${n}"></span>`)}
    </div>
  </div>`}function to(o,a){const e=C.direcao(g.eu),s=y(O()),n=[];e&&o.esperando>0&&n.push(["pend","Aprovar",`${W(o.esperando,"lan\xE7amento espera","lan\xE7amentos esperam")} a sua aprova\xE7\xE3o`,"S\xF3 entra no painel o que a Dire\xE7\xE3o-Geral aprova.","","gaprovar"]);const t=e?0:(g.db.acoes_gestao||[]).concat(g.db.numeros_gestao||[]).filter(c=>c.aprovacao==="Enviado"&&c.criado_por===g.eu.id).length;t&&n.push(["pend","Aprova\xE7\xE3o",`${W(t,"lan\xE7amento seu","lan\xE7amentos seus")} esperando aprova\xE7\xE3o da Dire\xE7\xE3o-Geral`,"Entra no painel assim que for aprovado.","","gacoes"]),(g.db.acoes_gestao||[]).filter(c=>c.aprovacao==="Devolvido"&&(e||c.criado_por===g.eu.id)).forEach(c=>n.push(["pend","Devolvido",c.titulo,c.motivo||"Corrija e envie de novo.","","gacoes"])),(g.db.acoes_gestao||[]).filter(c=>c.aprovacao==="Aprovado"&&c.situacao!=="Feito"&&c.fim&&c.fim<s).sort((c,r)=>c.fim<r.fim?-1:1).forEach(c=>n.push(["bad","Prazo vencido",c.titulo,`${C.eixosDe(c).join(", ")}${c.setor?" \xB7 "+c.setor:""}`,c.fim,"gacoes"]));const m=(()=>{const c=new Date(s+"T12:00");return c.setDate(1),c.setMonth(c.getMonth()-1),y(c).slice(0,8)+"01"})();m>=Sa.GESTAO.CICLO.ini.slice(0,8)+"01"&&!(g.db.numeros_gestao||[]).some(c=>c.mes===m&&C.tipoIndicador(c.indicador)==="custo")&&n.push(["pend","N\xFAmeros do m\xEAs",`Nenhum custo lan\xE7ado em ${Y(m)}`,"Energia, \xE1gua e contratos do m\xEAs passado: a fatura chega no come\xE7o do m\xEAs.","","gnumeros"]),a&&a.semConsumo&&n.push(["pend","Carbono",`Nenhum consumo lan\xE7ado nos 12 meses at\xE9 ${Y(m)}`,"O balan\xE7o de carbono usa s\xF3 os meses j\xE1 fechados (o m\xEAs corrente entra quando fechar). Sem os kWh e os litros de combust\xEDvel, conta s\xF3 o rebanho.","","gnumeros"]);const u=c=>{const r=Math.round((new Date(c+"T12:00")-new Date(s+"T12:00"))/864e5);return r<0?`venceu h\xE1 ${W(-r,"dia","dias")}`:r===0?"hoje":`em ${W(r,"dia","dias")}`};return d`<section class="at panel ${n.some(c=>c[0]==="bad")?"crit":n.length?"pend":""}" aria-label="O que pede atenção">
    <div class="at-cab">
      <h2 class="sx c-terra">${M(S.atencao)}O que pede atenção</h2>
      <span class="chip">${n.length?W(n.length,"aviso","avisos"):"nada pendente"}</span>
    </div>
    ${n.length?d`<div class="at-col" aria-hidden="true"><span>Problema</span><span>Prazo</span><span></span></div>
          <ul class="at-lista">
            ${n.slice(0,10).map(c=>d`<li class="at-item ${c[0]}">
                  <div class="at-txt">
                    <span class="at-tag">${c[0]==="bad"?"Urgente":"Aten\xE7\xE3o"} · ${c[1]}</span><b>${c[2]}</b
                    ><span class="small">${c[3]}</span>
                  </div>
                  <div class="at-prazo">
                    ${c[4]?d`${h(c[4])}<small>${u(c[4])}</small>`:d`<span class="at-sem">sem prazo</span>`}
                  </div>
                  <div class="at-acao"><button class="b res" data-tab="${c[5]}">Resolver</button></div>
                </li>`)}
          </ul>`:d`<p class="small">Nada esperando aprovação, nenhum prazo vencido, números do mês passado lançados.</p>`}
  </section>`}function no(o){if(o===void 0)return d`<section class="panel box gs-sug">
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;const a=C.sugestoesGestao(g.db,o||{},y(O())),e=s=>d`<li class="gs-sg ${s.tipo}">
      <span class="gs-sg-i" aria-hidden="true">${M(S[Na[s.tipo][1]])}</span>
      <div>
        <span class="gs-sg-t">${Na[s.tipo][0]}</span><b>${s.titulo}</b>
        <p>${s.porque}</p>
        ${s.aba&&d`<button type="button" class="b gs-sg-b" data-tab="${s.aba}">${eo[s.aba]}</button>`}
      </div>
    </li>`;return d`<section class="panel box gs-sug" aria-labelledby="gs-sug-t">
    <div class="at-cab">
      <h2 class="sx c-roxo" id="gs-sug-t">${M(S.lupa)}Sugestões para a gestão</h2>
      <span class="chip">${a.length?W(a.length,"sugest\xE3o","sugest\xF5es"):"sem dados ainda"}</span>
    </div>
    <p class="small">Ações, divulgação e parcerias tiradas do que já foi lançado no sistema: cada uma diz o número de onde veio.</p>
    ${a.length?d`<ul class="gs-sgs">
            ${a.slice(0,6).map(e)}
          </ul>
          ${a.length>6&&d`<details class="dx-como gs-sg-mais">
            <summary>Ver as outras ${a.length-6}</summary>
            <ul class="gs-sgs">
              ${a.slice(6).map(e)}
            </ul>
          </details>`}`:d`<p>As sugestões aparecem quando houver ações, números do mês, produção ou atividades lançados.</p>`}
  </section>`}function io(o){if(o===void 0)return"";const a=C.conquistasGestao(g.db,o||{},y(O())),e=a.marcos.filter(n=>n.feito).reduce((n,t)=>n+(t.de||1),0),s=a.linha[0]&&a.linha[0].itens[0];return d`<section class="panel box gs-cq" aria-labelledby="gs-cq-t">
    <div class="at-cab">
      <h2 class="sx c-ouro" id="gs-cq-t">${M(S.bandeira)}Conquistas do ciclo</h2>
      <span class="chip ${e?"ok":""}">${W(e,"marco alcan\xE7ado","marcos alcan\xE7ados")}</span>
    </div>
    <p>${a.texto||"Quando uma a\xE7\xE3o for marcada como feita e aprovada, ela vira conquista."}</p>
    ${s&&d`<p class="small">A mais recente: ${s.titulo} (${h(s.fim)}).</p>`}
    <div class="acts gs-cq-a"><button type="button" class="b p" data-tab="gconquistas">Ver as conquistas</button></div>
  </section>`}function ro(o){const a=C.planoAndamento(g.db,o||null,y(O())),e=a.total?Math.round(100*a.feito/a.total):0,s=a.dims.slice().sort((n,t)=>n.feito/n.total-t.feito/t.total)[0];return d`<section class="panel box gs-pl" aria-labelledby="gs-pl-t">
    <h3 class="sx c-mar" id="gs-pl-t">${M(S.alvo)}Plano de ação da gestão</h3>
    <p class="gs-pl-n"><b>${a.feito}</b> de ${a.total} ações do plano contempladas (${e}%)</p>
    <span class="medidor" role="img" aria-label="${d`${e}% das ações do plano contempladas`}"><i style="width:${e}%"></i></span>
    <p class="small">
      ${a.andamento+a.planejado>0&&d`${a.andamento+a.planejado} em andamento ou planejadas. `}${s&&d`Dimensão com menos: ${s.nome} (${s.feito} de ${s.total}).`}
    </p>
    <div class="acts gs-cq-a"><button type="button" class="b" data-tab="gplano">Ver o plano</button></div>
  </section>`}function lo(o){const a=o.orcamento,e=s=>B(s);return d`<section class="panel box gs-orc" aria-labelledby="gs-orc-t">
    <h3 class="sx c-ouro" id="gs-orc-t">${M(S.moeda)}Orçamento de ${a.ano}</h3>
    ${a.previsto>0?d`<p class="gs-pl-n"><b>${a.pct}%</b> executado · ${a.tempo}% do ano até o mês passado</p>
          <div class="medidor gs-orc-m" role="img" aria-label="${d`Executado ${a.pct}% do orçamento; ${a.tempo}% do ano até o mês passado`}">
            <i style="width:${Math.min(100,a.pct)}%"></i><span class="gs-orc-t" style="left:${a.tempo}%"></span>
          </div>
          <p class="small">
            ${e(a.executado)} de
            ${e(a.previsto)}${a.meses?d` · despesa de ${a.meses} ${a.meses===1?"m\xEAs":"meses"} lançada`:""}.
            ${a.pct+10<a.tempo?"A execu\xE7\xE3o est\xE1 atr\xE1s do tempo do ano: vale conferir o que falta empenhar.":a.pct>a.tempo+10?"A execu\xE7\xE3o est\xE1 \xE0 frente do tempo do ano. Contratos continuados costumam ser empenhados por estimativa no come\xE7o do ano; confira se o resto chega ao fim do ano.":"A execu\xE7\xE3o acompanha o tempo do ano."}
          </p>`:d`<p class="small">
          Lance em “Números do mês” o orçamento do campus no ano (LOA) e, a cada mês, a despesa executada (empenhada): aqui aparece quanto
          do orçamento já foi executado, comparado com o tempo do ano.
        </p>`}
    <div class="acts gs-cq-a">
      <button
        type="button"
        class="b"
        data-new="numeros_gestao"
        data-pre="${a.previsto>0?"indicador:Despesa executada no m\xEAs (empenhada)":"indicador:Or\xE7amento do campus no ano (LOA)"}"
      >
        ${a.previsto>0?"Lan\xE7ar a despesa do m\xEAs":"Lan\xE7ar o or\xE7amento do ano"}
      </button>
    </div>
  </section>`}function co(o){if(o===void 0)return d`<div class="esq-l" aria-busy="true"><span></span><span></span><span></span></div>`;if(!o)return d`<p class="small">Os números da fazenda e do manejo aparecem aqui depois que o script 24 for rodado no banco.</p>`;const a=o.manejo||{},e=o.mudas||{},s=p=>(Math.round((+p||0)*10)/10).toLocaleString("pt-BR",{maximumFractionDigits:1}),n=[],t={L:"litros",kg:"kg",tonelada:"t",d\u00FAzia:"d\xFAzias",unidade:"unidades",cacho:"cachos"},m=p=>t[p]||p,u={};(o.producao||[]).forEach(p=>(u[p.tipo]=u[p.tipo]||[]).push(p)),Object.keys(u).forEach(p=>{const $=u[p].sort((b,N)=>(+N.qtd||0)-(+b.qtd||0)),f=$.filter(b=>+b.refeitorio).map(b=>`${s(b.refeitorio)} ${m(b.unidade)}`),l=$.filter(b=>+b.doacao).map(b=>`${s(b.doacao)} ${m(b.unidade)}`);n.push([p==="Colheita"?"Frutas e colheita":p,`${s($[0].qtd)} ${m($[0].unidade)}`,[$.length>1?"tamb\xE9m "+$.slice(1).map(b=>`${s(b.qtd)} ${m(b.unidade)}`).join(" e "):"",f.length?`no refeit\xF3rio: ${f.join(" e ")}`:"",l.length?`doados: ${l.join(" e ")}`:"",$.some(b=>+b.descarte)?`descartado ou perdido: ${$.filter(b=>+b.descarte).map(b=>`${s(b.descarte)} ${m(b.unidade)}`).join(" e ")}`:""].filter(Boolean).join(" \xB7 ")])}),(+e.semeadas||+e.doadas)&&n.push(["Mudas do viveiro",`${s(e.doadas)} doadas`,`${s(e.semeadas)} semeadas${+e.municipios?` \xB7 ${s(e.municipios)} ${+e.municipios==1?"munic\xEDpio":"munic\xEDpios"}`:""}`]);const c=p=>p.especie==="Abelha"||/apicultura/i.test(String(p.setor||"")),r=(o.plantel||[]).filter(p=>!c(p)).reduce((p,$)=>p+(+$.qtd||0),0),q=(o.plantel||[]).filter(c).reduce((p,$)=>p+(+$.qtd||0),0);return(r||q)&&n.push(["Rebanho hoje",`${s(r)} ${r===1?"animal":"animais"}${q?` e ${s(q)} ${q===1?"caixa":"caixas"} de abelha`:""}`,(o.plantel||[]).map(p=>`${p.setor}: ${s(p.qtd)}`).join(" \xB7 ")]),(+a.aplicacoes||+a.famacha||+a.opg||+a.cmt)&&n.push(["Sanidade do rebanho",`${s(a.aplicacoes)} ${+a.aplicacoes==1?"aplica\xE7\xE3o":"aplica\xE7\xF5es"}`,`${s(a.famacha)} ${+a.famacha==1?"avalia\xE7\xE3o":"avalia\xE7\xF5es"} FAMACHA \xB7 ${s(a.opg)} OPG \xB7 ${s(a.cmt)} CMT${+a.protocolos?` \xB7 ${s(a.protocolos)} ${+a.protocolos==1?"protocolo aprovado":"protocolos aprovados"}`:""}`]),+a.atividades&&n.push(["Forma\xE7\xE3o e extens\xE3o",`${s(a.atividades)} ${+a.atividades==1?"atividade":"atividades"}`,`${s(a.publico)} ${+a.publico==1?"participa\xE7\xE3o":"participa\xE7\xF5es"}${+a.estudantes?` \xB7 ${s(a.estudantes)} ${+a.estudantes==1?"estudante":"estudantes"}`:""}${+a.agricultores?` \xB7 ${s(a.agricultores)} ${+a.agricultores==1?"agricultor":"agricultores"}`:""}${+a.mulheres?` \xB7 ${s(a.mulheres)} ${+a.mulheres==1?"mulher":"mulheres"}`:""}`]),n.length?d`<ul class="hj-l gs-cn">
          ${n.map(p=>d`<li>
                <span><b>${p[0]}</b><small>${p[2]}</small></span
                ><span class="gs-cn-v">${p[1]}</span>
              </li>`)}
        </ul>
        <p class="small">
          Desde ${h(Sa.GESTAO.CICLO.ini)}, como a Fazenda-escola e o projeto de manejo registraram: os mesmos números das abas Produção,
          Viveiro e do projeto, no mesmo período. Não é preciso lançar de novo.
        </p>`:d`<p class="small">Ainda não há produção nem manejo registrados no sistema.</p>`}function po(){const o=C.resumoGestao(g.db,y(O())),a=g.gNumCampus;a===void 0&&ia();const e=a?C.balancoCarbono(a,g.db.numeros_gestao||[],y(O())):null,s=o.feito+o.andamento+o.planejado,n=s?100*o.feito/s:0,t=o.eixos.filter(p=>p.feito+p.andamento+p.planejado>0).length,m=a&&a.mudas||{},u=s?["",`${o.feito} de ${s} lan\xE7adas`]:["","Nada aprovado ainda"],c=p=>{const $=p.feito+p.andamento+p.planejado,f=l=>$?Math.round(l/$*100):0;return d`<li class="gs-er">
      <span class="gs-er-n">${M(Da[p.ic]||"")}<b>${p.nome}</b></span>
      <span class="gs-bar" role="img" aria-label="${d`${p.feito} feitas, ${p.andamento} em andamento, ${p.planejado} planejadas`}"
        ><i class="gs-b1" style="width:${f(p.feito)}%"></i><i class="gs-b2" style="width:${f(p.andamento)}%"></i
        ><i class="gs-b3" style="width:${f(p.planejado)}%"></i
      ></span>
      <span class="gs-er-q"
        >${$?d`${p.feito} de ${$} ${$===1?"feita":"feitas"}`:"nenhuma ainda"}${p.atrasado>0?d` · <span class="chip bad">${p.atrasado} com prazo vencido</span>`:""}</span
      >
    </li>`},r=o.porMes.slice(-12),q=r.length?d`<div class="gs-tmw" role="region" aria-label="Custo e arrecadação por mês" tabindex="0">
          <table class="gs-tm" data-semcartao>
            <thead>
              <tr>
                <th>Mês</th>
                <th class="n">Custo</th>
                <th class="n">Arrecadação</th>
              </tr>
            </thead>
            <tbody>
              ${r.slice().reverse().map(p=>d`<tr>
                      <td>${Y(p.mes)}</td>
                      <td class="n">${B(p.custo)}</td>
                      <td class="n">${B(p.receita)}</td>
                    </tr>`)}
            </tbody>
          </table>
        </div>
        <p class="small">No ciclo: custo ${B(o.custoMeses)} · arrecadação ${B(o.receitaMeses)}</p>`:d`<p class="small">Nenhum número do mês aprovado ainda. Lance em “Números do mês”.</p>`;return d`${so(o)}
      ${g.api&&g.api.semGestao&&d`<div class="banner">
        <span><b>Falta o script 19 no banco.</b> Rode <code>19_gestao_do_campus.sql</code> no SQL Editor do Supabase.</span>
      </div>`}
      ${to(o,e)}
      <section class="dx-topo panel gs-dx gs-dx-p" aria-label="Indicadores da gestão">
        <div class="dx-exec">
          <span class="dx-rot">Ações lançadas já concluídas</span>
          <div class="dx-exec-num"><b>${Math.round(n)}%</b></div>
          <div><span class="chip ${u[0]}">${u[1]}</span></div>
          <div class="medidor" role="img" aria-label="${d`Concluídas ${Math.round(n)}%, tempo do ciclo ${o.ciclo.pct}%`}">
            <i class="${u[0]}" style="width:${Math.min(100,n)}%"></i><b style="left:${o.ciclo.pct}%"></b>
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
          ${k(100*t/o.eixos.length,t,` / ${o.eixos.length}`,"eixos com a\xE7\xE3o lan\xE7ada",`${o.andamento} em andamento \xB7 ${o.planejado} ${o.planejado===1?"planejada":"planejadas"}`,"gacoes")}
          ${k(o.custoAcoes?Math.min(100,100*o.economia/o.custoAcoes):0,J(o.economia),"","de economia por ano estimada (informada pelos setores) nas a\xE7\xF5es aprovadas",`${J(o.economiaFeita)} com as j\xE1 conclu\xEDdas \xB7 custo informado ${J(o.custoAcoes)}`,"gacoes")}
          ${k(o.custoMeses?100*o.receitaMeses/o.custoMeses:0,J(o.receitaMeses),"","de arrecada\xE7\xE3o pr\xF3pria no ciclo",`custo de manuten\xE7\xE3o ${J(o.custoMeses)}`,"gnumeros")}
          ${k(+m.semeadas?100*(+m.doadas||0)/+m.semeadas:0,(+m.doadas||0).toLocaleString("pt-BR"),"","mudas doadas pelo viveiro",`${(+m.municipios||0).toLocaleString("pt-BR")} munic\xEDpios \xB7 ${(+m.semeadas||0).toLocaleString("pt-BR")} semeadas`)}
        </div>
      </section>
      ${io(a)}
      <div class="two">${ro(a)} ${lo(o)}</div>
      ${no(a)}
      <div class="two">
        <section class="panel box" aria-labelledby="gs-cn-t">
          <h3 class="sx c-azul" id="gs-cn-t">${M(S.casa)}O campus em números</h3>
          ${co(a)}
        </section>
        ${mo(a)}
      </div>
      <details class="dx-mais" id="gs-mais" ${g.gsMais?" open":""}>
        <summary>
          <span class="dx-mais-i" aria-hidden="true">${M(S.grafico)}</span
          ><span class="dx-mais-t"
            ><b>Eixos e custos em detalhe</b
            ><small>Quanto cada eixo da gestão já fez, ação por ação, e o custo e a arrecadação do campus mês a mês.</small></span
          ><span class="dx-mais-v" aria-hidden="true"
            ><span class="dx-mais-a">Ver os eixos e custos</span><span class="dx-mais-f">Esconder</span></span
          >
        </summary>
        <div class="two">
          <section class="panel box">
            <h3 class="sx c-mar">${M(S.alvo)}Por eixo</h3>
            <p class="gs-leg">
              <span><i class="gs-b1"></i> feitas</span><span><i class="gs-b2"></i> em andamento</span
              ><span><i class="gs-b3"></i> planejadas</span>
            </p>
            <ul class="gs-ers">
              ${o.eixos.map(c)}
            </ul>
          </section>
          <section class="panel box">
            <h3 class="sx c-terra2">${M(S.grafico)}Custo e arrecadação por mês</h3>
            ${q}
          </section>
        </div>
      </details> `}var K=o=>(o>=100?Math.round(o):Math.round(o*10)/10).toLocaleString("pt-BR"),ta=(o,a,e)=>e(o)===e(a)?e(o):`${e(o)} a ${e(a)}`,na=o=>Math.round(o).toLocaleString("pt-BR");function mo(o){const a=d`<h3 class="sx c-verde" id="gs-co2-t">${M(S.nuvem)}Balanço de carbono (estimativa)</h3>`;if(o===void 0)return d`<section class="panel box gs-co2">
      ${a}
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;if(!o)return d`<section class="panel box gs-co2" aria-labelledby="gs-co2-t">
      ${a}
      <p class="small">Aparece aqui depois que o script 22 for rodado no banco.</p>
    </section>`;const e=C.balancoCarbono(o,g.db.numeros_gestao||[],y(O())),s=Sa.CARBONO,n=e.rebanho.filter(u=>u.t>0).map(u=>[`Rebanho: ${u.setor}`,`${na(u.qtd)} ${u.qtd===1?"animal":"animais"} \xB7 metano da digest\xE3o`,u.t]).concat(e.consumos.filter(u=>u.meses>0).map(u=>[u.indicador.replace(/ \(.*\)$/,""),`${na(u.quantidadeAno)} ${u.unidade} por ano${u.meses<12?` (m\xE9dia de ${u.meses} ${u.meses===1?"m\xEAs":"meses"})`:""}`,u.t])),t=`de ${Math.round(e.sob[0]*100)}% a ${Math.round(e.sob[e.sob.length-1]*100)}% vingando`,m=e.emite<=0?d`<p class="gs-co2-v">Ainda sem dados: o rebanho vem da Fazenda-escola e os consumos de “Números do mês”.</p>`:e.semConsumo?d`<p class="gs-co2-v">
            <span class="chip f">Conta incompleta</span> Sem a energia e os combustíveis dos meses já fechados em “Números do mês”, só o
            rebanho entra no que o campus emite: o balanço ainda não diz se ele é carbono neutro. O mês corrente entra quando fechar.
          </p>`:e.neutro&&!e.neutroCampus?d`<p class="gs-co2-v">
              <span class="chip ok">Neutro contando as mudas doadas (estimativa)</span> Só com as árvores plantadas no próprio campus a
              conta ainda não fecha; as mudas doadas para plantio contam se vingarem onde foram plantadas.
            </p>`:e.neutro?d`<p class="gs-co2-v">
                <span class="chip ok">Carbono neutro (estimativa)</span> Só as árvores plantadas no campus já capturam mais do que ele
                emite.
              </p>`:d`<p class="gs-co2-v">
                <span class="chip f">${e.talvez?"Perto de neutro":"Ainda n\xE3o \xE9 carbono neutro"}</span> Faltam
                <b>${ta(e.faltaMin,e.faltaMax,K)} t de CO₂e por ano</b>: plantar no campus
                <b>${ta(e.mudasMin,e.mudasMax,na)} mudas de árvore</b> fecharia a conta.
              </p>`;return d`<section class="panel box gs-co2" aria-labelledby="gs-co2-t">
    ${a} ${m}
    <ul class="hj-l gs-cn">
      ${n.map(u=>d`<li>
            <span><b>${u[0]}</b><small>${u[1]}</small></span
            ><span class="gs-cn-v">${K(u[2])} t</span>
          </li>`)}
      <li class="gs-co2-tot">
        <span><b>Emite por ano</b></span
        ><span class="gs-cn-v">${K(e.emite)} t</span>
      </li>
      <li>
        <span
          ><b>Captura das árvores plantadas no campus</b
          ><small>${na(e.arvoresCampus)} ${e.arvoresCampus===1?"muda":"mudas"} · ${t}</small></span
        ><span class="gs-cn-v">${ta(e.capCampus[0],e.capCampus[1],K)} t</span>
      </li>
      <li>
        <span
          ><b>Captura das mudas de árvore doadas para plantio</b
          ><small>${na(e.arvoresDoadas)} ${e.arvoresDoadas===1?"muda doada":"mudas doadas"} · ${t}</small></span
        ><span class="gs-cn-v">${ta(e.capDoadas[0],e.capDoadas[1],K)} t</span>
      </li>
      <li class="gs-co2-tot">
        <span><b>Captura por ano</b></span
        ><span class="gs-cn-v">${ta(e.capMin,e.capMax,K)} t</span>
      </li>
    </ul>
    <details class="dx-como gs-co2-d">
      <summary>Como a conta é feita</summary>
      <p>
        Em toneladas de CO₂ equivalente por ano. Rebanho: animais ativos × metano da digestão por cabeça (IPCC 2019: bovino de leite
        ${s.ENTERICA.Bovino} kg, caprino e ovino ${s.ENTERICA.Caprino} kg, suíno ${s.ENTERICA.Su\u00EDno} kg) × ${s.GWP_CH4}. Energia: kWh ×
        ${String(s.CONSUMO["Energia consumida (kWh)"]).replace(".",",")} kg (fator médio da rede, MCTI, 2023); diesel
        ${String(s.CONSUMO["Diesel consumido (litros)"]).replace(".",",")} kg e gasolina
        ${String(s.CONSUMO["Gasolina consumida (litros)"]).replace(".",",")} kg por litro (só a parte fóssil); gás
        ${String(s.CONSUMO["G\xE1s de cozinha (kg)"]).replace(".",",")} kg por kg. Captura: as mudas de árvore plantadas no campus e as doadas
        para plantio fora dele (arborização, recuperação de área, mata ciliar, pomar, paisagismo; a doação em feira, para educação ambiental
        ou "outro" não entra, porque não diz onde a muda foi plantada), com o CO₂ da espécie em 20 anos ÷ 20. As doadas são plantadas e
        cuidadas por quem recebeu: entram na conta como contribuição do viveiro, e quem recebeu pode contá-las também. Fora da conta:
        esterco, adubo, árvores que já existiam e o solo. É estimativa com fatores públicos, não inventário certificado nem crédito de
        carbono.
      </p>
    </details>
  </section>`}function ia(){g.gBuscando||(g.gBuscando=!0,g.api.numerosCampus().catch(()=>null).then(o=>{g.gBuscando=!1,g.mudar({gNumCampus:o?C.ajustarNumerosCampus(o):null})}))}var uo=()=>g.eu&&g.eu.orgao?"setor:"+g.eu.orgao:"",go=()=>xa("acoes_gestao",null,uo()),$o=()=>xa("numeros_gestao");function vo(){const o=[].concat((g.db.acoes_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["acoes_gestao",n])).concat((g.db.numeros_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["numeros_gestao",n])),a=n=>(g.db.pessoas.find(t=>t.id===n)||{}).nome||"",e=g.gapMais||100,s=([n,t])=>{const m=n==="acoes_gestao",u=m?[t.setor,t.custo>0?`custo ${B(t.custo)}`:"",t.economia>0?`economia ${B(t.economia)} por ano`:"",+t.pessoas>0?`${t.pessoas} pessoas`:""]:[t.setor,t.fonte?`fonte: ${t.fonte}`:""],c=C.tipoIndicador(t.indicador)==="consumo"?`${(+t.valor||0).toLocaleString("pt-BR",{maximumFractionDigits:2})} ${C.unidadeIndicador(t.indicador)}`:B(t.valor),r=m?t.titulo:`${t.indicador}: ${c}`;return d`<li class="at-item gs-ap" data-id="${t.id}">
      <div class="at-txt">
        <span class="at-tag">${m?d`${C.eixosDe(t).join(", ")} · ${t.situacao}`:d`Número do mês · ${Y(t.mes)}`}</span>
        <b>${m?t.titulo:d`${t.indicador}: ${c}`}</b>
        <span class="small"
          >Lançado por ${a(t.criado_por)||"um setor"}${u.filter(Boolean).length?" \xB7 "+u.filter(Boolean).join(" \xB7 "):""}</span
        >
        ${t.descricao&&d`<span class="small">${t.descricao}</span>`}
        ${t.evidencia&&M(_a(t.evidencia,"Ver a evid\xEAncia","small"))}
      </div>
      <div class="at-prazo">
        ${m&&t.fim?d`${h(t.fim)}<small>${t.situacao==="Feito"?"pronto em":"prazo"}</small>`:m?d`<span class="at-sem">sem prazo</span>`:""}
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
            ${(g.gsel||new Set).has(n+":"+t.id)?M("checked"):""}
          />Selecionar</label
        ><button type="button" class="b" data-gdevolver="${n+":"+t.id}" aria-label="${"Devolver: "+r}">Devolver</button
        ><button type="button" class="b p" data-gaprovar="${n+":"+t.id}" aria-label="${"Aprovar: "+r}">Aprovar</button>
      </div>
    </li>`};return d`<div class="head">
        <div>
          <h2>Aprovar</h2>
          <p>
            O que os setores lançaram e ainda não entrou no painel. Aprove, ou devolva com o motivo: o setor vê o motivo, corrige e o
            lançamento volta para cá.
          </p>
        </div>
      </div>
      ${o.length?d`<section class="at panel pend" aria-label="Esperando aprovação">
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
            <div class="at-col" aria-hidden="true"><span>Lançamento</span><span>Data</span><span></span></div>
            <ul class="at-lista gs-aps">
              ${o.slice(0,e).map(s)}
            </ul>
            ${o.length>e&&d`<p class="ag-mais">
              <button type="button" class="b s" data-gapmais>
                Mostrar mais ${Math.min(100,o.length-e)}
                <span class="small">(faltam ${(o.length-e).toLocaleString("pt-BR")} de ${o.length.toLocaleString("pt-BR")})</span>
              </button>
            </p>`}
          </section>`:d`<div class="panel">
            <div class="vazio">
              ${M(S.passos)}<b>Nada esperando aprovação</b>
              <p>Quando um setor lançar uma ação ou um número do mês, ele aparece aqui.</p>
            </div>
          </div>`}`}async function bo(o){if(!C.direcao(g.eu))return;if(!o.length)return F("Marque \u201CSelecionar\u201D nos lan\xE7amentos que quer aprovar.");let a=0,e=0,s="";for(const m of o){const[u,c]=String(m).split(":"),r=(g.db[u]||[]).find(f=>f.id===c);if(!r||r.aprovacao!=="Enviado"){e++;continue}F(`Aprovando ${a+1} de ${o.length}\u2026`);const q=Object.assign({},r,{aprovacao:"Aprovado",motivo:null}),p=C.validar(g.db,u,q,r,g.eu);if(p){s=s||p;continue}const $=await La(u,q,r);$.ok?a++:s=s||$.msg||"N\xE3o foi poss\xEDvel gravar."}g.gsel&&o.forEach(m=>g.gsel.delete(m));const n=o.length-a-e;if(!a&&!n)return F("Os marcados j\xE1 tinham sido decididos: a lista foi atualizada."),sa(),Aa(0);const t=ra().length-n;F((a?`${a} ${a===1?"aprovado":"aprovados"}: j\xE1 ${a===1?"conta":"contam"} no painel.`:"Nenhum aprovado.")+(n>0?` ${n} ${n===1?"ficou":"ficaram"} na lista: ${s||"o servidor n\xE3o respondeu; tente de novo."}`:"")+(t>0?` ${t.toLocaleString("pt-BR")} ${t===1?"continua esperando":"continuam esperando"} (n\xE3o ${t===1?"estava marcado":"estavam marcados"}).`:"")),sa(),Aa(0)}var Pa=()=>{const o=new Set(g.gsel||[]);return document.querySelectorAll("#view [data-gsel]").forEach(a=>a.checked?o.add(a.dataset.gsel):o.delete(a.dataset.gsel)),[...o]},fo=()=>{const o=new Set(ra());return Pa().filter(a=>o.has(a))};function ho(){const o=ra(),a=g.gsel||new Set,e=o.length>0&&o.every(s=>a.has(s));g.gsel=e?new Set:new Set(o),document.querySelectorAll("#view [data-gsel]").forEach(s=>s.checked=g.gsel.has(s.dataset.gsel)),Fa()}function Fa(){const o=fo().length,a=ra().length,e=document.querySelector("#gs-marcados"),s=document.querySelector("#view [data-gselall] .gs-t");e&&(e.textContent=o?`${o.toLocaleString("pt-BR")} de ${a.toLocaleString("pt-BR")} marcados.`:""),s&&(s.textContent=a&&o===a?"Desmarcar todos":`Selecionar todos (${a.toLocaleString("pt-BR")})`)}document.addEventListener("change",o=>{const a=o.target&&o.target.closest&&o.target.closest("#view [data-gsel]");a&&(g.gsel=g.gsel||new Set,a.checked?g.gsel.add(a.dataset.gsel):g.gsel.delete(a.dataset.gsel),Fa())});var ra=()=>["acoes_gestao","numeros_gestao"].flatMap(o=>(g.db[o]||[]).filter(a=>a.aprovacao==="Enviado").map(a=>o+":"+a.id)),ja=new Set;async function qo(o,a){if(!ja.has(o)){ja.add(o);try{return await Co(o,a)}finally{ja.delete(o)}}}async function Co(o,a){const[e,s]=String(o).split(":"),n=(g.db[e]||[]).find(f=>f.id===s);if(!n||!C.direcao(g.eu))return;const t=document.getElementById("gmot-"+s),m=t&&t.closest(".gs-mot"),u=t&&t.value||"";if(!a&&!u.trim()){if(m&&m.hidden){m.hidden=!1,t.focus();return}if(t){let f=m&&m.querySelector(".gs-mot-err");m&&!f&&(f=document.createElement("p"),f.className="err gs-mot-err",f.id="gmot-err-"+s,m.appendChild(f)),f&&(f.textContent="Escreva o motivo para devolver: o setor l\xEA e corrige.",t.setAttribute("aria-describedby",f.id)),t.setAttribute("aria-invalid","true"),t.focus()}F("Para devolver, escreva o motivo (o setor v\xEA).");return}const c=Object.assign({},n,{aprovacao:a?"Aprovado":"Devolvido",motivo:a?null:u.trim()}),r=C.validar(g.db,e,c,n,g.eu);if(r)return F(r);const q=await La(e,c,n);if(!q.ok)return F(q.msg||"N\xE3o foi poss\xEDvel gravar.");F(a?"Aprovado: j\xE1 conta no painel.":"Devolvido ao setor, com o motivo.");const p=[...document.querySelectorAll("#view .gs-ap")],$=p.findIndex(f=>f.dataset.id===s);sa(),Aa($)}function Aa(o){const a=[...document.querySelectorAll("#view .gs-ap")],e=a[Math.min(Math.max(o,0),a.length-1)],s=e&&e.querySelector("button"),n=document.querySelector("#view h1, #view h2"),t=s||n;t&&(s||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!1}))}var xo=()=>{const o=(g.db.pessoas||[]).filter(e=>C.DO_PROJETO.includes(e.perfil)&&C.CAMPUS.includes(e.campus)&&e.ativo!==!1),a=o.length>0&&d`<section class="panel box g-pr" aria-labelledby="g-pr-t">
      <h3 id="g-pr-t">Do projeto, com acesso à gestão pelo botão “Espaço”</h3>
      <p class="muted">
        Usam o mesmo e-mail e a mesma senha do projeto e trocam de espaço pelo botão “Espaço”, no alto. Para dar ou tirar esse acesso, peça
        a quem cuida do banco do sistema.
      </p>
      <ul class="g-prl">
        ${o.map(e=>d`<li>
              <b>${e.nome}</b><span class="muted">${e.email}</span
              ><span class="chip ${e.campus==="Dire\xE7\xE3o-Geral"?"ok":""}"
                >${e.campus==="Dire\xE7\xE3o-Geral"?"Dire\xE7\xE3o-Geral: aprova":"Gest\xE3o: lan\xE7a, a Dire\xE7\xE3o aprova"}</span
              >
            </li>`)}
      </ul>
    </section>`;return d`${xa("pessoas",e=>C.CAMPUS.includes(e.perfil))}${a}${C.direcao(g.eu)?oo():""}`},ua=window.SQC=window.SQC||{},{html:A,cru:Q}=ua.html,Ga=ua.dados,ga=ua.regras,Z=ua.estado,L=o=>Math.round(+o||0).toLocaleString("pt-BR"),$a=(o,a,e)=>`${L(o)} ${Math.round(o)===1?a:e}`,ya=o=>o.un==="R$"?`R$\xA0${L(o.v)}`:L(o.v);function va(o,a,e){const s=ga.MARCOS.find(m=>m[0]===a),n=o.num[a]||0,t=s[3].find(m=>n<m);return k(t?100*n/t:100,L(n),t?` / ${L(t)}`:"",e,t?`pr\xF3ximo marco: ${L(t)}`:"todos os marcos alcan\xE7ados","gacoes")}function Ea(o,a){const e=o.filter(Boolean);return e.length?A`<ul class="hj-l gs-cn">
        ${e.map(s=>A`<li>
              <span><b>${s[0]}</b>${s[2]&&A`<small>${s[2]}</small>`}</span><span class="gs-cn-v">${s[1]}</span>
            </li>`)}
      </ul>`:A`<p class="small">${a}</p>`}function So(){const o=Z.gNumCampus;o===void 0&&ia();const a=ga.conquistasGestao(Z.db,o||{},y(O())),e=Object.fromEntries(a.destaques.map(r=>[r.k,r])),s=(r,q)=>e[r]&&[q||e[r].rot,ya(e[r]),e[r].sub],n=a.marcos.filter(r=>r.feito).reduce((r,q)=>r+(q.de||1),0),t=A`<div class="head dx-cab gs-cab">
    <div>
      <h2>Conquistas</h2>
      <p>O que a gestão do campus já entregou desde ${h(Ga.GESTAO.CICLO.ini)}</p>
    </div>
    <div class="acts">
      ${a.texto&&A`<button type="button" class="b" data-gcopiar>Copiar o resumo para divulgar</button>`}
      <button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button>
    </div>
  </div>`;if(!a.destaques.length&&!a.linha.length)return A`${t}
        <section class="panel box">
          <h2 class="sx c-ouro">${Q(S.bandeira)}Ainda não há conquistas</h2>
          <p>
            Quando uma ação for marcada como feita em Ações e aprovada pela Direção-Geral, ela aparece aqui — e também as entregas, os
            eventos, as capacitações e os números da fazenda.
          </p>
        </section>`;const m=(Z.agAb||{}).gq||{},u=r=>A`<li>
      <span
        ><b>${r.titulo}</b
        ><small
          >${ga.eixosDe(r).join(", ")} · pronto em
          ${h(r.fim)}${r.setor?A` · ${r.setor}`:""}${+r.pessoas>0?A` · ${$a(r.pessoas,"pessoa","pessoas")}`:""}${+r.economia>0?A` · economia de R$\u00a0${L(r.economia)} por ano`:""}</small
        ></span
      ><span class="gq-a"
        >${r.evidencia&&Q(_a(r.evidencia,A`${Q('Evid\xEAncia<span class="so"> de ')}${r.titulo}${Q(" (abre em outra aba)</span>")}`,"b"))}${(Z.db.fotos_gestao||[]).some(q=>q.acao===r.id)&&A`<button type="button" class="b" data-gfotos="${r.id}">Fotos<span class="so"> de ${r.titulo}</span></button>`}<button
          type="button"
          class="b"
          data-edit="acoes_gestao:${r.id}"
        >
          Abrir<span class="so"> ${r.titulo}</span>
        </button></span
      >
    </li>`,c=(r,q)=>{const p=r.mes in m?m[r.mes]:!1,$=r.itens.reduce((f,l)=>f+(+l.pessoas>0?+l.pessoas:0),0);return A`<details class="ag-g" data-agm="gq" data-agk="${r.mes}" ${Q(p?"open":"")}>
      <summary>
        <span class="ag-n"
          ><b>${Y(r.mes+"-01")}</b><span class="ag-q">${$a(r.itens.length,"conquista","conquistas")}</span></span
        ><span class="ag-v">${$?$a($,"pessoa","pessoas"):""}</span>
      </summary>
      ${p&&A`<ul class="hj-l gq-l">
        ${r.itens.map(u)}
      </ul>`}
    </details>`};return A`${t}
      <section class="dx-topo panel gs-dx gs-dx-c" aria-label="Conquistas em números">
        <div class="dx-exec">
          <span class="dx-rot">Ações concluídas</span>
          <div class="dx-exec-num"><b>${L(a.num.acoes)}</b></div>
          <div><span class="chip ${n?"ok":""}">${$a(n,"marco alcan\xE7ado","marcos alcan\xE7ados")}</span></div>
          <p class="small gq-txt">${a.texto}</p>
        </div>
        <div class="dx-kpis">
          ${va(a,"entregas","entregas")} ${va(a,"parcerias","parcerias firmadas")}
          ${va(a,"eventos","eventos e feiras")} ${va(a,"capacitados","pessoas capacitadas")}
        </div>
      </section>
      <div class="two">
        <section class="panel box" aria-labelledby="gq-p-t">
          <h2 class="sx c-roxo" id="gq-p-t">${Q(S.gente)}Pessoas</h2>
          ${Ea([s("servidores"),s("capacitados"),e.terceirizados&&["A\xE7\xF5es com os terceirizados",L(e.terceirizados.v),e.terceirizados.sub],s("eventos","Eventos e feiras"),s("publico")],"Servidores novos, capacita\xE7\xF5es, a\xE7\xF5es com os terceirizados e eventos aparecem aqui quando forem feitos e aprovados.")}
        </section>
        <section class="panel box" aria-labelledby="gq-c-t">
          <h2 class="sx c-azul" id="gq-c-t">${Q(S.casa)}Campus, fazenda e comunidade</h2>
          ${Ea([s("entregas"),s("parcerias"),s("mudas"),s("refeitorio"),s("economia")],"Entregas, parcerias e os n\xFAmeros da fazenda aparecem aqui quando houver.")}
          <p class="small">
            Os números da fazenda, do viveiro e do projeto de manejo são os mesmos das abas deles, desde ${h(Ga.GESTAO.CICLO.ini)}.
          </p>
        </section>
      </div>
      <section class="panel box" aria-labelledby="gq-l-t">
        <h2 class="sx c-mar" id="gq-l-t">${Q(S.cal)}Linha do tempo</h2>
        ${a.linha.length?A`<div class="ag-l gq-lt">${a.linha.map(c)}</div>`:A`<p class="small">Nenhuma ação da gestão marcada como feita e aprovada ainda.</p>`}
      </section>
      <details class="panel dx-mais gq-mais">
        <summary>Todos os marcos</summary>
        <p class="small">De cada assunto, o maior marco alcançado e o próximo a alcançar.</p>
        ${Ea(a.marcos.map(r=>[r.titulo,r.feito?"alcan\xE7ado":`${r.meta-r.atual===1?"falta":"faltam"} ${L(r.meta-r.atual)}`,r.feito?r.de>1?`${r.de} marcos neste assunto`:"":`${L(r.atual)} de ${L(r.meta)}`]),"")}
      </details>`}async function jo(){const o=ga.conquistasGestao(Z.db,Z.gNumCampus||{},y(O())),a={"A\xE7\xF5es conclu\xEDdas":"a\xE7\xE3o conclu\xEDda",Entregas:"entrega","Parcerias firmadas":"parceria firmada","Eventos e feiras":"evento ou feira","Pessoas capacitadas":"pessoa capacitada","A\xE7\xF5es com os terceirizados":"a\xE7\xE3o com os terceirizados","Servidores novos":"servidor novo","Participa\xE7\xF5es em eventos e forma\xE7\xF5es":"participa\xE7\xE3o em eventos e forma\xE7\xF5es","Mudas doadas":"muda doada","Litros de leite no refeit\xF3rio":"litro de leite no refeit\xF3rio"},e=n=>n.un==="R$"?`\u2022 ${n.rot}: ${ya(n)}`:`\u2022 ${ya(n)} ${+n.v==1&&a[n.rot]?a[n.rot]:n.rot.toLowerCase()}${n.un?" "+n.un:""}`,s=[o.texto,"",...o.destaques.map(n=>e(n)+(n.sub?` (${n.sub})`:""))].join(`
`);try{await navigator.clipboard.writeText(s),F("Resumo copiado. Cole onde quiser divulgar.")}catch{F("N\xE3o foi poss\xEDvel copiar neste navegador. Selecione o texto do resumo e copie.")}}var ba=window.SQC=window.SQC||{},{html:j,cru:aa}=ba.html,Ao=ba.dados,za=ba.regras,H=ba.estado,ka={EN:"c-azul",PE:"c-roxo",EX:"c-verde",GE:"c-mar",AE:"c-terra",CI:"c-ouro",IN:"c-terra2",RH:"c-oliva"},yo={feito:["ok","Contemplada"],andamento:["f","Em andamento"],planejado:["","Planejada"],relacionado:["info","S\xF3 registro relacionado"],"":["sem-reg","Ainda sem registro"]},_=o=>Math.round(+o||0).toLocaleString("pt-BR"),fa=(o,a,e)=>`${_(o)} ${Math.round(o)===1?a:e}`,Ia=o=>String(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();function Eo(o){const a=[];return o.acoes.slice().sort((e,s)=>String(s.fim||s.inicio||"").localeCompare(String(e.fim||e.inicio||""))).forEach(e=>a.push(j`<li>
          <span
            ><b>${e.titulo}</b
            ><small
              >Ação da gestão · ${e.situacao}${e.fim?j` · ${e.situacao==="Feito"?"pronta em":"prazo"} ${h(e.fim)}`:""}</small
            ></span
          ><button type="button" class="b" data-edit="acoes_gestao:${e.id}">Abrir<span class="so"> ${e.titulo}</span></button>
        </li>`)),o.outros.forEach(e=>a.push(j`<li>
        <span
          ><b>${e.un?e.un.join(" \xB7 "):e.n?fa(e.n,"registro","registros"):_(e.q)}</b
          ><small>${e.rot}${!e.un&&e.n&&e.q?j` · ${_(e.q)} no total`:""}</small></span
        >
      </li>`)),o.numeros&&a.push(j`<li>
        <span><b>${fa(o.numeros,"lan\xE7amento","lan\xE7amentos")}</b><small>Números do mês</small></span>
      </li>`),a}function wo(){const o=H.gNumCampus;o===void 0&&ia();const a=za.planoAndamento(H.db,o||null,y(O())),e=a.total?Math.round(100*a.feito/a.total):0,s=(H.db.acoes_gestao||[]).filter(l=>l.aprovacao==="Aprovado"),n=s.filter(l=>za.planoDe("acoes_gestao",l).length).length,t=(H.agF||{}).gpl||"",m=Ia((H.agQ||{}).gpl||"").trim(),u=(H.agAb||{}).gpl||{},c=l=>(!t||(t==="sem"?!l.estado:t==="feito"?l.estado==="feito":t==="rel"?l.estado==="relacionado":l.estado==="andamento"||l.estado==="planejado"))&&(!m||Ia(l.cod+" "+l.texto+" "+l.acoes.map(b=>b.titulo).join(" ")).includes(m)),r=j`<div class="head dx-cab gs-cab">
    <div>
      <h2>Plano de ação</h2>
      <p>
        As ${_(a.total)} ações do plano de ação da gestão 2024–2028, por dimensão, com o que já foi feito para cada uma desde
        ${h(Ao.GESTAO.CICLO.ini)}
      </p>
    </div>
    <div class="acts"><button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button></div>
  </div>`,q=l=>j`<li class="pl-d ${ka[l.pre]||""}">
      <span class="pl-dn">${aa(S[l.ic]||"")}<b>${l.nome}</b></span>
      <span
        class="pl-db"
        role="img"
        aria-label="${j`${l.feito} de ${l.total} contempladas, ${l.andamento+l.planejado} em andamento ou planejadas`}"
        ><i class="pl-b1" style="width:${(100*l.feito/l.total).toFixed(1)}%"></i
        ><i class="pl-b2" style="width:${(100*(l.andamento+l.planejado)/l.total).toFixed(1)}%"></i
      ></span>
      <span class="pl-dq"
        >${l.feito} de ${l.total}${l.andamento+l.planejado>0&&j`<small> · ${l.andamento+l.planejado} em andamento</small>`}</span
      >
    </li>`,p=l=>{const b=yo[l.estado],N=Eo(l);return j`<li class="pl-i">
      <div class="pl-it">
        <span class="pl-c">${l.cod}</span>
        <p>${l.texto}</p>
        <span class="chip ${b[0]}">${b[1]}</span>
      </div>
      ${N.length>0&&j`<ul class="hj-l gs-cn pl-o">
        ${N}
      </ul>`}
    </li>`},$=(l,b)=>{const N=l.itens.filter(c);if(!N.length)return"";const oa=m||t?!0:l.pre in u?u[l.pre]:!1;return j`<details class="ag-g pl-g ${ka[l.pre]||""}" data-agm="gpl" data-agk="${l.pre}" ${aa(oa?"open":"")}>
      <summary>
        <span class="ag-n">${aa(S[l.ic]||"")}<b>${l.nome}</b><span class="ag-q">${fa(l.total,"a\xE7\xE3o","a\xE7\xF5es")}</span></span
        ><span class="ag-v"
          ><span class="chip ${l.feito?"ok":""}">${l.feito} ${l.feito===1?"contemplada":"contempladas"}</span></span
        >
      </summary>
      ${oa&&j`<ul class="pl-l">
        ${N.map(p)}
      </ul>`}
    </details>`},f=a.dims.map($).filter(Boolean);return j`${r}
      <section class="dx-topo panel gs-dx gs-dx-p pl-topo" aria-label="Plano de ação em números">
        <div class="dx-exec">
          <span class="dx-rot">Ações do plano contempladas</span>
          <div class="dx-exec-num"><b>${e}%</b></div>
          <div><span class="chip ${a.feito?"ok":""}">${a.feito} de ${a.total}</span></div>
          <p class="small gq-txt">
            Contemplada: tem ação da gestão concluída e aprovada. O que foi registrado pelo projeto de manejo, pela fazenda ou nos números do mês aparece como registro relacionado, à parte: mostra o assunto, mas não comprova o cumprimento.
            ${a.andamento+a.planejado>0&&j`${fa(a.andamento+a.planejado,"outra est\xE1","outras est\xE3o")} em andamento ou
            planejada${a.andamento+a.planejado===1?"":"s"}.`}
          </p>
        </div>
        <div class="dx-kpis">
          ${k(e,_(a.feito),` / ${_(a.total)}`,"itens do plano contemplados",`por a\xE7\xE3o da gest\xE3o feita e aprovada \xB7 ${_(a.relacionado)} s\xF3 com registro relacionado \xB7 ${_(a.total-a.feito-a.andamento-a.planejado-a.relacionado)} sem nada`)}
          ${k(a.total?100*(a.andamento+a.planejado)/a.total:0,_(a.andamento+a.planejado),"","em andamento ou planejadas","nas a\xE7\xF5es da gest\xE3o aprovadas","gacoes")}
          ${k(a.dims.length?100*a.dims.filter(l=>l.feito).length/a.dims.length:0,_(a.dims.filter(l=>l.feito).length),` / ${a.dims.length}`,"dimens\xF5es com a\xE7\xE3o contemplada",a.dims.some(l=>!l.feito)?"faltam: "+a.dims.filter(l=>!l.feito).map(l=>l.nome).join(", "):"todas as dimens\xF5es t\xEAm a\xE7\xE3o")}
          ${k(s.length?100*n/s.length:0,_(n),` / ${_(s.length)}`,"a\xE7\xF5es da gest\xE3o ligadas ao plano",s.length?"das aprovadas em A\xE7\xF5es":"nenhuma a\xE7\xE3o aprovada ainda","gacoes")}
        </div>
      </section>
      <section class="panel box" aria-labelledby="pl-d-t">
        <h2 class="sx c-mar" id="pl-d-t">${aa(S.alvo)}Por dimensão</h2>
        <ul class="pl-ds">
          ${a.dims.map(q)}
        </ul>
        <p class="small pl-leg">
          Na cor de cada dimensão: <span class="pl-lg1" aria-hidden="true"></span> parte cheia, contemplada;
          <span class="pl-lg2" aria-hidden="true"></span> parte clara, em andamento ou planejada
        </p>
      </section>
      <section class="panel box" aria-labelledby="pl-l-t">
        <h2 class="sx c-azul" id="pl-l-t">${aa(S.lupa)}Ações do plano</h2>
        <div class="ag-f pl-f">
          <div class="fld">
            <label for="pl-sit">Situação</label>
            <select id="pl-sit" data-agf="gpl">
              ${[["","Todas"],["feito","Contempladas"],["and","Em andamento ou planejadas"],["rel","S\xF3 com registro relacionado"],["sem","Ainda sem registro"]].map(([l,b])=>j`<option value="${l}" ${aa(l===t?"selected":"")}>${b}</option>`)}
            </select>
          </div>
          <div class="fld">
            <label for="pl-q">Procurar</label>
            <input id="pl-q" type="search" data-agq="gpl" value="${(H.agQ||{}).gpl||""}" placeholder="código, texto ou ação" />
          </div>
        </div>
        ${f.length?j`<div class="ag-l pl-gs">${f}</div>`:j`<p class="small">Nenhuma ação do plano com este filtro.</p>`}
        ${!a.registroDb&&j`<p class="small">
          Do projeto de manejo e da fazenda entra o que o tipo da atividade e o destino da produção dizem; o detalhe, registro a registro,
          aparece para quem também é do projeto.
        </p>`}
      </section>`}var ha=window.SQC=window.SQC||{},{html:U,cru:wa}=ha.html,la=ha.regras,E=ha.estado,V={},da={},qa=o=>(E.db.fotos_gestao||[]).filter(a=>a.acao===o).sort((a,e)=>(a.criado_em||"")<(e.criado_em||"")?-1:1);function Ta(o){return!o||!la.doCampus(E.eu)?!1:la.direcao(E.eu)||o.criado_por===E.eu.id&&o.aprovacao!=="Aprovado"}var Mo=o=>qa(o).length;function Ma(o,a){const e=Ra("acoes_gestao",o);if(!e)return;E.ed=null;const s=qa(o),n=Ta(e);P("#frm").className="fm",P("#frm").innerHTML=U`<div class="fm-cab"><div><span class="fm-eye">Fotos da ação</span><h2>${e.titulo}</h2></div><button type="button" class="fm-x" data-fechar aria-label="Fechar">×</button></div>
   <div class="fm-corpo"><p class="fm-sub">${la.eixosDe(e).join(", ")} · ${e.situacao}</p>
    <div class="fm-oque"><span>Evidência</span><p>Fotos de antes, durante e depois servem de evidência no relatório da gestão. Só a gestão do campus vê. A foto sobe reduzida e sem a localização gravada pelo celular. Até 10 por ação.${n?"":" Depois que a Dire\xE7\xE3o-Geral aprova a a\xE7\xE3o, s\xF3 ela muda as fotos."}</p></div>
    ${s.length?U`<ul class="ft-g">${s.map(t=>U`<li><div class="ft-i" data-gfimg="${t.id}" role="img" aria-label="${t.legenda||"Foto da a\xE7\xE3o"}"><span class="small">carregando…</span></div>
      <div class="ft-d">${t.legenda?U`<small>${t.legenda}</small>`:wa("<small>sem legenda</small>")}
      ${n?U`<button type="button" class="ab d" title="Excluir foto" data-gfotodel="${t.id}">${wa(Za)}<span class="so">Excluir foto</span></button>`:""}</div></li>`)}</ul>`:wa('<p class="small">Nenhuma foto ainda.</p>')}
    ${n&&s.length<10?U`<h3 class="fm-sec">Anexar foto</h3><div class="fields"><div class="fld w"><label for="gf_leg">Legenda (opcional)</label><input id="gf_leg" maxlength="300" placeholder="Ex.: antes da reforma; rampa pronta"></div></div>
      <div class="acts"><label class="b p imp-b">Tirar foto<input type="file" id="gf_cam" data-gfacao="${o}" accept="image/*" capture="environment" class="imp-f"></label><label class="b imp-b">Escolher foto<input type="file" id="gf_arq" data-gfacao="${o}" accept="image/jpeg,image/png,image/webp,image/heic" class="imp-f"></label></div>`:""}</div>
   <div class="fm-pe"><div class="err" id="ferr" role="alert"></div><div class="ok-msg" id="fok" role="status">${a||""}</div><div class="frow"><button type="button" class="b" data-fechar>Fechar</button></div></div>`,P("#dlg").open?P("#frm .fm-x").focus():P("#dlg").showModal(),s.forEach(async t=>{const m=document.querySelector(`[data-gfimg="${CSS.escape(t.id)}"]`);if(m)try{V[t.id]||(V[t.id]=URL.createObjectURL(await E.api.arquivoFotoGestao(t))),m.innerHTML=U`<img src="${V[t.id]}" alt="${t.legenda||"Foto da a\xE7\xE3o"}" loading="lazy">`}catch(u){m.innerHTML=U`<span class="small">${u.semRede?"Sem internet: a foto aparece quando o sinal voltar.":u.message}</span>`}})}async function Oo(o,a){if(!Ra("acoes_gestao",o)||!a)return;const s=t=>{P("#ferr").textContent=t,P("#fok").textContent=""};if(!ao()&&navigator.onLine===!1)return s("A foto precisa de internet para subir. Guarde a foto no celular e anexe quando o sinal voltar.");let n;try{P("#fok").textContent="Preparando a foto\u2026",n=await ha.fotodia.reduzir(a)}catch(t){return s(t.message)}P("#fok").textContent="Enviando\u2026";try{const t=await E.api.enviarFotoGestao(o,n,((P("#gf_leg")||{}).value||"").trim());if(!E.eu||!E.db)return;(E.db.fotos_gestao||[]).some(m=>m.id===t.id)||(E.db.fotos_gestao=(E.db.fotos_gestao||[]).concat([t])),V[t.id]=URL.createObjectURL(n),da[t.id]=n,sa(),Ma(o,"Foto anexada.")}catch(t){s(t.semRede?"Sem internet agora: a foto n\xE3o subiu. Tente de novo quando o sinal voltar.":t.message)}}async function Do(o){const a=(E.db.fotos_gestao||[]).find(e=>e.id===o);if(a)try{await E.api.excluirFotoGestao(a),E.db.fotos_gestao=(E.db.fotos_gestao||[]).filter(e=>e.id!==o),delete V[o],sa(),Ma(a.acao,"Foto exclu\xEDda.")}catch(e){const s=P("#ferr");s?s.textContent=la.mensagemErro?la.mensagemErro(e):e.message:F(e.message)}}async function Ba(o){try{const a=da[o.id]||(da[o.id]=await E.api.arquivoFotoGestao(o));return await new Promise((e,s)=>{const n=new FileReader;n.onload=()=>e(n.result),n.onerror=s,n.readAsDataURL(a)})}catch{return""}}function Ro(){Object.keys(V).forEach(o=>{URL.revokeObjectURL(V[o]),delete V[o]}),Object.keys(da).forEach(o=>delete da[o])}var Ca=window.SQC=window.SQC||{},{html:x}=Ca.html,ca=Ca.dados,G=Ca.regras,I=Ca.estado,z=o=>Math.round(+o||0).toLocaleString("pt-BR"),Qa=(o,a,e)=>`${z(o)} ${Math.round(o)===1?a:e}`,Ua={acoes:"a\xE7\xE3o conclu\xEDda",entregas:"entrega",parcerias:"parceria firmada",eventos:"evento ou feira",capacitados:"pessoa capacitada",servidores:"servidor novo",mudas:"muda doada",terceirizados:"a\xE7\xE3o com os terceirizados",publico:"participa\xE7\xE3o em evento ou forma\xE7\xE3o",refeitorio:"litro de leite no refeit\xF3rio"},Va=o=>Number(o.v)===1&&Ua[o.k]?Ua[o.k]:String(o.rot).toLowerCase();function Wa(o){const a=ca.GESTAO.CICLO.ini,e=[["ciclo","Desde o in\xEDcio do ciclo",a,o]];for(let n=+a.slice(0,4)+1;n<=+o.slice(0,4);n++)e.push([String(n),String(n),`${n}-01-01`<a?a:`${n}-01-01`,`${n}-12-31`>o?o:`${n}-12-31`]);const s=new Date(o+"T12:00");return s.setFullYear(s.getFullYear()-1),s.setDate(s.getDate()+1),e.push(["12m","\xDAltimos 12 meses",y(s)<a?a:y(s),o]),e}function Ha(o){const a=Wa(y(O())).find(e=>e[0]===o);a&&(I.grel={k:a[0],de:a[2],ate:a[3]})}function Lo(o,a){const e=I.db,s=t=>String(t||"")>=o&&String(t||"")<=a,n=t=>String(t||"").slice(0,7)>=o.slice(0,7)&&String(t||"").slice(0,7)<=a.slice(0,7);return Object.assign({},e,{acoes_gestao:(e.acoes_gestao||[]).filter(t=>t.situacao==="Feito"&&String(t.fim||"")<=a?s(t.fim):!t.inicio||String(t.inicio)<=a||t.situacao==="Planejado"&&a>=y(O())).map(t=>t.situacao==="Feito"&&String(t.fim||"")>a?Object.assign({},t,{situacao:"Em andamento"}):t),numeros_gestao:(e.numeros_gestao||[]).filter(t=>n(t.mes)),eventos:Array.isArray(e.eventos)?e.eventos.filter(t=>s(t.data)):e.eventos,producao:Array.isArray(e.producao)?e.producao.filter(t=>s(t.data)):e.producao})}function _o(){const o=y(O());I.grel||Ha("ciclo");const{de:a,ate:e,k:s}=I.grel,n=I.gNumCampus;n===void 0&&ia();const t=Lo(a,e),m=(t.acoes_gestao||[]).filter(i=>i.aprovacao==="Aprovado"),u=m.filter(i=>i.situacao==="Feito").sort((i,v)=>String(i.fim).localeCompare(String(v.fim))),c=m.filter(i=>i.situacao!=="Feito").sort((i,v)=>String(i.fim||"9").localeCompare(String(v.fim||"9"))),r=s==="ciclo",q=r?n||{}:{},p=G.conquistasGestao(t,q,e),$=G.planoAndamento(t,r&&n||null,e),f={};(t.numeros_gestao||[]).filter(i=>i.aprovacao==="Aprovado").forEach(i=>{const v=G.tipoIndicador(i.indicador);if(v!=="custo"&&v!=="receita"&&v!=="execucao"&&v!=="anulacao")return;const D=f[i.mes]=f[i.mes]||{mes:i.mes,custo:0,receita:0,execucao:0};v==="anulacao"?D.execucao-=+i.valor||0:D[v]+=+i.valor||0});const l=Object.values(f).sort((i,v)=>i.mes<v.mes?-1:1),b=i=>l.reduce((v,D)=>v+D[i],0),N=[];for(let i=+a.slice(0,4);i<=+e.slice(0,4);i++){const v=(I.db.numeros_gestao||[]).filter(w=>w.aprovacao==="Aprovado"&&String(w.mes||"").slice(0,4)===String(i)),D=v.filter(w=>G.tipoIndicador(w.indicador)==="orcamento").sort((w,T)=>w.mes<T.mes?1:-1)[0];if(!D)continue;const ea=v.filter(w=>G.tipoIndicador(w.indicador)==="execucao").reduce((w,T)=>w+(+T.valor||0),0)-v.filter(w=>G.tipoIndicador(w.indicador)==="anulacao").reduce((w,T)=>w+(+T.valor||0),0),pa=w=>v.filter(T=>G.tipoIndicador(T.indicador)===w).reduce((T,Ka)=>T+(+Ka.valor||0),0);N.push([i,(+D.valor||0)+pa("credito")-pa("corte"),ea])}const oa=u.map(i=>[i,qa(i.id)[0]]).filter(i=>i[1]).slice(-12),Oa=i=>G.planoDe("acoes_gestao",i).join(", ")||"\u2014",Xa=Wa(o),Ya=x`<div class="rel-topo noprint">
    <div class="rel-per" role="group" aria-label="Período do relatório">
      ${Xa.map(([i,v])=>x`<button type="button" class="b s${i===s?" on":""}" data-grp="${i}" aria-pressed="${String(i===s)}">${v}</button>`)}
    </div>
    <div class="rel-bts acts">
      <button type="button" class="b" data-print>Imprimir</button><button type="button" class="b" data-relpdf>Compartilhar PDF</button
      ><button type="button" class="b p" data-relword>Baixar para o Word</button>
    </div>
  </div>`,X=(i,v,D)=>v.length?x`<div class="scroll" role="region" aria-label="${i.join(", ")}" tabindex="0">
          <table>
            <thead>
              <tr>
                ${i.map(ea=>x`<th>${ea}</th>`)}
              </tr>
            </thead>
            <tbody>
              ${v.map(ea=>x`<tr>
                    ${ea.map(pa=>x`<td>${pa}</td>`)}
                  </tr>`)}
            </tbody>
          </table>
        </div>`:x`<p>${D}</p>`,Ja=x`<div class="rel gr-rel">
    <header class="panel rel-doc rd-cab">
      <div class="rdc-top">
        <span class="rdc-tag"
          ><img src="assets/icone.svg" alt="" width="40" height="40" /><span class="rel-sup">Relatório da gestão</span></span
        ><span class="rdc-per"><span class="so">Período: </span>${h(a)} a ${h(e)}</span>
      </div>
      <div class="rdc-tit">
        <h2>Gestão do IFRN Campus Apodi</h2>
        <p class="rdc-sub">Ciclo de gestão de ${h(ca.GESTAO.CICLO.ini)} a ${h(ca.GESTAO.CICLO.fim)}</p>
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
        ${p.texto?s==="ciclo"?p.texto:p.texto.replace(/^Desde [0-9/]+,/,`De ${h(a)} a ${h(e)},`):"Nenhuma a\xE7\xE3o da gest\xE3o foi conclu\xEDda e aprovada neste per\xEDodo."}
      </p>
      <p>
        ${Qa(u.length,"a\xE7\xE3o conclu\xEDda","a\xE7\xF5es conclu\xEDdas")} no período e ${Qa(c.length,"a\xE7\xE3o","a\xE7\xF5es")} em andamento ou
        ${c.length===1?"planejada":"planejadas"}. ${$.feito} das ${$.total} ações do plano de ação da gestão
        ${$.feito===1?"foi contemplada":"foram contempladas"} por ações da gestão concluídas e aprovadas${$.relacionado>0&&x`; ${$.relacionado===1?"outra tem":`outras ${$.relacionado} t\xEAm`} só registro relacionado (números do mês, projeto de
        manejo ou fazenda), que não é conferido contra o plano`}.
      </p>
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>2. Plano de ação da gestão</h3>
      <p>
        Ação do plano contemplada: tem ação da gestão concluída e aprovada no período, ligada a ela por quem lançou e conferida pela
        Direção-Geral. Registro relacionado: algo do projeto de manejo, da fazenda ou dos números do mês que as palavras ou o tipo ligam a
        ela; mostra atividade, mas não comprova o cumprimento.
      </p>
      ${X(["Dimens\xE3o","Contempladas","Em andamento ou planejadas","S\xF3 registro relacionado","Total"],$.dims.map(i=>[i.nome,z(i.feito),z(i.andamento+i.planejado),z(i.relacionado),z(i.total)]).concat([["Total",z($.feito),z($.andamento+$.planejado),z($.relacionado),z($.total)]]),"")}
      <h4>Ações do plano contempladas</h4>
      ${X(["C\xF3digo","A\xE7\xE3o do plano","O que contemplou"],$.dims.flatMap(i=>i.itens).filter(i=>i.estado==="feito").map(i=>[i.cod,i.texto,i.acoes.filter(v=>v.situacao==="Feito").map(v=>v.titulo).join("; ")]),"Nenhuma a\xE7\xE3o do plano contemplada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>3. O que ficou pronto</h3>
      ${X(["Eixo","A\xE7\xE3o","Pronta em","Custo","Plano"],u.map(i=>[G.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:""),h(i.fim),i.custo?R(i.custo):"\u2014",Oa(i)]),"Nenhuma a\xE7\xE3o conclu\xEDda e aprovada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>4. Em andamento e planejado</h3>
      ${X(["Eixo","A\xE7\xE3o","Situa\xE7\xE3o","Prazo","Plano"],c.map(i=>[G.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:""),i.situacao,i.fim?h(i.fim):"\u2014",Oa(i)]),"Nenhuma a\xE7\xE3o em andamento ou planejada aprovada.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>5. Custo, arrecadação e orçamento</h3>
      ${X(["M\xEAs","Custo de manuten\xE7\xE3o","Arrecada\xE7\xE3o pr\xF3pria","Despesa executada"],l.map(i=>[Y(i.mes),R(i.custo),R(i.receita),R(i.execucao)]).concat(l.length?[["Total",R(b("custo")),R(b("receita")),R(b("execucao"))]]:[]),"Nenhum n\xFAmero do m\xEAs aprovado no per\xEDodo.")}
      ${N.length>0&&x`<h4>Execução do orçamento</h4>
        ${X(["Ano","Or\xE7amento (LOA)","Executado","%"],N.map(([i,v,D])=>[String(i),R(v),R(D),v?Math.round(100*D/v)+"%":"\u2014"]),"")}`}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>6. O campus em números</h3>
      ${n&&!r?x`<ul>
              ${p.destaques.map(i=>x`<li>${i.un==="R$"?R(i.v):z(i.v)} ${Va(i)}${i.sub?x` (${i.sub})`:""}</li>`)}
            </ul>
            <p>
              Os números da fazenda, do viveiro e do projeto de manejo saem só no relatório desde o início do ciclo: o servidor entrega o
              total desde ${h(ca.GESTAO.CICLO.ini)}, não por período.
            </p>`:n?x`<ul>
                ${p.destaques.map(i=>x`<li>${i.un==="R$"?R(i.v):z(i.v)} ${Va(i)}${i.sub?x` (${i.sub})`:""}</li>`)}
              </ul>
              <p>Os números da fazenda, do viveiro e do projeto de manejo valem desde ${h(ca.GESTAO.CICLO.ini)}, como nas abas deles.</p>`:x`<p>Os números da fazenda e do projeto de manejo aparecem depois que o banco os entregar (script 24 ou mais novo).</p>`}
    </section>
    ${oa.length>0&&x`<section class="panel rel-doc rs gr-s">
      <h3>7. Fotos das ações concluídas</h3>
      <ul class="gr-fotos">
        ${oa.map(([i,v])=>x`<li>
              <figure data-relfoto="${v.id}" data-grfoto="${v.id}">
                <span class="small">carregando a foto…</span>
                <figcaption>${i.titulo} · pronta em ${h(i.fim)}${v.legenda?x` · ${v.legenda}`:""}</figcaption>
              </figure>
            </li>`)}
      </ul>
    </section>`}
    <div class="panel rel-doc rd-ass" role="group" aria-label="Assinatura">
      <p class="rd-ass-d">Apodi/RN, ${h(o)}.</p>
      <div class="rd-ass-g">
        <div class="rd-ass-b">
          <span class="rd-ass-l" aria-hidden="true"></span><b>${G.direcao(I.eu)&&I.eu.nome?I.eu.nome:""}</b
          ><span>Direção-Geral do IFRN Campus Apodi</span>
        </div>
      </div>
    </div>
  </div>`;return setTimeout(No,0),x`<div class="head dx-cab gs-cab noprint">
        <div>
          <h2>Relatório da gestão</h2>
          <p>Para o Conselho Escolar, a prestação de contas e a reitoria: monte por período, confira e baixe em PDF ou Word.</p>
        </div>
      </div>
      ${Ya} ${Ja}`}async function No(){for(const o of document.querySelectorAll("#view .gr-rel [data-grfoto]")){if(o.querySelector("img")||o.dataset.erro)continue;const a=(I.db.fotos_gestao||[]).find(t=>t.id===o.dataset.grfoto),e=a?await Ba(a):"",s=o.querySelector("span.small");if(!e){o.dataset.erro="1",s&&(s.textContent="A foto n\xE3o carregou.");continue}const n=document.createElement("img");n.src=e,n.alt=(o.querySelector("figcaption")||{}).textContent||"Foto da a\xE7\xE3o",s&&s.replaceWith(n)}}export{Da as IC_EIXO,Ma as abrirFotosGestao,k as anel,Oo as anexarFotoGestao,bo as aprovarVarios,ia as carregarNumerosCampus,jo as copiarConquistas,qo as decidir,Ha as escolherPeriodo,Ro as esquecerFotosGestao,Do as excluirFotoGestao,Ba as fotoParaRelatorio,qa as fotosDe,Pa as marcados,ho as marcarTodos,Mo as nFotos,Ta as podeFoto,J as rsCurto,xo as telaGAcessos,go as telaGAcoes,vo as telaGAprovar,So as telaGConquistas,$o as telaGNumeros,po as telaGPainel,wo as telaGPlano,_o as telaGRelatorio,ra as todos};
