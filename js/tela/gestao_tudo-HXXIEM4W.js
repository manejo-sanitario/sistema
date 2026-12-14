import{$ as G,IC_EIXO as Da,IC_LIXO as Za,IC_SX as x,brl as R,by as Ra,demo as ao,dt as h,gravarRegistro as La,hoje as M,iso as y,link as _a,mesExtenso as Y,render as sa,secoesDaDirecao as oo,tabela as xa,toast as P}from"./chunk-TRM3KMEL.js";var ua=window.SQC=window.SQC||{},{html:l,cru:w}=ua.html,ta=ua.dados,q=ua.regras,g=ua.estado,B=o=>R(o).replace("R$ ","R$\xA0"),W=(o,a,e)=>`${o.toLocaleString("pt-BR")} ${o===1?a:e}`,Na={acao:["A\xE7\xE3o","bandeira"],divulgacao:["Divulga\xE7\xE3o","olho"],parceria:["Parceria","gente"]},eo={gconquistas:"Ver as conquistas",gacoes:"Ir para A\xE7\xF5es",gnumeros:"Ir para N\xFAmeros do m\xEAs"},J=o=>q.rsCurto(o),k=(o,a,e,s,n,t)=>{const m=2*Math.PI*18,u=Math.max(0,Math.min(100,Math.round(o||0))),d=l`<span class="dx-kpi-topo"
      ><span class="dx-anel" aria-hidden="true"
        ><svg viewBox="0 0 44 44" width="52" height="52" focusable="false">
          <circle cx="22" cy="22" r="18" class="tr" />
          ${u>0&&l`<circle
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
    ><span class="dx-kpi-s">${n}</span>`;return t?l`<button type="button" class="dx-kpi" data-tab="${t}">${d}</button>`:l`<div class="dx-kpi">${d}</div>`};function so(o){const a=o.ciclo,e=[];for(let n=+a.ini.slice(0,4);n<=+a.fim.slice(0,4);n++)e.push(n);const s=+y(M()).slice(0,4);return l`<div class="head dx-cab gs-cab">
    <div>
      <h2>Gestão do campus</h2>
      <p>
        Ciclo de ${h(a.ini)} a ${h(a.fim)} · ${a.pct}% do tempo ·
        ${a.faltam>1?l`faltam ${a.faltam.toLocaleString("pt-BR")} dias`:a.faltam===1?"falta 1 dia":"encerrado"}
      </p>
    </div>
    <div
      class="linha-tempo-mini"
      role="img"
      aria-label="${l`Ano ${Math.max(1,Math.min(e.length,s-e[0]+1))} de ${e.length} do ciclo`}"
      style="--n:${e.length}"
    >
      ${e.map(n=>l`<span class="${n<s?"passou":n===s?"agora":""}" title="${n}"></span>`)}
    </div>
  </div>`}function to(o,a){const e=q.direcao(g.eu),s=y(M()),n=[];e&&o.esperando>0&&n.push(["pend","Aprovar",`${W(o.esperando,"lan\xE7amento espera","lan\xE7amentos esperam")} a sua aprova\xE7\xE3o`,"S\xF3 entra no painel o que a Dire\xE7\xE3o-Geral aprova.","","gaprovar"]);const t=e?0:(g.db.acoes_gestao||[]).concat(g.db.numeros_gestao||[]).filter(d=>d.aprovacao==="Enviado"&&d.criado_por===g.eu.id).length;t&&n.push(["pend","Aprova\xE7\xE3o",`${W(t,"lan\xE7amento seu","lan\xE7amentos seus")} esperando aprova\xE7\xE3o da Dire\xE7\xE3o-Geral`,"Entra no painel assim que for aprovado.","","gacoes"]),(g.db.acoes_gestao||[]).filter(d=>d.aprovacao==="Devolvido"&&(e||d.criado_por===g.eu.id)).forEach(d=>n.push(["pend","Devolvido",d.titulo,d.motivo||"Corrija e envie de novo.","","gacoes"])),(g.db.acoes_gestao||[]).filter(d=>d.aprovacao==="Aprovado"&&d.situacao!=="Feito"&&d.fim&&d.fim<s).sort((d,r)=>d.fim<r.fim?-1:1).forEach(d=>n.push(["bad","Prazo vencido",d.titulo,`${q.eixosDe(d).join(", ")}${d.setor?" \xB7 "+d.setor:""}`,d.fim,"gacoes"]));const m=(()=>{const d=new Date(s+"T12:00");return d.setDate(1),d.setMonth(d.getMonth()-1),y(d).slice(0,8)+"01"})();m>=ta.GESTAO.CICLO.ini.slice(0,8)+"01"&&!(g.db.numeros_gestao||[]).some(d=>d.mes===m&&q.tipoIndicador(d.indicador)==="custo")&&n.push(["pend","N\xFAmeros do m\xEAs",`Nenhum custo lan\xE7ado em ${Y(m)}`,"Energia, \xE1gua e contratos do m\xEAs passado: a fatura chega no come\xE7o do m\xEAs.","","gnumeros"]),a&&a.semConsumo&&n.push(["pend","Carbono",`Nenhum consumo lan\xE7ado nos 12 meses at\xE9 ${Y(m)}`,"O balan\xE7o de carbono usa s\xF3 os meses j\xE1 fechados (o m\xEAs corrente entra quando fechar). Sem os kWh e os litros de combust\xEDvel, conta s\xF3 o rebanho.","","gnumeros"]);const u=d=>{const r=Math.round((new Date(d+"T12:00")-new Date(s+"T12:00"))/864e5);return r<0?`venceu h\xE1 ${W(-r,"dia","dias")}`:r===0?"hoje":`em ${W(r,"dia","dias")}`};return l`<section class="at panel ${n.some(d=>d[0]==="bad")?"crit":n.length?"pend":""}" aria-label="O que pede atenção">
    <div class="at-cab">
      <h2 class="sx c-terra">${w(x.atencao)}O que pede atenção</h2>
      <span class="chip">${n.length?W(n.length,"aviso","avisos"):"nada pendente"}</span>
    </div>
    ${n.length?l`<div class="at-col" aria-hidden="true"><span>Problema</span><span>Prazo</span><span></span></div>
          <ul class="at-lista">
            ${n.slice(0,10).map(d=>l`<li class="at-item ${d[0]}">
                  <div class="at-txt">
                    <span class="at-tag">${d[0]==="bad"?"Urgente":"Aten\xE7\xE3o"} · ${d[1]}</span><b>${d[2]}</b
                    ><span class="small">${d[3]}</span>
                  </div>
                  <div class="at-prazo">
                    ${d[4]?l`${h(d[4])}<small>${u(d[4])}</small>`:l`<span class="at-sem">sem prazo</span>`}
                  </div>
                  <div class="at-acao"><button class="b res" data-tab="${d[5]}">Resolver</button></div>
                </li>`)}
          </ul>`:l`<p class="small">Nada esperando aprovação, nenhum prazo vencido, números do mês passado lançados.</p>`}
  </section>`}function no(o){if(o===void 0)return l`<section class="panel box gs-sug">
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;const a=q.sugestoesGestao(g.db,o||{},y(M())),e=s=>l`<li class="gs-sg ${s.tipo}">
      <span class="gs-sg-i" aria-hidden="true">${w(x[Na[s.tipo][1]])}</span>
      <div>
        <span class="gs-sg-t">${Na[s.tipo][0]}</span><b>${s.titulo}</b>
        <p>${s.porque}</p>
        ${s.aba&&l`<button type="button" class="b gs-sg-b" data-tab="${s.aba}">${eo[s.aba]}</button>`}
      </div>
    </li>`;return l`<section class="panel box gs-sug" aria-labelledby="gs-sug-t">
    <div class="at-cab">
      <h2 class="sx c-roxo" id="gs-sug-t">${w(x.lupa)}Sugestões para a gestão</h2>
      <span class="chip">${a.length?W(a.length,"sugest\xE3o","sugest\xF5es"):"sem dados ainda"}</span>
    </div>
    <p class="small">Ações, divulgação e parcerias tiradas do que já foi lançado no sistema: cada uma diz o número de onde veio.</p>
    ${a.length?l`<ul class="gs-sgs">
            ${a.slice(0,6).map(e)}
          </ul>
          ${a.length>6&&l`<details class="dx-como gs-sg-mais">
            <summary>Ver as outras ${a.length-6}</summary>
            <ul class="gs-sgs">
              ${a.slice(6).map(e)}
            </ul>
          </details>`}`:l`<p>As sugestões aparecem quando houver ações, números do mês, produção ou atividades lançados.</p>`}
  </section>`}function io(o){if(o===void 0)return"";const a=q.conquistasGestao(g.db,o||{},y(M())),e=a.marcos.filter(n=>n.feito).reduce((n,t)=>n+(t.de||1),0),s=a.linha[0]&&a.linha[0].itens[0];return l`<section class="panel box gs-cq" aria-labelledby="gs-cq-t">
    <div class="at-cab">
      <h2 class="sx c-ouro" id="gs-cq-t">${w(x.bandeira)}Conquistas do ciclo</h2>
      <span class="chip ${e?"ok":""}">${W(e,"marco alcan\xE7ado","marcos alcan\xE7ados")}</span>
    </div>
    <p>${a.texto||"Quando uma a\xE7\xE3o for marcada como feita e aprovada, ela vira conquista."}</p>
    ${s&&l`<p class="small">A mais recente: ${s.titulo} (${h(s.fim)}).</p>`}
    <div class="acts gs-cq-a"><button type="button" class="b p" data-tab="gconquistas">Ver as conquistas</button></div>
  </section>`}function ro(o){const a=q.planoAndamento(g.db,o||null,y(M())),e=a.total?Math.round(100*a.feito/a.total):0,s=a.dims.slice().sort((n,t)=>n.feito/n.total-t.feito/t.total)[0];return l`<section class="panel box gs-pl" aria-labelledby="gs-pl-t">
    <h3 class="sx c-mar" id="gs-pl-t">${w(x.alvo)}Plano de ação da gestão</h3>
    <p class="gs-pl-n"><b>${a.feito}</b> de ${a.total} ações do plano contempladas (${e}%)</p>
    <span class="medidor" role="img" aria-label="${l`${e}% das ações do plano contempladas`}"><i style="width:${e}%"></i></span>
    <p class="small">
      ${a.andamento+a.planejado>0&&l`${a.andamento+a.planejado} em andamento ou planejadas. `}${s&&l`Dimensão com menos: ${s.nome} (${s.feito} de ${s.total}).`}
    </p>
    <div class="acts gs-cq-a"><button type="button" class="b" data-tab="gplano">Ver o plano</button></div>
  </section>`}function lo(o){const a=o.orcamento,e=s=>B(s);return l`<section class="panel box gs-orc" aria-labelledby="gs-orc-t">
    <h3 class="sx c-ouro" id="gs-orc-t">${w(x.moeda)}Orçamento de ${a.ano}</h3>
    ${a.previsto>0?l`<p class="gs-pl-n"><b>${a.pct}%</b> executado · ${a.tempo}% do ano até o mês passado</p>
          <div class="medidor gs-orc-m" role="img" aria-label="${l`Executado ${a.pct}% do orçamento; ${a.tempo}% do ano até o mês passado`}">
            <i style="width:${Math.min(100,a.pct)}%"></i><span class="gs-orc-t" style="left:${a.tempo}%"></span>
          </div>
          <p class="small">
            ${e(a.executado)} de
            ${e(a.previsto)}${a.meses?l` · despesa de ${a.meses} ${a.meses===1?"m\xEAs":"meses"} lançada`:""}.
            ${a.pct+10<a.tempo?"A execu\xE7\xE3o est\xE1 atr\xE1s do tempo do ano: vale conferir o que falta empenhar.":a.pct>a.tempo+10?"A execu\xE7\xE3o est\xE1 \xE0 frente do tempo do ano. Contratos continuados costumam ser empenhados por estimativa no come\xE7o do ano; confira se o resto chega ao fim do ano.":"A execu\xE7\xE3o acompanha o tempo do ano."}
          </p>`:l`<p class="small">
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
  </section>`}function co(o){if(o===void 0)return l`<div class="esq-l" aria-busy="true"><span></span><span></span><span></span></div>`;if(!o)return l`<p class="small">Os números da fazenda e do manejo aparecem aqui depois que o script 24 for rodado no banco.</p>`;const a=o.manejo||{},e=o.mudas||{},s=p=>(Math.round((+p||0)*10)/10).toLocaleString("pt-BR",{maximumFractionDigits:1}),n=[],t={L:"litros",kg:"kg",tonelada:"t",d\u00FAzia:"d\xFAzias",unidade:"unidades",cacho:"cachos"},m=p=>t[p]||p,u={};(o.producao||[]).forEach(p=>(u[p.tipo]=u[p.tipo]||[]).push(p)),Object.keys(u).forEach(p=>{const v=u[p].sort((b,N)=>(+N.qtd||0)-(+b.qtd||0)),f=v.filter(b=>+b.refeitorio).map(b=>`${s(b.refeitorio)} ${m(b.unidade)}`),c=v.filter(b=>+b.doacao).map(b=>`${s(b.doacao)} ${m(b.unidade)}`);n.push([p==="Colheita"?"Frutas e colheita":p,`${s(v[0].qtd)} ${m(v[0].unidade)}`,[v.length>1?"tamb\xE9m "+v.slice(1).map(b=>`${s(b.qtd)} ${m(b.unidade)}`).join(" e "):"",f.length?`no refeit\xF3rio: ${f.join(" e ")}`:"",c.length?`doados: ${c.join(" e ")}`:"",v.some(b=>+b.descarte)?`descartado ou perdido: ${v.filter(b=>+b.descarte).map(b=>`${s(b.descarte)} ${m(b.unidade)}`).join(" e ")}`:""].filter(Boolean).join(" \xB7 ")])}),(+e.semeadas||+e.doadas)&&n.push(["Mudas do viveiro",`${s(e.doadas)} doadas`,`${s(e.semeadas)} semeadas${+e.municipios?` \xB7 ${s(e.municipios)} ${+e.municipios==1?"munic\xEDpio":"munic\xEDpios"}`:""}`]);const d=p=>p.especie==="Abelha"||/apicultura/i.test(String(p.setor||"")),r=(o.plantel||[]).filter(p=>!d(p)).reduce((p,v)=>p+(+v.qtd||0),0),C=(o.plantel||[]).filter(d).reduce((p,v)=>p+(+v.qtd||0),0);return(r||C)&&n.push(["Rebanho hoje",`${s(r)} ${r===1?"animal":"animais"}${C?` e ${s(C)} ${C===1?"caixa":"caixas"} de abelha`:""}`,(o.plantel||[]).map(p=>`${p.setor}: ${s(p.qtd)}`).join(" \xB7 ")]),(+a.aplicacoes||+a.famacha||+a.opg||+a.cmt)&&n.push(["Sanidade do rebanho",`${s(a.aplicacoes)} ${+a.aplicacoes==1?"aplica\xE7\xE3o":"aplica\xE7\xF5es"}`,`${s(a.famacha)} ${+a.famacha==1?"avalia\xE7\xE3o":"avalia\xE7\xF5es"} FAMACHA \xB7 ${s(a.opg)} OPG \xB7 ${s(a.cmt)} CMT${+a.protocolos?` \xB7 ${s(a.protocolos)} ${+a.protocolos==1?"protocolo aprovado":"protocolos aprovados"}`:""}`]),+a.atividades&&n.push(["Forma\xE7\xE3o e extens\xE3o",`${s(a.atividades)} ${+a.atividades==1?"atividade":"atividades"}`,`${s(a.publico)} ${+a.publico==1?"participa\xE7\xE3o":"participa\xE7\xF5es"}${+a.estudantes?` \xB7 ${s(a.estudantes)} ${+a.estudantes==1?"estudante":"estudantes"}`:""}${+a.agricultores?` \xB7 ${s(a.agricultores)} ${+a.agricultores==1?"agricultor":"agricultores"}`:""}${+a.mulheres?` \xB7 ${s(a.mulheres)} ${+a.mulheres==1?"mulher":"mulheres"}`:""}`]),n.length?l`<ul class="hj-l gs-cn">
          ${n.map(p=>l`<li>
                <span><b>${p[0]}</b><small>${p[2]}</small></span
                ><span class="gs-cn-v">${p[1]}</span>
              </li>`)}
        </ul>
        <p class="small">
          Desde ${h(ta.GESTAO.CICLO.ini)}, como a Fazenda-escola e o projeto de manejo registraram: os mesmos números das abas Produção,
          Viveiro e do projeto, no mesmo período. Não é preciso lançar de novo.
        </p>`:l`<p class="small">Ainda não há produção nem manejo registrados no sistema.</p>`}function po(){const o=q.resumoGestao(g.db,y(M())),a=g.gNumCampus;a===void 0&&ra();const e=a?q.balancoCarbono(a,g.db.numeros_gestao||[],y(M())):null,s=o.feito+o.andamento+o.planejado,n=s?100*o.feito/s:0,t=o.eixos.filter(p=>p.feito+p.andamento+p.planejado>0).length,m=a&&a.mudas||{},u=s?["",`${o.feito} de ${s} lan\xE7adas`]:["","Nada aprovado ainda"],d=p=>{const v=p.feito+p.andamento+p.planejado,f=c=>v?Math.round(c/v*100):0;return l`<li class="gs-er">
      <span class="gs-er-n">${w(Da[p.ic]||"")}<b>${p.nome}</b></span>
      <span class="gs-bar" role="img" aria-label="${l`${p.feito} feitas, ${p.andamento} em andamento, ${p.planejado} planejadas`}"
        ><i class="gs-b1" style="width:${f(p.feito)}%"></i><i class="gs-b2" style="width:${f(p.andamento)}%"></i
        ><i class="gs-b3" style="width:${f(p.planejado)}%"></i
      ></span>
      <span class="gs-er-q"
        >${v?l`${p.feito} de ${v} ${v===1?"feita":"feitas"}`:"nenhuma ainda"}${p.atrasado>0?l` · <span class="chip bad">${p.atrasado} com prazo vencido</span>`:""}</span
      >
    </li>`},r=o.porMes.slice(-12),C=r.length?l`<div class="gs-tmw" role="region" aria-label="Custo e arrecadação por mês" tabindex="0">
          <table class="gs-tm" data-semcartao>
            <thead>
              <tr>
                <th>Mês</th>
                <th class="n">Custo</th>
                <th class="n">Arrecadação</th>
              </tr>
            </thead>
            <tbody>
              ${r.slice().reverse().map(p=>l`<tr>
                      <td>${Y(p.mes)}</td>
                      <td class="n">${B(p.custo)}</td>
                      <td class="n">${B(p.receita)}</td>
                    </tr>`)}
            </tbody>
          </table>
        </div>
        <p class="small">No ciclo: custo ${B(o.custoMeses)} · arrecadação ${B(o.receitaMeses)}</p>`:l`<p class="small">Nenhum número do mês aprovado ainda. Lance em “Números do mês”.</p>`;return l`${so(o)}
      ${g.api&&g.api.semGestao&&l`<div class="banner">
        <span><b>Falta o script 19 no banco.</b> Rode <code>19_gestao_do_campus.sql</code> no SQL Editor do Supabase.</span>
      </div>`}
      ${to(o,e)}
      <section class="dx-topo panel gs-dx gs-dx-p" aria-label="Indicadores da gestão">
        <div class="dx-exec">
          <span class="dx-rot">Ações lançadas já concluídas</span>
          <div class="dx-exec-num"><b>${Math.round(n)}%</b></div>
          <div><span class="chip ${u[0]}">${u[1]}</span></div>
          <div class="medidor" role="img" aria-label="${l`Concluídas ${Math.round(n)}%, tempo do ciclo ${o.ciclo.pct}%`}">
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
          <h3 class="sx c-azul" id="gs-cn-t">${w(x.casa)}O campus em números</h3>
          ${co(a)}
        </section>
        ${mo(a)}
      </div>
      <details class="dx-mais" id="gs-mais" ${g.gsMais?" open":""}>
        <summary>
          <span class="dx-mais-i" aria-hidden="true">${w(x.grafico)}</span
          ><span class="dx-mais-t"
            ><b>Eixos e custos em detalhe</b
            ><small>Quanto cada eixo da gestão já fez, ação por ação, e o custo e a arrecadação do campus mês a mês.</small></span
          ><span class="dx-mais-v" aria-hidden="true"
            ><span class="dx-mais-a">Ver os eixos e custos</span><span class="dx-mais-f">Esconder</span></span
          >
        </summary>
        <div class="two">
          <section class="panel box">
            <h3 class="sx c-mar">${w(x.alvo)}Por eixo</h3>
            <p class="gs-leg">
              <span><i class="gs-b1"></i> feitas</span><span><i class="gs-b2"></i> em andamento</span
              ><span><i class="gs-b3"></i> planejadas</span>
            </p>
            <ul class="gs-ers">
              ${o.eixos.map(d)}
            </ul>
          </section>
          <section class="panel box">
            <h3 class="sx c-terra2">${w(x.grafico)}Custo e arrecadação por mês</h3>
            ${C}
          </section>
        </div>
      </details> `}var K=o=>(o>=100?Math.round(o):Math.round(o*10)/10).toLocaleString("pt-BR"),na=(o,a,e)=>e(o)===e(a)?e(o):`${e(o)} a ${e(a)}`,ia=o=>Math.round(o).toLocaleString("pt-BR");function mo(o){const a=l`<h3 class="sx c-verde" id="gs-co2-t">${w(x.nuvem)}Balanço de carbono (estimativa)</h3>`;if(o===void 0)return l`<section class="panel box gs-co2">
      ${a}
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;if(!o)return l`<section class="panel box gs-co2" aria-labelledby="gs-co2-t">
      ${a}
      <p class="small">Aparece aqui depois que o script 22 for rodado no banco.</p>
    </section>`;const e=q.balancoCarbono(o,g.db.numeros_gestao||[],y(M())),s=ta.CARBONO,n=e.rebanho.filter(u=>u.t>0).map(u=>[`Rebanho: ${u.setor}`,`${ia(u.qtd)} ${u.qtd===1?"animal":"animais"} \xB7 metano da digest\xE3o`,u.t]).concat(e.consumos.filter(u=>u.meses>0).map(u=>[u.indicador.replace(/ \(.*\)$/,""),`${ia(u.quantidadeAno)} ${u.unidade} por ano${u.meses<12?` (m\xE9dia de ${u.meses} ${u.meses===1?"m\xEAs":"meses"})`:""}`,u.t])),t=`de ${Math.round(e.sob[0]*100)}% a ${Math.round(e.sob[e.sob.length-1]*100)}% vingando`,m=e.emite<=0?l`<p class="gs-co2-v">Ainda sem dados: o rebanho vem da Fazenda-escola e os consumos de “Números do mês”.</p>`:e.semConsumo?l`<p class="gs-co2-v">
            <span class="chip f">Conta incompleta</span> Sem a energia e os combustíveis dos meses já fechados em “Números do mês”, só o
            rebanho entra no que o campus emite: o balanço ainda não diz se ele é carbono neutro. O mês corrente entra quando fechar.
          </p>`:e.neutro&&!e.neutroCampus?l`<p class="gs-co2-v">
              <span class="chip ok">Neutro contando as mudas doadas (estimativa)</span> Só com as árvores plantadas no próprio campus a
              conta ainda não fecha; as mudas doadas para plantio contam se vingarem onde foram plantadas.
            </p>`:e.neutro?l`<p class="gs-co2-v">
                <span class="chip ok">Carbono neutro (estimativa)</span> Só as árvores plantadas no campus já capturam mais do que ele
                emite.
              </p>`:l`<p class="gs-co2-v">
                <span class="chip f">${e.talvez?"Perto de neutro":"Ainda n\xE3o \xE9 carbono neutro"}</span> Faltam
                <b>${na(e.faltaMin,e.faltaMax,K)} t de CO₂e por ano</b>: plantar no campus
                <b>${na(e.mudasMin,e.mudasMax,ia)} mudas de árvore</b> fecharia a conta.
              </p>`;return l`<section class="panel box gs-co2" aria-labelledby="gs-co2-t">
    ${a} ${m}
    <ul class="hj-l gs-cn">
      ${n.map(u=>l`<li>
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
          ><small>${ia(e.arvoresCampus)} ${e.arvoresCampus===1?"muda":"mudas"} · ${t}</small></span
        ><span class="gs-cn-v">${na(e.capCampus[0],e.capCampus[1],K)} t</span>
      </li>
      <li>
        <span
          ><b>Captura das mudas de árvore doadas para plantio</b
          ><small>${ia(e.arvoresDoadas)} ${e.arvoresDoadas===1?"muda doada":"mudas doadas"} · ${t}</small></span
        ><span class="gs-cn-v">${na(e.capDoadas[0],e.capDoadas[1],K)} t</span>
      </li>
      <li class="gs-co2-tot">
        <span><b>Captura por ano</b></span
        ><span class="gs-cn-v">${na(e.capMin,e.capMax,K)} t</span>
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
  </section>`}function ra(){g.gBuscando||(g.gBuscando=!0,g.api.numerosCampus().catch(()=>null).then(o=>{g.gBuscando=!1,o&&o.ciclo&&o.ciclo.ini&&o.ciclo.fim&&Object.assign(ta.GESTAO.CICLO,o.ciclo),g.mudar({gNumCampus:o?q.ajustarNumerosCampus(o):null})}))}function uo(){const o=ta.GESTAO.CICLO;return l`<div class="hs-sec" id="hs-ciclo">
    <div class="hs-rec panel">
      <div class="hs-rec-t">
        <h2>Ciclo da gestão</h2>
        <span class="small"
          >Ações e números do mês são aceitos de ${h(o.ini)} a ${h(o.fim)}. Num novo mandato, estenda o fim aqui; o que já foi lançado
          continua guardado.</span
        >
      </div>
      <div class="hs-rec-a cg-l">
        <label>Começa em <input type="date" id="cg_ini" value="${o.ini}" /></label>
        <label>Termina em <input type="date" id="cg_fim" value="${o.fim}" /></label>
        <button type="button" class="b p" data-gciclo="1">Salvar o ciclo</button>
      </div>
    </div>
  </div>`}var go=()=>g.eu&&g.eu.orgao?"setor:"+g.eu.orgao:"",vo=()=>xa("acoes_gestao",null,go()),$o=()=>xa("numeros_gestao");function bo(){const o=[].concat((g.db.acoes_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["acoes_gestao",n])).concat((g.db.numeros_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["numeros_gestao",n])),a=n=>(g.db.pessoas.find(t=>t.id===n)||{}).nome||"",e=g.gapMais||100,s=([n,t])=>{const m=n==="acoes_gestao",u=m?[t.setor,t.custo>0?`custo ${B(t.custo)}`:"",t.economia>0?`economia ${B(t.economia)} por ano`:"",+t.pessoas>0?`${t.pessoas} pessoas`:""]:[t.setor,t.fonte?`fonte: ${t.fonte}`:""],d=q.tipoIndicador(t.indicador)==="consumo"?`${(+t.valor||0).toLocaleString("pt-BR",{maximumFractionDigits:2})} ${q.unidadeIndicador(t.indicador)}`:B(t.valor),r=m?t.titulo:`${t.indicador}: ${d}`;return l`<li class="at-item gs-ap" data-id="${t.id}">
      <div class="at-txt">
        <span class="at-tag">${m?l`${q.eixosDe(t).join(", ")} · ${t.situacao}`:l`Número do mês · ${Y(t.mes)}`}</span>
        <b>${m?t.titulo:l`${t.indicador}: ${d}`}</b>
        <span class="small"
          >Lançado por ${a(t.criado_por)||"um setor"}${u.filter(Boolean).length?" \xB7 "+u.filter(Boolean).join(" \xB7 "):""}</span
        >
        ${t.descricao&&l`<span class="small">${t.descricao}</span>`}
        ${t.motivo&&l`<span class="small">Corrigido depois de devolvido. Motivo da devolução: ${t.motivo}</span>`}
        ${t.evidencia&&w(_a(t.evidencia,"Ver a evid\xEAncia","small"))}
      </div>
      <div class="at-prazo">
        ${m&&t.fim?l`${h(t.fim)}<small>${t.situacao==="Feito"?"pronto em":"prazo"}</small>`:m?l`<span class="at-sem">sem prazo</span>`:""}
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
            ${(g.gsel||new Set).has(n+":"+t.id)?w("checked"):""}
          />Selecionar</label
        ><button type="button" class="b" data-gdevolver="${n+":"+t.id}" aria-label="${"Devolver: "+r}">Devolver</button
        ><button type="button" class="b p" data-gaprovar="${n+":"+t.id}" aria-label="${"Aprovar: "+r}">Aprovar</button>
      </div>
    </li>`};return l`<div class="head">
        <div>
          <h2>Aprovar</h2>
          <p>
            O que os setores lançaram e ainda não entrou no painel. Aprove, ou devolva com o motivo: o setor vê o motivo, corrige e o
            lançamento volta para cá.
          </p>
        </div>
      </div>
      ${o.length?l`<section class="at panel pend" aria-label="Esperando aprovação">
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
            ${o.length>e&&l`<p class="ag-mais">
              <button type="button" class="b s" data-gapmais>
                Mostrar mais ${Math.min(100,o.length-e)}
                <span class="small">(faltam ${(o.length-e).toLocaleString("pt-BR")} de ${o.length.toLocaleString("pt-BR")})</span>
              </button>
            </p>`}
          </section>`:l`<div class="panel">
            <div class="vazio">
              ${w(x.passos)}<b>Nada esperando aprovação</b>
              <p>Quando um setor lançar uma ação ou um número do mês, ele aparece aqui.</p>
            </div>
          </div>`}`}async function fo(o){if(!q.direcao(g.eu))return;if(!o.length)return P("Marque \u201CSelecionar\u201D nos lan\xE7amentos que quer aprovar.");let a=0,e=0,s="";for(const m of o){const[u,d]=String(m).split(":"),r=(g.db[u]||[]).find(f=>f.id===d);if(!r||r.aprovacao!=="Enviado"){e++;continue}P(`Aprovando ${a+1} de ${o.length}\u2026`);const C=Object.assign({},r,{aprovacao:"Aprovado",motivo:null}),p=q.validar(g.db,u,C,r,g.eu);if(p){s=s||p;continue}const v=await La(u,C,r);v.ok?a++:s=s||v.msg||"N\xE3o foi poss\xEDvel gravar."}g.gsel&&o.forEach(m=>g.gsel.delete(m));const n=o.length-a-e;if(!a&&!n)return P("Os marcados j\xE1 tinham sido decididos: a lista foi atualizada."),sa(),Aa(0);const t=la().length-n;P((a?`${a} ${a===1?"aprovado":"aprovados"}: j\xE1 ${a===1?"conta":"contam"} no painel.`:"Nenhum aprovado.")+(n>0?` ${n} ${n===1?"ficou":"ficaram"} na lista: ${s||"o servidor n\xE3o respondeu; tente de novo."}`:"")+(t>0?` ${t.toLocaleString("pt-BR")} ${t===1?"continua esperando":"continuam esperando"} (n\xE3o ${t===1?"estava marcado":"estavam marcados"}).`:"")),sa(),Aa(0)}var Ga=()=>{const o=new Set(g.gsel||[]);return document.querySelectorAll("#view [data-gsel]").forEach(a=>a.checked?o.add(a.dataset.gsel):o.delete(a.dataset.gsel)),[...o]},ho=()=>{const o=new Set(la());return Ga().filter(a=>o.has(a))};function Co(){const o=la(),a=g.gsel||new Set,e=o.length>0&&o.every(s=>a.has(s));g.gsel=e?new Set:new Set(o),document.querySelectorAll("#view [data-gsel]").forEach(s=>s.checked=g.gsel.has(s.dataset.gsel)),Pa()}function Pa(){const o=ho().length,a=la().length,e=document.querySelector("#gs-marcados"),s=document.querySelector("#view [data-gselall] .gs-t");e&&(e.textContent=o?`${o.toLocaleString("pt-BR")} de ${a.toLocaleString("pt-BR")} marcados.`:""),s&&(s.textContent=a&&o===a?"Desmarcar todos":`Selecionar todos (${a.toLocaleString("pt-BR")})`)}document.addEventListener("change",o=>{const a=o.target&&o.target.closest&&o.target.closest("#view [data-gsel]");a&&(g.gsel=g.gsel||new Set,a.checked?g.gsel.add(a.dataset.gsel):g.gsel.delete(a.dataset.gsel),Pa())});var la=()=>["acoes_gestao","numeros_gestao"].flatMap(o=>(g.db[o]||[]).filter(a=>a.aprovacao==="Enviado").map(a=>o+":"+a.id)),ja=new Set;async function qo(o,a){if(!ja.has(o)){ja.add(o);try{return await So(o,a)}finally{ja.delete(o)}}}async function So(o,a){const[e,s]=String(o).split(":"),n=(g.db[e]||[]).find(f=>f.id===s);if(!n||!q.direcao(g.eu))return;const t=document.getElementById("gmot-"+s),m=t&&t.closest(".gs-mot"),u=t&&t.value||"";if(!a&&!u.trim()){if(m&&m.hidden){m.hidden=!1,t.focus();return}if(t){let f=m&&m.querySelector(".gs-mot-err");m&&!f&&(f=document.createElement("p"),f.className="err gs-mot-err",f.id="gmot-err-"+s,m.appendChild(f)),f&&(f.textContent="Escreva o motivo para devolver: o setor l\xEA e corrige.",t.setAttribute("aria-describedby",f.id)),t.setAttribute("aria-invalid","true"),t.focus()}P("Para devolver, escreva o motivo (o setor v\xEA).");return}const d=Object.assign({},n,{aprovacao:a?"Aprovado":"Devolvido",motivo:a?null:u.trim()}),r=q.validar(g.db,e,d,n,g.eu);if(r)return P(r);const C=await La(e,d,n);if(!C.ok)return P(C.msg||"N\xE3o foi poss\xEDvel gravar.");P(a?"Aprovado: j\xE1 conta no painel.":"Devolvido ao setor, com o motivo.");const p=[...document.querySelectorAll("#view .gs-ap")],v=p.findIndex(f=>f.dataset.id===s);sa(),Aa(v)}function Aa(o){const a=[...document.querySelectorAll("#view .gs-ap")],e=a[Math.min(Math.max(o,0),a.length-1)],s=e&&e.querySelector("button"),n=document.querySelector("#view h1, #view h2"),t=s||n;t&&(s||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!1}))}var xo=()=>{const o=(g.db.pessoas||[]).filter(e=>q.DO_PROJETO.includes(e.perfil)&&q.CAMPUS.includes(e.campus)&&e.ativo!==!1),a=o.length>0&&l`<section class="panel box g-pr" aria-labelledby="g-pr-t">
      <h3 id="g-pr-t">Do projeto, com acesso à gestão pelo botão “Espaço”</h3>
      <p class="muted">
        Usam o mesmo e-mail e a mesma senha do projeto e trocam de espaço pelo botão “Espaço”, no alto. Para dar ou tirar esse acesso, peça
        a quem cuida do banco do sistema.
      </p>
      <ul class="g-prl">
        ${o.map(e=>l`<li>
              <b>${e.nome}</b><span class="muted">${e.email}</span
              ><span class="chip ${e.campus==="Dire\xE7\xE3o-Geral"?"ok":""}"
                >${e.campus==="Dire\xE7\xE3o-Geral"?"Dire\xE7\xE3o-Geral: aprova":"Gest\xE3o: lan\xE7a, a Dire\xE7\xE3o aprova"}</span
              >
            </li>`)}
      </ul>
    </section>`;return l`${xa("pessoas",e=>q.CAMPUS.includes(e.perfil))}${a}${q.direcao(g.eu)?l`${uo()}${oo()}`:""}`},ga=window.SQC=window.SQC||{},{html:A,cru:Q}=ga.html,Fa=ga.dados,va=ga.regras,Z=ga.estado,L=o=>Math.round(+o||0).toLocaleString("pt-BR"),$a=(o,a,e)=>`${L(o)} ${Math.round(o)===1?a:e}`,ya=o=>o.un==="R$"?`R$\xA0${L(o.v)}`:L(o.v);function ba(o,a,e){const s=va.MARCOS.find(m=>m[0]===a),n=o.num[a]||0,t=s[3].find(m=>n<m);return k(t?100*n/t:100,L(n),t?` / ${L(t)}`:"",e,t?`pr\xF3ximo marco: ${L(t)}`:"todos os marcos alcan\xE7ados","gacoes")}function Ea(o,a){const e=o.filter(Boolean);return e.length?A`<ul class="hj-l gs-cn">
        ${e.map(s=>A`<li>
              <span><b>${s[0]}</b>${s[2]&&A`<small>${s[2]}</small>`}</span><span class="gs-cn-v">${s[1]}</span>
            </li>`)}
      </ul>`:A`<p class="small">${a}</p>`}function jo(){const o=Z.gNumCampus;o===void 0&&ra();const a=va.conquistasGestao(Z.db,o||{},y(M())),e=Object.fromEntries(a.destaques.map(r=>[r.k,r])),s=(r,C)=>e[r]&&[C||e[r].rot,ya(e[r]),e[r].sub],n=a.marcos.filter(r=>r.feito).reduce((r,C)=>r+(C.de||1),0),t=A`<div class="head dx-cab gs-cab">
    <div>
      <h2>Conquistas</h2>
      <p>O que a gestão do campus já entregou desde ${h(Fa.GESTAO.CICLO.ini)}</p>
    </div>
    <div class="acts">
      ${a.texto&&A`<button type="button" class="b" data-gcopiar>Copiar o resumo para divulgar</button>`}
      <button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button>
    </div>
  </div>`;if(!a.destaques.length&&!a.linha.length)return A`${t}
        <section class="panel box">
          <h2 class="sx c-ouro">${Q(x.bandeira)}Ainda não há conquistas</h2>
          <p>
            Quando uma ação for marcada como feita em Ações e aprovada pela Direção-Geral, ela aparece aqui — e também as entregas, os
            eventos, as capacitações e os números da fazenda.
          </p>
        </section>`;const m=(Z.agAb||{}).gq||{},u=r=>A`<li>
      <span
        ><b>${r.titulo}</b
        ><small
          >${va.eixosDe(r).join(", ")} · pronto em
          ${h(r.fim)}${r.setor?A` · ${r.setor}`:""}${+r.pessoas>0?A` · ${$a(r.pessoas,"pessoa","pessoas")}`:""}${+r.economia>0?A` · economia de R$\u00a0${L(r.economia)} por ano`:""}</small
        ></span
      ><span class="gq-a"
        >${r.evidencia&&Q(_a(r.evidencia,A`${Q('Evid\xEAncia<span class="so"> de ')}${r.titulo}${Q(" (abre em outra aba)</span>")}`,"b"))}${(Z.db.fotos_gestao||[]).some(C=>C.acao===r.id)&&A`<button type="button" class="b" data-gfotos="${r.id}">Fotos<span class="so"> de ${r.titulo}</span></button>`}<button
          type="button"
          class="b"
          data-edit="acoes_gestao:${r.id}"
        >
          Abrir<span class="so"> ${r.titulo}</span>
        </button></span
      >
    </li>`,d=(r,C)=>{const p=r.mes in m?m[r.mes]:!1,v=r.itens.reduce((f,c)=>f+(+c.pessoas>0?+c.pessoas:0),0);return A`<details class="ag-g" data-agm="gq" data-agk="${r.mes}" ${Q(p?"open":"")}>
      <summary>
        <span class="ag-n"
          ><b>${Y(r.mes+"-01")}</b><span class="ag-q">${$a(r.itens.length,"conquista","conquistas")}</span></span
        ><span class="ag-v">${v?$a(v,"pessoa","pessoas"):""}</span>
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
          ${ba(a,"entregas","entregas")} ${ba(a,"parcerias","parcerias firmadas")}
          ${ba(a,"eventos","eventos e feiras")} ${ba(a,"capacitados","pessoas capacitadas")}
        </div>
      </section>
      <div class="two">
        <section class="panel box" aria-labelledby="gq-p-t">
          <h2 class="sx c-roxo" id="gq-p-t">${Q(x.gente)}Pessoas</h2>
          ${Ea([s("servidores"),s("capacitados"),e.terceirizados&&["A\xE7\xF5es com os terceirizados",L(e.terceirizados.v),e.terceirizados.sub],s("eventos","Eventos e feiras"),s("publico")],"Servidores novos, capacita\xE7\xF5es, a\xE7\xF5es com os terceirizados e eventos aparecem aqui quando forem feitos e aprovados.")}
        </section>
        <section class="panel box" aria-labelledby="gq-c-t">
          <h2 class="sx c-azul" id="gq-c-t">${Q(x.casa)}Campus, fazenda e comunidade</h2>
          ${Ea([s("entregas"),s("parcerias"),s("mudas"),s("refeitorio"),s("economia")],"Entregas, parcerias e os n\xFAmeros da fazenda aparecem aqui quando houver.")}
          <p class="small">
            Os números da fazenda, do viveiro e do projeto de manejo são os mesmos das abas deles, desde ${h(Fa.GESTAO.CICLO.ini)}.
          </p>
        </section>
      </div>
      <section class="panel box" aria-labelledby="gq-l-t">
        <h2 class="sx c-mar" id="gq-l-t">${Q(x.cal)}Linha do tempo</h2>
        ${a.linha.length?A`<div class="ag-l gq-lt">${a.linha.map(d)}</div>`:A`<p class="small">Nenhuma ação da gestão marcada como feita e aprovada ainda.</p>`}
      </section>
      <details class="panel dx-mais gq-mais">
        <summary>Todos os marcos</summary>
        <p class="small">De cada assunto, o maior marco alcançado e o próximo a alcançar.</p>
        ${Ea(a.marcos.map(r=>[r.titulo,r.feito?"alcan\xE7ado":`${r.meta-r.atual===1?"falta":"faltam"} ${L(r.meta-r.atual)}`,r.feito?r.de>1?`${r.de} marcos neste assunto`:"":`${L(r.atual)} de ${L(r.meta)}`]),"")}
      </details>`}async function Ao(){const o=va.conquistasGestao(Z.db,Z.gNumCampus||{},y(M())),a={"A\xE7\xF5es conclu\xEDdas":"a\xE7\xE3o conclu\xEDda",Entregas:"entrega","Parcerias firmadas":"parceria firmada","Eventos e feiras":"evento ou feira","Pessoas capacitadas":"pessoa capacitada","A\xE7\xF5es com os terceirizados":"a\xE7\xE3o com os terceirizados","Servidores novos":"servidor novo","Participa\xE7\xF5es em eventos e forma\xE7\xF5es":"participa\xE7\xE3o em eventos e forma\xE7\xF5es","Mudas doadas":"muda doada","Litros de leite no refeit\xF3rio":"litro de leite no refeit\xF3rio"},e=n=>n.un==="R$"?`\u2022 ${n.rot}: ${ya(n)}`:`\u2022 ${ya(n)} ${+n.v==1&&a[n.rot]?a[n.rot]:n.rot.toLowerCase()}${n.un?" "+n.un:""}`,s=[o.texto,"",...o.destaques.map(n=>e(n)+(n.sub?` (${n.sub})`:""))].join(`
`);try{await navigator.clipboard.writeText(s),P("Resumo copiado. Cole onde quiser divulgar.")}catch{P("N\xE3o foi poss\xEDvel copiar neste navegador. Selecione o texto do resumo e copie.")}}var fa=window.SQC=window.SQC||{},{html:j,cru:aa}=fa.html,yo=fa.dados,za=fa.regras,H=fa.estado,ka={EN:"c-azul",PE:"c-roxo",EX:"c-verde",GE:"c-mar",AE:"c-terra",CI:"c-ouro",IN:"c-terra2",RH:"c-oliva"},Eo={feito:["ok","Contemplada"],andamento:["f","Em andamento"],planejado:["","Planejada"],relacionado:["info","S\xF3 registro relacionado"],"":["sem-reg","Ainda sem registro"]},_=o=>Math.round(+o||0).toLocaleString("pt-BR"),ha=(o,a,e)=>`${_(o)} ${Math.round(o)===1?a:e}`,Ia=o=>String(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();function Oo(o){const a=[];return o.acoes.slice().sort((e,s)=>String(s.fim||s.inicio||"").localeCompare(String(e.fim||e.inicio||""))).forEach(e=>a.push(j`<li>
          <span
            ><b>${e.titulo}</b
            ><small
              >Ação da gestão · ${e.situacao}${e.fim?j` · ${e.situacao==="Feito"?"pronta em":"prazo"} ${h(e.fim)}`:""}</small
            ></span
          ><button type="button" class="b" data-edit="acoes_gestao:${e.id}">Abrir<span class="so"> ${e.titulo}</span></button>
        </li>`)),o.outros.forEach(e=>a.push(j`<li>
        <span
          ><b>${e.un?e.un.join(" \xB7 "):e.n?ha(e.n,"registro","registros"):_(e.q)}</b
          ><small>${e.rot}${!e.un&&e.n&&e.q?j` · ${_(e.q)} no total`:""}</small></span
        >
      </li>`)),o.numeros&&a.push(j`<li>
        <span><b>${ha(o.numeros,"lan\xE7amento","lan\xE7amentos")}</b><small>Números do mês</small></span>
      </li>`),a}function wo(){const o=H.gNumCampus;o===void 0&&ra();const a=za.planoAndamento(H.db,o||null,y(M())),e=a.total?Math.round(100*a.feito/a.total):0,s=(H.db.acoes_gestao||[]).filter(c=>c.aprovacao==="Aprovado"),n=s.filter(c=>za.planoDe("acoes_gestao",c).length).length,t=(H.agF||{}).gpl||"",m=Ia((H.agQ||{}).gpl||"").trim(),u=(H.agAb||{}).gpl||{},d=c=>(!t||(t==="sem"?!c.estado:t==="feito"?c.estado==="feito":t==="rel"?c.estado==="relacionado":c.estado==="andamento"||c.estado==="planejado"))&&(!m||Ia(c.cod+" "+c.texto+" "+c.acoes.map(b=>b.titulo).join(" ")).includes(m)),r=j`<div class="head dx-cab gs-cab">
    <div>
      <h2>Plano de ação</h2>
      <p>
        As ${_(a.total)} ações do plano de ação da gestão 2024–2028, por dimensão, com o que já foi feito para cada uma desde
        ${h(yo.GESTAO.CICLO.ini)}
      </p>
    </div>
    <div class="acts"><button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button></div>
  </div>`,C=c=>j`<li class="pl-d ${ka[c.pre]||""}">
      <span class="pl-dn">${aa(x[c.ic]||"")}<b>${c.nome}</b></span>
      <span
        class="pl-db"
        role="img"
        aria-label="${j`${c.feito} de ${c.total} contempladas, ${c.andamento+c.planejado} em andamento ou planejadas`}"
        ><i class="pl-b1" style="width:${(100*c.feito/c.total).toFixed(1)}%"></i
        ><i class="pl-b2" style="width:${(100*(c.andamento+c.planejado)/c.total).toFixed(1)}%"></i
      ></span>
      <span class="pl-dq"
        >${c.feito} de ${c.total}${c.andamento+c.planejado>0&&j`<small> · ${c.andamento+c.planejado} em andamento</small>`}</span
      >
    </li>`,p=c=>{const b=Eo[c.estado],N=Oo(c);return j`<li class="pl-i">
      <div class="pl-it">
        <span class="pl-c">${c.cod}</span>
        <p>${c.texto}</p>
        <span class="chip ${b[0]}">${b[1]}</span>
      </div>
      ${N.length>0&&j`<ul class="hj-l gs-cn pl-o">
        ${N}
      </ul>`}
    </li>`},v=(c,b)=>{const N=c.itens.filter(d);if(!N.length)return"";const oa=m||t?!0:c.pre in u?u[c.pre]:!1;return j`<details class="ag-g pl-g ${ka[c.pre]||""}" data-agm="gpl" data-agk="${c.pre}" ${aa(oa?"open":"")}>
      <summary>
        <span class="ag-n">${aa(x[c.ic]||"")}<b>${c.nome}</b><span class="ag-q">${ha(c.total,"a\xE7\xE3o","a\xE7\xF5es")}</span></span
        ><span class="ag-v"
          ><span class="chip ${c.feito?"ok":""}">${c.feito} ${c.feito===1?"contemplada":"contempladas"}</span></span
        >
      </summary>
      ${oa&&j`<ul class="pl-l">
        ${N.map(p)}
      </ul>`}
    </details>`},f=a.dims.map(v).filter(Boolean);return j`${r}
      <section class="dx-topo panel gs-dx gs-dx-p pl-topo" aria-label="Plano de ação em números">
        <div class="dx-exec">
          <span class="dx-rot">Ações do plano contempladas</span>
          <div class="dx-exec-num"><b>${e}%</b></div>
          <div><span class="chip ${a.feito?"ok":""}">${a.feito} de ${a.total}</span></div>
          <p class="small gq-txt">
            Contemplada: tem ação da gestão concluída e aprovada. O que foi registrado pelo projeto de manejo, pela fazenda ou nos números do mês aparece como registro relacionado, à parte: mostra o assunto, mas não comprova o cumprimento.
            ${a.andamento+a.planejado>0&&j`${ha(a.andamento+a.planejado,"outra est\xE1","outras est\xE3o")} em andamento ou
            planejada${a.andamento+a.planejado===1?"":"s"}.`}
          </p>
        </div>
        <div class="dx-kpis">
          ${k(e,_(a.feito),` / ${_(a.total)}`,"itens do plano contemplados",`por a\xE7\xE3o da gest\xE3o feita e aprovada \xB7 ${_(a.relacionado)} s\xF3 com registro relacionado \xB7 ${_(a.total-a.feito-a.andamento-a.planejado-a.relacionado)} sem nada`)}
          ${k(a.total?100*(a.andamento+a.planejado)/a.total:0,_(a.andamento+a.planejado),"","em andamento ou planejadas","nas a\xE7\xF5es da gest\xE3o aprovadas","gacoes")}
          ${k(a.dims.length?100*a.dims.filter(c=>c.feito).length/a.dims.length:0,_(a.dims.filter(c=>c.feito).length),` / ${a.dims.length}`,"dimens\xF5es com a\xE7\xE3o contemplada",a.dims.some(c=>!c.feito)?"faltam: "+a.dims.filter(c=>!c.feito).map(c=>c.nome).join(", "):"todas as dimens\xF5es t\xEAm a\xE7\xE3o")}
          ${k(s.length?100*n/s.length:0,_(n),` / ${_(s.length)}`,"a\xE7\xF5es da gest\xE3o ligadas ao plano",s.length?"das aprovadas em A\xE7\xF5es":"nenhuma a\xE7\xE3o aprovada ainda","gacoes")}
        </div>
      </section>
      <section class="panel box" aria-labelledby="pl-d-t">
        <h2 class="sx c-mar" id="pl-d-t">${aa(x.alvo)}Por dimensão</h2>
        <ul class="pl-ds">
          ${a.dims.map(C)}
        </ul>
        <p class="small pl-leg">
          Na cor de cada dimensão: <span class="pl-lg1" aria-hidden="true"></span> parte cheia, contemplada;
          <span class="pl-lg2" aria-hidden="true"></span> parte clara, em andamento ou planejada
        </p>
      </section>
      <section class="panel box" aria-labelledby="pl-l-t">
        <h2 class="sx c-azul" id="pl-l-t">${aa(x.lupa)}Ações do plano</h2>
        <div class="ag-f pl-f">
          <div class="fld">
            <label for="pl-sit">Situação</label>
            <select id="pl-sit" data-agf="gpl">
              ${[["","Todas"],["feito","Contempladas"],["and","Em andamento ou planejadas"],["rel","S\xF3 com registro relacionado"],["sem","Ainda sem registro"]].map(([c,b])=>j`<option value="${c}" ${aa(c===t?"selected":"")}>${b}</option>`)}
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
      </section>`}var Ca=window.SQC=window.SQC||{},{html:U,cru:Oa}=Ca.html,ca=Ca.regras,E=Ca.estado,V={},da={},qa=o=>(E.db.fotos_gestao||[]).filter(a=>a.acao===o).sort((a,e)=>(a.criado_em||"")<(e.criado_em||"")?-1:1);function Ta(o){return!o||!ca.doCampus(E.eu)?!1:ca.direcao(E.eu)||o.criado_por===E.eu.id&&o.aprovacao!=="Aprovado"}var Mo=o=>qa(o).length;function wa(o,a){const e=Ra("acoes_gestao",o);if(!e)return;E.ed=null;const s=qa(o),n=Ta(e);G("#frm").className="fm",G("#frm").innerHTML=U`<div class="fm-cab"><div><span class="fm-eye">Fotos da ação</span><h2>${e.titulo}</h2></div><button type="button" class="fm-x" data-fechar aria-label="Fechar">×</button></div>
   <div class="fm-corpo"><p class="fm-sub">${ca.eixosDe(e).join(", ")} · ${e.situacao}</p>
    <div class="fm-oque"><span>Evidência</span><p>Fotos de antes, durante e depois servem de evidência no relatório da gestão. Só a gestão do campus vê. A foto sobe reduzida e sem a localização gravada pelo celular. Até 10 por ação.${n?"":" Depois que a Dire\xE7\xE3o-Geral aprova a a\xE7\xE3o, s\xF3 ela muda as fotos."}</p></div>
    ${s.length?U`<ul class="ft-g">${s.map(t=>U`<li><div class="ft-i" data-gfimg="${t.id}" role="img" aria-label="${t.legenda||"Foto da a\xE7\xE3o"}"><span class="small">carregando…</span></div>
      <div class="ft-d">${t.legenda?U`<small>${t.legenda}</small>`:Oa("<small>sem legenda</small>")}
      ${n?U`<button type="button" class="ab d" title="Excluir foto" data-gfotodel="${t.id}">${Oa(Za)}<span class="so">Excluir foto</span></button>`:""}</div></li>`)}</ul>`:Oa('<p class="small">Nenhuma foto ainda.</p>')}
    ${n&&s.length<10?U`<h3 class="fm-sec">Anexar foto</h3><div class="fields"><div class="fld w"><label for="gf_leg">Legenda (opcional)</label><input id="gf_leg" maxlength="300" placeholder="Ex.: antes da reforma; rampa pronta"></div></div>
      <div class="acts"><label class="b p imp-b">Tirar foto<input type="file" id="gf_cam" data-gfacao="${o}" accept="image/*" capture="environment" class="imp-f"></label><label class="b imp-b">Escolher foto<input type="file" id="gf_arq" data-gfacao="${o}" accept="image/jpeg,image/png,image/webp,image/heic" class="imp-f"></label></div>`:""}</div>
   <div class="fm-pe"><div class="err" id="ferr" role="alert"></div><div class="ok-msg" id="fok" role="status">${a||""}</div><div class="frow"><button type="button" class="b" data-fechar>Fechar</button></div></div>`,G("#dlg").open?G("#frm .fm-x").focus():G("#dlg").showModal(),s.forEach(async t=>{const m=document.querySelector(`[data-gfimg="${CSS.escape(t.id)}"]`);if(m)try{V[t.id]||(V[t.id]=URL.createObjectURL(await E.api.arquivoFotoGestao(t))),m.innerHTML=U`<img src="${V[t.id]}" alt="${t.legenda||"Foto da a\xE7\xE3o"}" loading="lazy">`}catch(u){m.innerHTML=U`<span class="small">${u.semRede?"Sem internet: a foto aparece quando o sinal voltar.":u.message}</span>`}})}async function Do(o,a){if(!Ra("acoes_gestao",o)||!a)return;const s=t=>{G("#ferr").textContent=t,G("#fok").textContent=""};if(!ao()&&navigator.onLine===!1)return s("A foto precisa de internet para subir. Guarde a foto no celular e anexe quando o sinal voltar.");let n;try{G("#fok").textContent="Preparando a foto\u2026",n=await Ca.fotodia.reduzir(a)}catch(t){return s(t.message)}G("#fok").textContent="Enviando\u2026";try{const t=await E.api.enviarFotoGestao(o,n,((G("#gf_leg")||{}).value||"").trim());if(!E.eu||!E.db)return;(E.db.fotos_gestao||[]).some(m=>m.id===t.id)||(E.db.fotos_gestao=(E.db.fotos_gestao||[]).concat([t])),V[t.id]=URL.createObjectURL(n),da[t.id]=n,sa(),wa(o,"Foto anexada.")}catch(t){s(t.semRede?"Sem internet agora: a foto n\xE3o subiu. Tente de novo quando o sinal voltar.":t.message)}}async function Ro(o){const a=(E.db.fotos_gestao||[]).find(e=>e.id===o);if(a)try{await E.api.excluirFotoGestao(a),E.db.fotos_gestao=(E.db.fotos_gestao||[]).filter(e=>e.id!==o),delete V[o],sa(),wa(a.acao,"Foto exclu\xEDda.")}catch(e){const s=G("#ferr");s?s.textContent=ca.mensagemErro?ca.mensagemErro(e):e.message:P(e.message)}}async function Ba(o){try{const a=da[o.id]||(da[o.id]=await E.api.arquivoFotoGestao(o));return await new Promise((e,s)=>{const n=new FileReader;n.onload=()=>e(n.result),n.onerror=s,n.readAsDataURL(a)})}catch{return""}}function Lo(){Object.keys(V).forEach(o=>{URL.revokeObjectURL(V[o]),delete V[o]}),Object.keys(da).forEach(o=>delete da[o])}var Sa=window.SQC=window.SQC||{},{html:S}=Sa.html,pa=Sa.dados,F=Sa.regras,I=Sa.estado,z=o=>Math.round(+o||0).toLocaleString("pt-BR"),Qa=(o,a,e)=>`${z(o)} ${Math.round(o)===1?a:e}`,Ua={acoes:"a\xE7\xE3o conclu\xEDda",entregas:"entrega",parcerias:"parceria firmada",eventos:"evento ou feira",capacitados:"pessoa capacitada",servidores:"servidor novo",mudas:"muda doada",terceirizados:"a\xE7\xE3o com os terceirizados",publico:"participa\xE7\xE3o em evento ou forma\xE7\xE3o",refeitorio:"litro de leite no refeit\xF3rio"},Va=o=>Number(o.v)===1&&Ua[o.k]?Ua[o.k]:String(o.rot).toLowerCase();function Wa(o){const a=pa.GESTAO.CICLO.ini,e=[["ciclo","Desde o in\xEDcio do ciclo",a,o]];for(let n=+a.slice(0,4)+1;n<=+o.slice(0,4);n++)e.push([String(n),String(n),`${n}-01-01`<a?a:`${n}-01-01`,`${n}-12-31`>o?o:`${n}-12-31`]);const s=new Date(o+"T12:00");return s.setFullYear(s.getFullYear()-1),s.setDate(s.getDate()+1),e.push(["12m","\xDAltimos 12 meses",y(s)<a?a:y(s),o]),e}function Ha(o){const a=Wa(y(M())).find(e=>e[0]===o);a&&(I.grel={k:a[0],de:a[2],ate:a[3]})}function _o(o,a){const e=I.db,s=t=>String(t||"")>=o&&String(t||"")<=a,n=t=>String(t||"").slice(0,7)>=o.slice(0,7)&&String(t||"").slice(0,7)<=a.slice(0,7);return Object.assign({},e,{acoes_gestao:(e.acoes_gestao||[]).filter(t=>t.situacao==="Feito"&&String(t.fim||"")<=a?s(t.fim):!t.inicio||String(t.inicio)<=a||t.situacao==="Planejado"&&a>=y(M())).map(t=>t.situacao==="Feito"&&String(t.fim||"")>a?Object.assign({},t,{situacao:"Em andamento"}):t),numeros_gestao:(e.numeros_gestao||[]).filter(t=>n(t.mes)),eventos:Array.isArray(e.eventos)?e.eventos.filter(t=>s(t.data)):e.eventos,producao:Array.isArray(e.producao)?e.producao.filter(t=>s(t.data)):e.producao})}function No(){const o=y(M());I.grel||Ha("ciclo");const{de:a,ate:e,k:s}=I.grel,n=I.gNumCampus;n===void 0&&ra();const t=_o(a,e),m=(t.acoes_gestao||[]).filter(i=>i.aprovacao==="Aprovado"),u=m.filter(i=>i.situacao==="Feito").sort((i,$)=>String(i.fim).localeCompare(String($.fim))),d=m.filter(i=>i.situacao!=="Feito").sort((i,$)=>String(i.fim||"9").localeCompare(String($.fim||"9"))),r=s==="ciclo",C=r?n||{}:{},p=F.conquistasGestao(t,C,e),v=F.planoAndamento(t,r&&n||null,e),f={};(t.numeros_gestao||[]).filter(i=>i.aprovacao==="Aprovado").forEach(i=>{const $=F.tipoIndicador(i.indicador);if($!=="custo"&&$!=="receita"&&$!=="execucao"&&$!=="anulacao")return;const D=f[i.mes]=f[i.mes]||{mes:i.mes,custo:0,receita:0,execucao:0};$==="anulacao"?D.execucao-=+i.valor||0:D[$]+=+i.valor||0});const c=Object.values(f).sort((i,$)=>i.mes<$.mes?-1:1),b=i=>c.reduce(($,D)=>$+D[i],0),N=[];for(let i=+a.slice(0,4);i<=+e.slice(0,4);i++){const $=(I.db.numeros_gestao||[]).filter(O=>O.aprovacao==="Aprovado"&&String(O.mes||"").slice(0,4)===String(i)),D=$.filter(O=>F.tipoIndicador(O.indicador)==="orcamento").sort((O,T)=>O.mes<T.mes?1:-1)[0];if(!D)continue;const ea=$.filter(O=>F.tipoIndicador(O.indicador)==="execucao").reduce((O,T)=>O+(+T.valor||0),0)-$.filter(O=>F.tipoIndicador(O.indicador)==="anulacao").reduce((O,T)=>O+(+T.valor||0),0),ma=O=>$.filter(T=>F.tipoIndicador(T.indicador)===O).reduce((T,Ka)=>T+(+Ka.valor||0),0);N.push([i,(+D.valor||0)+ma("credito")-ma("corte"),ea])}const oa=u.map(i=>[i,qa(i.id)[0]]).filter(i=>i[1]).slice(-12),Ma=i=>F.planoDe("acoes_gestao",i).join(", ")||"\u2014",Xa=Wa(o),Ya=S`<div class="rel-topo noprint">
    <div class="rel-per" role="group" aria-label="Período do relatório">
      ${Xa.map(([i,$])=>S`<button type="button" class="b s${i===s?" on":""}" data-grp="${i}" aria-pressed="${String(i===s)}">${$}</button>`)}
    </div>
    <div class="rel-bts acts">
      <button type="button" class="b" data-print>Imprimir</button><button type="button" class="b" data-relpdf>Compartilhar PDF</button
      ><button type="button" class="b p" data-relword>Baixar para o Word</button>
    </div>
  </div>`,X=(i,$,D)=>$.length?S`<div class="scroll" role="region" aria-label="${i.join(", ")}" tabindex="0">
          <table>
            <thead>
              <tr>
                ${i.map(ea=>S`<th>${ea}</th>`)}
              </tr>
            </thead>
            <tbody>
              ${$.map(ea=>S`<tr>
                    ${ea.map(ma=>S`<td>${ma}</td>`)}
                  </tr>`)}
            </tbody>
          </table>
        </div>`:S`<p>${D}</p>`,Ja=S`<div class="rel gr-rel">
    <header class="panel rel-doc rd-cab">
      <div class="rdc-top">
        <span class="rdc-tag"
          ><img src="assets/icone.svg" alt="" width="40" height="40" /><span class="rel-sup">Relatório da gestão</span></span
        ><span class="rdc-per"><span class="so">Período: </span>${h(a)} a ${h(e)}</span>
      </div>
      <div class="rdc-tit">
        <h2>Gestão do IFRN Campus Apodi</h2>
        <p class="rdc-sub">Ciclo de gestão de ${h(pa.GESTAO.CICLO.ini)} a ${h(pa.GESTAO.CICLO.fim)}</p>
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
        ${Qa(u.length,"a\xE7\xE3o conclu\xEDda","a\xE7\xF5es conclu\xEDdas")} no período e ${Qa(d.length,"a\xE7\xE3o","a\xE7\xF5es")} em andamento ou
        ${d.length===1?"planejada":"planejadas"}. ${v.feito} das ${v.total} ações do plano de ação da gestão
        ${v.feito===1?"foi contemplada":"foram contempladas"} por ações da gestão concluídas e aprovadas${v.relacionado>0&&S`; ${v.relacionado===1?"outra tem":`outras ${v.relacionado} t\xEAm`} só registro relacionado (números do mês, projeto de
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
      ${X(["Dimens\xE3o","Contempladas","Em andamento ou planejadas","S\xF3 registro relacionado","Total"],v.dims.map(i=>[i.nome,z(i.feito),z(i.andamento+i.planejado),z(i.relacionado),z(i.total)]).concat([["Total",z(v.feito),z(v.andamento+v.planejado),z(v.relacionado),z(v.total)]]),"")}
      <h4>Ações do plano contempladas</h4>
      ${X(["C\xF3digo","A\xE7\xE3o do plano","O que contemplou"],v.dims.flatMap(i=>i.itens).filter(i=>i.estado==="feito").map(i=>[i.cod,i.texto,i.acoes.filter($=>$.situacao==="Feito").map($=>$.titulo).join("; ")]),"Nenhuma a\xE7\xE3o do plano contemplada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>3. O que ficou pronto</h3>
      ${X(["Eixo","A\xE7\xE3o","Pronta em","Custo","Plano"],u.map(i=>[F.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:""),h(i.fim),i.custo?R(i.custo):"\u2014",Ma(i)]),"Nenhuma a\xE7\xE3o conclu\xEDda e aprovada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>4. Em andamento e planejado</h3>
      ${X(["Eixo","A\xE7\xE3o","Situa\xE7\xE3o","Prazo","Plano"],d.map(i=>[F.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:""),i.situacao,i.fim?h(i.fim):"\u2014",Ma(i)]),"Nenhuma a\xE7\xE3o em andamento ou planejada aprovada.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>5. Custo, arrecadação e orçamento</h3>
      ${X(["M\xEAs","Custo de manuten\xE7\xE3o","Arrecada\xE7\xE3o pr\xF3pria","Despesa executada"],c.map(i=>[Y(i.mes),R(i.custo),R(i.receita),R(i.execucao)]).concat(c.length?[["Total",R(b("custo")),R(b("receita")),R(b("execucao"))]]:[]),"Nenhum n\xFAmero do m\xEAs aprovado no per\xEDodo.")}
      ${N.length>0&&S`<h4>Execução do orçamento</h4>
        ${X(["Ano","Or\xE7amento (LOA)","Executado","%"],N.map(([i,$,D])=>[String(i),R($),R(D),$?Math.round(100*D/$)+"%":"\u2014"]),"")}`}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>6. O campus em números</h3>
      ${n&&!r?S`<ul>
              ${p.destaques.map(i=>S`<li>${i.un==="R$"?R(i.v):z(i.v)} ${Va(i)}${i.sub?S` (${i.sub})`:""}</li>`)}
            </ul>
            <p>
              Os números da fazenda, do viveiro e do projeto de manejo saem só no relatório desde o início do ciclo: o servidor entrega o
              total desde ${h(pa.GESTAO.CICLO.ini)}, não por período.
            </p>`:n?S`<ul>
                ${p.destaques.map(i=>S`<li>${i.un==="R$"?R(i.v):z(i.v)} ${Va(i)}${i.sub?S` (${i.sub})`:""}</li>`)}
              </ul>
              <p>Os números da fazenda, do viveiro e do projeto de manejo valem desde ${h(pa.GESTAO.CICLO.ini)}, como nas abas deles.</p>`:S`<p>Os números da fazenda e do projeto de manejo aparecem depois que o banco os entregar (script 24 ou mais novo).</p>`}
    </section>
    ${oa.length>0&&S`<section class="panel rel-doc rs gr-s">
      <h3>7. Fotos das ações concluídas</h3>
      <ul class="gr-fotos">
        ${oa.map(([i,$])=>S`<li>
              <figure data-relfoto="${$.id}" data-grfoto="${$.id}">
                <span class="small">carregando a foto…</span>
                <figcaption>${i.titulo} · pronta em ${h(i.fim)}${$.legenda?S` · ${$.legenda}`:""}</figcaption>
              </figure>
            </li>`)}
      </ul>
    </section>`}
    <div class="panel rel-doc rd-ass" role="group" aria-label="Assinatura">
      <p class="rd-ass-d">Apodi/RN, ${h(o)}.</p>
      <div class="rd-ass-g">
        <div class="rd-ass-b">
          <span class="rd-ass-l" aria-hidden="true"></span><b>${F.direcao(I.eu)&&I.eu.nome?I.eu.nome:""}</b
          ><span>Direção-Geral do IFRN Campus Apodi</span>
        </div>
      </div>
    </div>
  </div>`;return setTimeout(Go,0),S`<div class="head dx-cab gs-cab noprint">
        <div>
          <h2>Relatório da gestão</h2>
          <p>Para o Conselho Escolar, a prestação de contas e a reitoria: monte por período, confira e baixe em PDF ou Word.</p>
        </div>
      </div>
      ${Ya} ${Ja}`}async function Go(){for(const o of document.querySelectorAll("#view .gr-rel [data-grfoto]")){if(o.querySelector("img")||o.dataset.erro)continue;const a=(I.db.fotos_gestao||[]).find(t=>t.id===o.dataset.grfoto),e=a?await Ba(a):"",s=o.querySelector("span.small");if(!e){o.dataset.erro="1",s&&(s.textContent="A foto n\xE3o carregou.");continue}const n=document.createElement("img");n.src=e,n.alt=(o.querySelector("figcaption")||{}).textContent||"Foto da a\xE7\xE3o",s&&s.replaceWith(n)}}export{Da as IC_EIXO,wa as abrirFotosGestao,k as anel,Do as anexarFotoGestao,fo as aprovarVarios,ra as carregarNumerosCampus,Ao as copiarConquistas,qo as decidir,Ha as escolherPeriodo,Lo as esquecerFotosGestao,Ro as excluirFotoGestao,Ba as fotoParaRelatorio,qa as fotosDe,Ga as marcados,Co as marcarTodos,Mo as nFotos,Ta as podeFoto,J as rsCurto,xo as telaGAcessos,vo as telaGAcoes,bo as telaGAprovar,jo as telaGConquistas,$o as telaGNumeros,po as telaGPainel,wo as telaGPlano,No as telaGRelatorio,la as todos};
