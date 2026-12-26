import{$ as P,IC_EIXO as _a,IC_LIXO as eo,IC_SX as A,brl as R,by as Na,demo as so,dt as h,gravarRegistro as Ga,hoje as w,iso as y,link as Pa,mesExtenso as H,render as ta,secoesDaDirecao as to,tabela as xa,toast as F}from"./chunk-6SG4VU2R.js";var va=window.SQC=window.SQC||{},{html:d,cru:D}=va.html,na=va.dados,q=va.regras,g=va.estado,B=o=>R(o).replace("R$ ","R$\xA0"),X=(o,a,e)=>`${o.toLocaleString("pt-BR")} ${o===1?a:e}`,Fa={acao:["A\xE7\xE3o","bandeira"],divulgacao:["Divulga\xE7\xE3o","olho"],parceria:["Parceria","gente"]},no={gconquistas:"Ver as conquistas",gacoes:"Ir para A\xE7\xF5es",gnumeros:"Ir para N\xFAmeros do m\xEAs"},J=o=>q.rsCurto(o),z=(o,a,e,t,n,s)=>{const m=2*Math.PI*18,u=Math.max(0,Math.min(100,Math.round(o||0))),p=d`<span class="dx-kpi-topo"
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
    ><span class="dx-kpi-r">${t}</span><span class="medidor fino" aria-hidden="true"><i style="width:${u}%"></i></span
    ><span class="dx-kpi-s">${n}</span>`;return s?d`<button type="button" class="dx-kpi" data-tab="${s}">${p}</button>`:d`<div class="dx-kpi">${p}</div>`};function io(o){const a=o.ciclo,e=[];for(let n=+a.ini.slice(0,4);n<=+a.fim.slice(0,4);n++)e.push(n);const t=+y(w()).slice(0,4);return d`<div class="head dx-cab gs-cab">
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
      aria-label="${d`Ano ${Math.max(1,Math.min(e.length,t-e[0]+1))} de ${e.length} do ciclo`}"
      style="--n:${e.length}"
    >
      ${e.map(n=>d`<span class="${n<t?"passou":n===t?"agora":""}" title="${n}"></span>`)}
    </div>
  </div>`}function ro(o,a){const e=q.direcao(g.eu),t=y(w()),n=[];e&&o.esperando>0&&n.push(["pend","Aprovar",`${X(o.esperando,"lan\xE7amento espera","lan\xE7amentos esperam")} a sua aprova\xE7\xE3o`,"S\xF3 entra no painel o que a Dire\xE7\xE3o-Geral aprova.","","gaprovar"]);const s=e?0:(g.db.acoes_gestao||[]).concat(g.db.numeros_gestao||[]).filter(p=>p.aprovacao==="Enviado"&&p.criado_por===g.eu.id).length;s&&n.push(["pend","Aprova\xE7\xE3o",`${X(s,"lan\xE7amento seu","lan\xE7amentos seus")} esperando aprova\xE7\xE3o da Dire\xE7\xE3o-Geral`,"Entra no painel assim que for aprovado.","","gacoes","ver"]),(g.db.acoes_gestao||[]).filter(p=>p.aprovacao==="Devolvido"&&(e||p.criado_por===g.eu.id)).forEach(p=>n.push(["pend","Devolvido",p.titulo,p.motivo||"Corrija e envie de novo.","","gacoes"])),(g.db.acoes_gestao||[]).filter(p=>p.aprovacao==="Aprovado"&&p.situacao!=="Feito"&&p.fim&&p.fim<t).sort((p,r)=>p.fim<r.fim?-1:1).forEach(p=>n.push(["bad","Prazo vencido",p.titulo,`${q.eixosDe(p).join(", ")}${p.setor?" \xB7 "+p.setor:""}`,p.fim,"gacoes"]));const m=(()=>{const p=new Date(t+"T12:00");return p.setDate(1),p.setMonth(p.getMonth()-1),y(p).slice(0,8)+"01"})();m>=na.GESTAO.CICLO.ini.slice(0,8)+"01"&&!(g.db.numeros_gestao||[]).some(p=>p.mes===m&&q.tipoIndicador(p.indicador)==="custo")&&n.push(["pend","N\xFAmeros do m\xEAs",`Nenhum custo lan\xE7ado em ${H(m)}`,"Energia, \xE1gua e contratos do m\xEAs passado: a fatura chega no come\xE7o do m\xEAs.","","gnumeros"]),a&&a.semConsumo&&n.push(["pend","Carbono",`Nenhum consumo lan\xE7ado nos 12 meses at\xE9 ${H(m)}`,"O balan\xE7o de carbono usa s\xF3 os meses j\xE1 fechados (o m\xEAs corrente entra quando fechar). Sem os kWh e os litros de combust\xEDvel, conta s\xF3 o rebanho.","","gnumeros"]);const u=p=>{const r=Math.round((new Date(p+"T12:00")-new Date(t+"T12:00"))/864e5);return r<0?`venceu h\xE1 ${X(-r,"dia","dias")}`:r===0?"hoje":`em ${X(r,"dia","dias")}`};return d`<section class="at panel ${n.some(p=>p[0]==="bad")?"crit":n.length?"pend":""}" aria-label="O que pede atenção">
    <div class="at-cab">
      <h2 class="sx c-terra">${D(A.atencao)}O que pede atenção</h2>
      <span class="chip">${n.length?X(n.length,"aviso","avisos"):"nada pendente"}</span>
    </div>
    ${n.length?d`<div class="at-col" aria-hidden="true"><span>Problema</span><span>Prazo</span><span></span></div>
          <ul class="at-lista">
            ${n.slice(0,10).map(p=>d`<li class="at-item ${p[0]}">
                  <div class="at-txt">
                    <span class="at-tag">${p[0]==="bad"?"Urgente":"Aten\xE7\xE3o"} · ${p[1]}</span><b>${p[2]}</b
                    ><span class="small">${p[3]}</span>
                  </div>
                  <div class="at-prazo">
                    ${p[4]?d`${h(p[4])}<small>${u(p[4])}</small>`:d`<span class="at-sem">sem prazo</span>`}
                  </div>
                  <div class="at-acao">${p[6]==="ver"?d`<button class="b" data-tab="${p[5]}">Ver</button>`:d`<button class="b res" data-tab="${p[5]}">Resolver</button>`}</div>
                </li>`)}
          </ul>`:d`<p class="small">Nada esperando aprovação, nenhum prazo vencido, números do mês passado lançados.</p>`}
  </section>`}function lo(o){if(o===void 0)return d`<section class="panel box gs-sug">
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;const a=q.sugestoesGestao(g.db,o||{},y(w())),e=t=>d`<li class="gs-sg ${t.tipo}">
      <span class="gs-sg-i" aria-hidden="true">${D(A[Fa[t.tipo][1]])}</span>
      <div>
        <span class="gs-sg-t">${Fa[t.tipo][0]}</span><b>${t.titulo}</b>
        <p>${t.porque}</p>
        ${t.aba&&d`<button type="button" class="b gs-sg-b" data-tab="${t.aba}">${no[t.aba]}</button>`}
      </div>
    </li>`;return d`<section class="panel box gs-sug" aria-labelledby="gs-sug-t">
    <div class="at-cab">
      <h2 class="sx c-roxo" id="gs-sug-t">${D(A.lupa)}Sugestões para a gestão</h2>
      <span class="chip">${a.length?X(a.length,"sugest\xE3o","sugest\xF5es"):"sem dados ainda"}</span>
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
  </section>`}function co(o){if(o===void 0)return"";const a=q.conquistasGestao(g.db,o||{},y(w())),e=a.marcos.filter(n=>n.feito).reduce((n,s)=>n+(s.de||1),0),t=a.linha[0]&&a.linha[0].itens[0];return d`<section class="panel box gs-cq" aria-labelledby="gs-cq-t">
    <div class="at-cab">
      <h2 class="sx c-ouro" id="gs-cq-t">${D(A.bandeira)}Conquistas do ciclo</h2>
      <span class="chip ${e?"ok":""}">${X(e,"marco alcan\xE7ado","marcos alcan\xE7ados")}</span>
    </div>
    <p>${a.texto||"Quando uma a\xE7\xE3o for marcada como feita e aprovada, ela vira conquista."}</p>
    ${t&&d`<p class="small">A mais recente: ${t.titulo} (${h(t.fim)}).</p>`}
    <div class="acts gs-cq-a"><button type="button" class="b p" data-tab="gconquistas">Ver as conquistas</button></div>
  </section>`}function po(o){const a=q.planoAndamento(g.db,o||null,y(w())),e=a.total?Math.round(100*a.feito/a.total):0,t=a.dims.slice().sort((n,s)=>n.feito/n.total-s.feito/s.total)[0];return d`<section class="panel box gs-pl" aria-labelledby="gs-pl-t">
    <h3 class="sx c-mar" id="gs-pl-t">${D(A.alvo)}Plano de ação da gestão</h3>
    <p class="gs-pl-n"><b>${a.feito}</b> de ${a.total} ações do plano contempladas (${e}%)</p>
    <span class="medidor" role="img" aria-label="${d`${e}% das ações do plano contempladas`}"><i style="width:${e}%"></i></span>
    <p class="small">
      ${a.andamento+a.planejado>0&&d`${a.andamento+a.planejado} em andamento ou planejadas. `}${t&&d`Dimensão com menos: ${t.nome} (${t.feito} de ${t.total}).`}
    </p>
    <div class="acts gs-cq-a"><button type="button" class="b" data-tab="gplano">Ver o plano</button></div>
  </section>`}function mo(o){const a=o.orcamento,e=t=>B(t);return d`<section class="panel box gs-orc" aria-labelledby="gs-orc-t">
    <h3 class="sx c-ouro" id="gs-orc-t">${D(A.moeda)}Orçamento de ${a.ano}</h3>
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
  </section>`}function uo(o){if(o===void 0)return d`<div class="esq-l" aria-busy="true"><span></span><span></span><span></span></div>`;if(!o)return d`<p class="small">Os números da fazenda e do manejo aparecem aqui depois que o script 24 for rodado no banco.</p>`;const a=o.manejo||{},e=o.mudas||{},t=l=>(Math.round((+l||0)*10)/10).toLocaleString("pt-BR",{maximumFractionDigits:1}),n=[],s={L:"litros",kg:"kg",tonelada:"t",d\u00FAzia:"d\xFAzias",unidade:"unidades",cacho:"cachos"},m=l=>s[l]||l,u={};(o.producao||[]).forEach(l=>(u[l.tipo]=u[l.tipo]||[]).push(l)),Object.keys(u).forEach(l=>{const v=u[l].sort((b,G)=>(+G.qtd||0)-(+b.qtd||0)),f=v.filter(b=>+b.refeitorio).map(b=>`${t(b.refeitorio)} ${m(b.unidade)}`),c=v.filter(b=>+b.doacao).map(b=>`${t(b.doacao)} ${m(b.unidade)}`);n.push([l==="Colheita"?"Frutas e colheita":l,`${t(v[0].qtd)} ${m(v[0].unidade)}`,[v.length>1?"tamb\xE9m "+v.slice(1).map(b=>`${t(b.qtd)} ${m(b.unidade)}`).join(" e "):"",f.length?`no refeit\xF3rio: ${f.join(" e ")}`:"",c.length?`doados: ${c.join(" e ")}`:"",v.some(b=>+b.descarte)?`descartado ou perdido: ${v.filter(b=>+b.descarte).map(b=>`${t(b.descarte)} ${m(b.unidade)}`).join(" e ")}`:""].filter(Boolean).join(" \xB7 ")])}),(+e.semeadas||+e.doadas)&&n.push(["Mudas do viveiro",`${t(e.doadas)} doadas`,`${t(e.semeadas)} semeadas${+e.municipios?` \xB7 ${t(e.municipios)} ${+e.municipios==1?"munic\xEDpio":"munic\xEDpios"}`:""}`]);const p=l=>l.especie==="Abelha"||/apicultura/i.test(String(l.setor||"")),r=(o.plantel||[]).filter(l=>!p(l)).reduce((l,v)=>l+(+v.qtd||0),0),C=(o.plantel||[]).filter(p).reduce((l,v)=>l+(+v.qtd||0),0);return(r||C)&&n.push(["Rebanho hoje",`${t(r)} ${r===1?"animal":"animais"}${C?` e ${t(C)} ${C===1?"caixa":"caixas"} de abelha`:""}`,(o.plantel||[]).map(l=>`${l.setor}: ${t(l.qtd)}`).join(" \xB7 ")]),(+a.aplicacoes||+a.famacha||+a.opg||+a.cmt)&&n.push(["Sanidade do rebanho",`${t(a.aplicacoes)} ${+a.aplicacoes==1?"aplica\xE7\xE3o":"aplica\xE7\xF5es"}`,`${t(a.famacha)} ${+a.famacha==1?"avalia\xE7\xE3o":"avalia\xE7\xF5es"} FAMACHA \xB7 ${t(a.opg)} OPG \xB7 ${t(a.cmt)} CMT${+a.protocolos?` \xB7 ${t(a.protocolos)} ${+a.protocolos==1?"protocolo aprovado":"protocolos aprovados"}`:""}`]),+a.atividades&&n.push(["Forma\xE7\xE3o e extens\xE3o",`${t(a.atividades)} ${+a.atividades==1?"atividade":"atividades"}`,`${t(a.publico)} ${+a.publico==1?"participa\xE7\xE3o":"participa\xE7\xF5es"}${+a.estudantes?` \xB7 ${t(a.estudantes)} ${+a.estudantes==1?"estudante":"estudantes"}`:""}${+a.agricultores?` \xB7 ${t(a.agricultores)} ${+a.agricultores==1?"agricultor":"agricultores"}`:""}${+a.mulheres?` \xB7 ${t(a.mulheres)} ${+a.mulheres==1?"mulher":"mulheres"}`:""}`]),n.length?d`<ul class="hj-l gs-cn">
          ${n.map(l=>d`<li>
                <span><b>${l[0]}</b><small>${l[2]}</small></span
                ><span class="gs-cn-v">${l[1]}</span>
              </li>`)}
        </ul>
        <p class="small">
          Desde ${h(na.GESTAO.CICLO.ini)}, como a Fazenda-escola e o projeto de manejo registraram: os mesmos números das abas Produção,
          Viveiro e do projeto, no mesmo período. Não é preciso lançar de novo.
        </p>`:d`<p class="small">Ainda não há produção nem manejo registrados no sistema.</p>`}function go(){const o=q.resumoGestao(g.db,y(w())),a=g.gNumCampus;a===void 0&&la();const e=a?q.balancoCarbono(a,g.db.numeros_gestao||[],y(w())):null,t=o.feito+o.andamento+o.planejado,n=t?100*o.feito/t:0,s=o.eixos.filter(l=>l.feito+l.andamento+l.planejado>0).length,m=a&&a.mudas||{},u=t?["",`${o.feito} de ${t} lan\xE7adas`]:["","Nada aprovado ainda"],p=l=>{const v=l.feito+l.andamento+l.planejado,f=c=>v?Math.round(c/v*100):0;return d`<li class="gs-er">
      <span class="gs-er-n">${D(_a[l.ic]||"")}<b>${l.nome}</b></span>
      <span class="gs-bar" role="img" aria-label="${d`${l.feito} feitas, ${l.andamento} em andamento, ${l.planejado} planejadas`}"
        ><i class="gs-b1" style="width:${f(l.feito)}%"></i><i class="gs-b2" style="width:${f(l.andamento)}%"></i
        ><i class="gs-b3" style="width:${f(l.planejado)}%"></i
      ></span>
      <span class="gs-er-q"
        >${v?d`${l.feito} de ${v} ${v===1?"feita":"feitas"}`:"nenhuma ainda"}${l.atrasado>0?d` · <span class="chip bad">${l.atrasado} com prazo vencido</span>`:""}</span
      >
    </li>`},r=o.porMes.slice(-12),C=r.length?d`<div class="gs-tmw" role="region" aria-label="Custo e arrecadação por mês" tabindex="0">
          <table class="gs-tm" data-semcartao>
            <thead>
              <tr>
                <th>Mês</th>
                <th class="n">Custo</th>
                <th class="n">Arrecadação</th>
              </tr>
            </thead>
            <tbody>
              ${r.slice().reverse().map(l=>d`<tr>
                      <td>${H(l.mes)}</td>
                      <td class="n">${B(l.custo)}</td>
                      <td class="n">${B(l.receita)}</td>
                    </tr>`)}
            </tbody>
          </table>
        </div>
        <p class="small">No ciclo: custo ${B(o.custoMeses)} · arrecadação ${B(o.receitaMeses)}</p>`:d`<p class="small">Nenhum número do mês aprovado ainda. Lance em “Números do mês”.</p>`;return d`${io(o)}
      ${g.api&&g.api.semGestao&&d`<div class="banner">
        <span><b>Falta o script 19 no banco.</b> Rode <code>19_gestao_do_campus.sql</code> no SQL Editor do Supabase.</span>
      </div>`}
      ${ro(o,e)}
      <section class="dx-topo panel gs-dx gs-dx-p" aria-label="Indicadores da gestão">
        <div class="dx-exec">
          <span class="dx-rot">Ações lançadas já concluídas</span>
          <div class="dx-exec-num"><b>${Math.round(n)}%</b></div>
          <div><span class="chip ${u[0]}">${u[1]}</span></div>
          <div class="medidor" role="img" aria-label="${d`Concluídas ${Math.round(n)}%, tempo do ciclo ${o.ciclo.pct}%`}">
            <i class="${u[0]}" style="width:${Math.min(100,n)}%"></i><b style="left:${o.ciclo.pct}%"></b>
          </div>
          <p class="dx-exec-sub">
            <span><b>${o.feito}</b> de ${t} ações aprovadas</span><span>Tempo do ciclo: <b>${o.ciclo.pct}%</b></span>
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
          ${z(100*s/o.eixos.length,s,` / ${o.eixos.length}`,"eixos com a\xE7\xE3o lan\xE7ada",`${o.andamento} em andamento \xB7 ${o.planejado} ${o.planejado===1?"planejada":"planejadas"}`,"gacoes")}
          ${z(o.custoAcoes?Math.min(100,100*o.economia/o.custoAcoes):0,J(o.economia),"","de economia por ano estimada (informada pelos setores) nas a\xE7\xF5es aprovadas",`${J(o.economiaFeita)} com as j\xE1 conclu\xEDdas \xB7 custo informado ${J(o.custoAcoes)}`,"gacoes")}
          ${z(o.custoMeses?100*o.receitaMeses/o.custoMeses:0,J(o.receitaMeses),"","de arrecada\xE7\xE3o pr\xF3pria no ciclo",`custo de manuten\xE7\xE3o ${J(o.custoMeses)}`,"gnumeros")}
          ${z(+m.semeadas?100*(+m.doadas||0)/+m.semeadas:0,(+m.doadas||0).toLocaleString("pt-BR"),"","mudas doadas pelo viveiro",`${(+m.municipios||0).toLocaleString("pt-BR")} munic\xEDpios \xB7 ${(+m.semeadas||0).toLocaleString("pt-BR")} semeadas`)}
        </div>
      </section>
      ${co(a)}
      <div class="two">${po(a)} ${mo(o)}</div>
      ${lo(a)}
      <div class="two">
        <section class="panel box" aria-labelledby="gs-cn-t">
          <h3 class="sx c-azul" id="gs-cn-t">${D(A.casa)}O campus em números</h3>
          ${uo(a)}
        </section>
        ${vo(a)}
      </div>
      <details class="dx-mais" id="gs-mais" ${g.gsMais?" open":""}>
        <summary>
          <span class="dx-mais-i" aria-hidden="true">${D(A.grafico)}</span
          ><span class="dx-mais-t"
            ><b>Eixos e custos em detalhe</b
            ><small>Quanto cada eixo da gestão já fez, ação por ação, e o custo e a arrecadação do campus mês a mês.</small></span
          ><span class="dx-mais-v" aria-hidden="true"
            ><span class="dx-mais-a">Ver os eixos e custos</span><span class="dx-mais-f">Esconder</span></span
          >
        </summary>
        <div class="two">
          <section class="panel box">
            <h3 class="sx c-mar">${D(A.alvo)}Por eixo</h3>
            <p class="gs-leg">
              <span><i class="gs-b1"></i> feitas</span><span><i class="gs-b2"></i> em andamento</span
              ><span><i class="gs-b3"></i> planejadas</span>
            </p>
            <ul class="gs-ers">
              ${o.eixos.map(p)}
            </ul>
          </section>
          <section class="panel box">
            <h3 class="sx c-terra2">${D(A.grafico)}Custo e arrecadação por mês</h3>
            ${C}
          </section>
        </div>
      </details> `}var K=o=>(o>=100?Math.round(o):Math.round(o*10)/10).toLocaleString("pt-BR"),ia=(o,a,e)=>e(o)===e(a)?e(o):`${e(o)} a ${e(a)}`,ra=o=>Math.round(o).toLocaleString("pt-BR");function vo(o){const a=d`<h3 class="sx c-verde" id="gs-co2-t">${D(A.nuvem)}Balanço de carbono (estimativa)</h3>`;if(o===void 0)return d`<section class="panel box gs-co2">
      ${a}
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;if(!o)return d`<section class="panel box gs-co2" aria-labelledby="gs-co2-t">
      ${a}
      <p class="small">Aparece aqui depois que o script 22 for rodado no banco.</p>
    </section>`;const e=q.balancoCarbono(o,g.db.numeros_gestao||[],y(w())),t=na.CARBONO,n=e.rebanho.filter(u=>u.t>0).map(u=>[`Rebanho: ${u.setor}`,`${ra(u.qtd)} ${u.qtd===1?"animal":"animais"} \xB7 metano da digest\xE3o`,u.t]).concat(e.consumos.filter(u=>u.meses>0).map(u=>[u.indicador.replace(/ \(.*\)$/,""),`${ra(u.quantidadeAno)} ${u.unidade} por ano${u.meses<12?` (m\xE9dia de ${u.meses} ${u.meses===1?"m\xEAs":"meses"})`:""}`,u.t])),s=`de ${Math.round(e.sob[0]*100)}% a ${Math.round(e.sob[e.sob.length-1]*100)}% vingando`,m=e.emite<=0?d`<p class="gs-co2-v">Ainda sem dados: o rebanho vem da Fazenda-escola e os consumos de “Números do mês”.</p>`:e.semConsumo?d`<p class="gs-co2-v">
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
                <b>${ia(e.faltaMin,e.faltaMax,K)} t de CO₂e por ano</b>: plantar no campus
                <b>${ia(e.mudasMin,e.mudasMax,ra)} mudas de árvore</b> fecharia a conta.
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
          ><small>${ra(e.arvoresCampus)} ${e.arvoresCampus===1?"muda":"mudas"} · ${s}</small></span
        ><span class="gs-cn-v">${ia(e.capCampus[0],e.capCampus[1],K)} t</span>
      </li>
      <li>
        <span
          ><b>Captura das mudas de árvore doadas para plantio</b
          ><small>${ra(e.arvoresDoadas)} ${e.arvoresDoadas===1?"muda doada":"mudas doadas"} · ${s}</small></span
        ><span class="gs-cn-v">${ia(e.capDoadas[0],e.capDoadas[1],K)} t</span>
      </li>
      <li class="gs-co2-tot">
        <span><b>Captura por ano</b></span
        ><span class="gs-cn-v">${ia(e.capMin,e.capMax,K)} t</span>
      </li>
    </ul>
    <details class="dx-como gs-co2-d">
      <summary>Como a conta é feita</summary>
      <p>
        Em toneladas de CO₂ equivalente por ano. Rebanho: animais ativos × metano da digestão por cabeça (IPCC 2019: vaca
        ${t.ENTERICA.Bovino} kg, demais bovinos ${t.ENTERICA_DEMAIS.Bovino} kg, caprino e ovino ${t.ENTERICA.Caprino} kg, suíno ${t.ENTERICA.Su\u00EDno} kg) × ${t.GWP_CH4}. Energia: kWh ×
        ${String(t.CONSUMO["Energia consumida (kWh)"]).replace(".",",")} kg (fator médio da rede, MCTI, 2023); diesel
        ${String(t.CONSUMO["Diesel consumido (litros)"]).replace(".",",")} kg e gasolina
        ${String(t.CONSUMO["Gasolina consumida (litros)"]).replace(".",",")} kg por litro (só a parte fóssil); gás
        ${String(t.CONSUMO["G\xE1s de cozinha (kg)"]).replace(".",",")} kg por kg. Captura: as mudas de árvore plantadas no campus e as doadas
        para plantio fora dele (arborização, recuperação de área, mata ciliar, pomar, paisagismo; a doação em feira, para educação ambiental
        ou "outro" não entra, porque não diz onde a muda foi plantada), com o CO₂ da espécie em 20 anos ÷ 20. As doadas são plantadas e
        cuidadas por quem recebeu: entram na conta como contribuição do viveiro, e quem recebeu pode contá-las também. Palmeira só entra com o
        valor de CO₂ no cadastro da espécie. Fora da conta: o esterco (em suínos e aves é a maior parte da emissão), adubo, árvores que
        já existiam e o solo. É estimativa com fatores públicos, não inventário certificado nem crédito de
        carbono.
      </p>
    </details>
  </section>`}function la(){g.gBuscando||(g.gBuscando=!0,g.api.numerosCampus().catch(()=>null).then(o=>{g.gBuscando=!1,o&&o.ciclo&&o.ciclo.ini&&o.ciclo.fim&&Object.assign(na.GESTAO.CICLO,o.ciclo),g.mudar({gNumCampus:o?q.ajustarNumerosCampus(o):null})}))}function $o(){const o=na.GESTAO.CICLO;return d`<div class="hs-sec" id="hs-ciclo">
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
  </div>`}var bo=()=>g.eu&&g.eu.orgao?"setor:"+g.eu.orgao:"",fo=()=>xa("acoes_gestao",null,bo()),ho=()=>xa("numeros_gestao");function Co(){const o=[].concat((g.db.acoes_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["acoes_gestao",n])).concat((g.db.numeros_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["numeros_gestao",n])),a=n=>(g.db.pessoas.find(s=>s.id===n)||{}).nome||"",e=g.gapMais||100,t=([n,s])=>{const m=n==="acoes_gestao",u=m?[s.setor,s.custo>0?`custo ${B(s.custo)}`:"",s.economia>0?`economia ${B(s.economia)} por ano`:"",+s.pessoas>0?`${s.pessoas} pessoas`:""]:[s.setor,s.fonte?`fonte: ${s.fonte}`:""],p=q.tipoIndicador(s.indicador)==="consumo"?`${(+s.valor||0).toLocaleString("pt-BR",{maximumFractionDigits:2})} ${q.unidadeIndicador(s.indicador)}`:B(s.valor),r=m?s.titulo:`${s.indicador}: ${p}`,C=m?[]:(g.db.numeros_gestao||[]).filter(l=>l.id!==s.id&&l.mes===s.mes&&l.indicador===s.indicador&&(l.setor||"")!==(s.setor||""));return d`<li class="at-item gs-ap" data-id="${s.id}">
      <div class="at-txt">
        <span class="at-tag">${m?d`${q.eixosDe(s).join(", ")} · ${s.situacao}`:d`Número do mês · ${H(s.mes)}`}</span>
        <b>${m?s.titulo:d`${s.indicador}: ${p}`}</b>
        <span class="small"
          >Lançado por ${a(s.criado_por)||"um setor"}${u.filter(Boolean).length?" \xB7 "+u.filter(Boolean).join(" \xB7 "):""}</span
        >
        ${s.descricao&&d`<span class="small">${s.descricao}</span>`}
        ${s.motivo&&d`<span class="small">Corrigido depois de devolvido. Motivo da devolução: ${s.motivo}</span>`}
        ${C.length>0&&d`<span class="small"
          >Também lançado neste mês: ${C.map(l=>(l.setor||"Campus")+" ("+(q.tipoIndicador(l.indicador)==="consumo"?(+l.valor||0).toLocaleString("pt-BR")+" "+q.unidadeIndicador(l.indicador):B(l.valor))+")").join(", ")}. O painel soma os setores: confira que não é a mesma conta.</span
        >`}
        ${s.evidencia&&D(Pa(s.evidencia,"Ver a evid\xEAncia","small"))}
      </div>
      <div class="at-prazo">
        ${m&&s.fim?d`${h(s.fim)}<small>${s.situacao==="Feito"?"pronto em":"prazo"}</small>`:m?d`<span class="at-sem">sem prazo</span>`:""}
      </div>
      <div class="gs-mot" hidden>
        <label for="${"gmot-"+s.id}">Motivo da devolução (o setor vê)</label
        ><textarea id="${"gmot-"+s.id}" rows="2" data-voz-ok placeholder="Ex.: falta a data em que ficou pronto"></textarea>
        <p class="small">Escreva o motivo e toque em “Devolver” de novo.</p>
      </div>
      <div class="at-acao gs-apb">
        <label class="b gs-selb"
          ><input
            type="checkbox"
            data-gsel="${n+":"+s.id}"
            aria-label="${"Selecionar: "+r}"
            ${(g.gsel||new Set).has(n+":"+s.id)?D("checked"):""}
          />Selecionar</label
        ><button type="button" class="b" data-gdevolver="${n+":"+s.id}" aria-label="${"Devolver: "+r}">Devolver</button
        ><button type="button" class="b p" data-gaprovar="${n+":"+s.id}" aria-label="${"Aprovar: "+r}">Aprovar</button>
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
              ${o.slice(0,e).map(t)}
            </ul>
            ${o.length>e&&d`<p class="ag-mais">
              <button type="button" class="b s" data-gapmais>
                Mostrar mais ${Math.min(100,o.length-e)}
                <span class="small">(faltam ${(o.length-e).toLocaleString("pt-BR")} de ${o.length.toLocaleString("pt-BR")})</span>
              </button>
            </p>`}
          </section>`:d`<div class="panel">
            <div class="vazio">
              ${D(A.passos)}<b>Nada esperando aprovação</b>
              <p>Quando um setor lançar uma ação ou um número do mês, ele aparece aqui.</p>
            </div>
          </div>`}`}async function qo(o){if(!q.direcao(g.eu))return;if(!o.length)return F("Marque \u201CSelecionar\u201D nos lan\xE7amentos que quer aprovar.");let a=0,e=0,t="";for(const m of o){const[u,p]=String(m).split(":"),r=(g.db[u]||[]).find(f=>f.id===p);if(!r||r.aprovacao!=="Enviado"){e++;continue}F(`Aprovando ${a+1} de ${o.length}\u2026`);const C=Object.assign({},r,{aprovacao:"Aprovado",motivo:null}),l=q.validar(g.db,u,C,r,g.eu);if(l){t=t||l;continue}const v=await Ga(u,C,r);v.ok?a++:t=t||v.msg||"N\xE3o foi poss\xEDvel gravar."}g.gsel&&o.forEach(m=>g.gsel.delete(m));const n=o.length-a-e;if(!a&&!n)return F("Os marcados j\xE1 tinham sido decididos: a lista foi atualizada."),ta(),Ea(0);const s=da().length-n;F((a?`${a} ${a===1?"aprovado":"aprovados"}: j\xE1 ${a===1?"conta":"contam"} no painel.`:"Nenhum aprovado.")+(n>0?` ${n} ${n===1?"ficou":"ficaram"} na lista: ${t||"o servidor n\xE3o respondeu; tente de novo."}`:"")+(s>0?` ${s.toLocaleString("pt-BR")} ${s===1?"continua esperando":"continuam esperando"} (n\xE3o ${s===1?"estava marcado":"estavam marcados"}).`:"")),ta(),Ea(0)}var ka=()=>{const o=new Set(g.gsel||[]);return document.querySelectorAll("#view [data-gsel]").forEach(a=>a.checked?o.add(a.dataset.gsel):o.delete(a.dataset.gsel)),[...o]},So=()=>{const o=new Set(da());return ka().filter(a=>o.has(a))};function Ao(){const o=da(),a=g.gsel||new Set,e=o.length>0&&o.every(t=>a.has(t));g.gsel=e?new Set:new Set(o),document.querySelectorAll("#view [data-gsel]").forEach(t=>t.checked=g.gsel.has(t.dataset.gsel)),za()}function za(){const o=So().length,a=da().length,e=document.querySelector("#gs-marcados"),t=document.querySelector("#view [data-gselall] .gs-t");e&&(e.textContent=o?`${o.toLocaleString("pt-BR")} de ${a.toLocaleString("pt-BR")} marcados.`:""),t&&(t.textContent=a&&o===a?"Desmarcar todos":`Selecionar todos (${a.toLocaleString("pt-BR")})`)}document.addEventListener("change",o=>{const a=o.target&&o.target.closest&&o.target.closest("#view [data-gsel]");a&&(g.gsel=g.gsel||new Set,a.checked?g.gsel.add(a.dataset.gsel):g.gsel.delete(a.dataset.gsel),za())});var da=()=>["acoes_gestao","numeros_gestao"].flatMap(o=>(g.db[o]||[]).filter(a=>a.aprovacao==="Enviado").map(a=>o+":"+a.id)),ya=new Set;async function jo(o,a){if(!ya.has(o)){ya.add(o);try{return await xo(o,a)}finally{ya.delete(o)}}}async function xo(o,a){const[e,t]=String(o).split(":"),n=(g.db[e]||[]).find(f=>f.id===t);if(!n||!q.direcao(g.eu))return;const s=document.getElementById("gmot-"+t),m=s&&s.closest(".gs-mot"),u=s&&s.value||"";if(!a&&!u.trim()){if(m&&m.hidden){m.hidden=!1,s.focus();return}if(s){let f=m&&m.querySelector(".gs-mot-err");m&&!f&&(f=document.createElement("p"),f.className="err gs-mot-err",f.id="gmot-err-"+t,m.appendChild(f)),f&&(f.textContent="Escreva o motivo para devolver: o setor l\xEA e corrige.",s.setAttribute("aria-describedby",f.id)),s.setAttribute("aria-invalid","true"),s.focus()}F("Para devolver, escreva o motivo (o setor v\xEA).");return}const p=Object.assign({},n,{aprovacao:a?"Aprovado":"Devolvido",motivo:a?null:u.trim()}),r=q.validar(g.db,e,p,n,g.eu);if(r)return F(r);const C=await Ga(e,p,n);if(!C.ok)return F(C.msg||"N\xE3o foi poss\xEDvel gravar.");F(a?"Aprovado: j\xE1 conta no painel.":"Devolvido ao setor, com o motivo.");const l=[...document.querySelectorAll("#view .gs-ap")],v=l.findIndex(f=>f.dataset.id===t);ta(),Ea(v)}function Ea(o){const a=[...document.querySelectorAll("#view .gs-ap")],e=a[Math.min(Math.max(o,0),a.length-1)],t=e&&e.querySelector("button"),n=document.querySelector("#view h1, #view h2"),s=t||n;s&&(t||s.setAttribute("tabindex","-1"),s.focus({preventScroll:!1}))}var yo=()=>{const o=(g.db.pessoas||[]).filter(e=>q.DO_PROJETO.includes(e.perfil)&&q.CAMPUS.includes(e.campus)&&e.ativo!==!1),a=o.length>0&&d`<section class="panel box g-pr" aria-labelledby="g-pr-t">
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
    </section>`;return d`${xa("pessoas",e=>q.CAMPUS.includes(e.perfil))}${a}${q.direcao(g.eu)?d`${$o()}${to()}`:""}`},$a=window.SQC=window.SQC||{},{html:x,cru:Q}=$a.html,Ia=$a.dados,ba=$a.regras,Z=$a.estado,L=o=>Math.round(+o||0).toLocaleString("pt-BR"),fa=(o,a,e)=>`${L(o)} ${Math.round(o)===1?a:e}`,Oa=o=>o.un==="R$"?`R$\xA0${L(o.v)}`:L(o.v);function ha(o,a,e){const t=ba.MARCOS.find(m=>m[0]===a),n=o.num[a]||0,s=t[3].find(m=>n<m);return z(s?100*n/s:100,L(n),s?` / ${L(s)}`:"",e,s?`pr\xF3ximo marco: ${L(s)}`:"todos os marcos alcan\xE7ados","gacoes")}function Da(o,a){const e=o.filter(Boolean);return e.length?x`<ul class="hj-l gs-cn">
        ${e.map(t=>x`<li>
              <span><b>${t[0]}</b>${t[2]&&x`<small>${t[2]}</small>`}</span><span class="gs-cn-v">${t[1]}</span>
            </li>`)}
      </ul>`:x`<p class="small">${a}</p>`}function Eo(){const o=Z.gNumCampus;o===void 0&&la();const a=ba.conquistasGestao(Z.db,o||{},y(w())),e=Object.fromEntries(a.destaques.map(r=>[r.k,r])),t=(r,C)=>e[r]&&[C||e[r].rot,Oa(e[r]),e[r].sub],n=a.marcos.filter(r=>r.feito).reduce((r,C)=>r+(C.de||1),0),s=x`<div class="head dx-cab gs-cab">
    <div>
      <h2>Conquistas</h2>
      <p>O que a gestão do campus já entregou desde ${h(Ia.GESTAO.CICLO.ini)}</p>
    </div>
    <div class="acts">
      ${a.texto&&x`<button type="button" class="b" data-gcopiar>Copiar o resumo para divulgar</button>`}
      <button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button>
    </div>
  </div>`;if(!a.destaques.length&&!a.linha.length)return x`${s}
        <section class="panel box">
          <h2 class="sx c-ouro">${Q(A.bandeira)}Ainda não há conquistas</h2>
          <p>
            Quando uma ação for marcada como feita em Ações e aprovada pela Direção-Geral, ela aparece aqui — e também as entregas, os
            eventos, as capacitações e os números da fazenda.
          </p>
        </section>`;const m=(Z.agAb||{}).gq||{},u=r=>x`<li>
      <span
        ><b>${r.titulo}</b
        ><small
          >${ba.eixosDe(r).join(", ")} · pronto em
          ${h(r.fim)}${r.setor?x` · ${r.setor}`:""}${+r.pessoas>0?x` · ${fa(r.pessoas,"pessoa","pessoas")}`:""}${+r.economia>0?x` · economia de R$\u00a0${L(r.economia)} por ano`:""}</small
        ></span
      ><span class="gq-a"
        >${r.evidencia&&Q(Pa(r.evidencia,x`${Q('Evid\xEAncia<span class="so"> de ')}${r.titulo}${Q(" (abre em outra aba)</span>")}`,"b"))}${(Z.db.fotos_gestao||[]).some(C=>C.acao===r.id)&&x`<button type="button" class="b" data-gfotos="${r.id}">Fotos<span class="so"> de ${r.titulo}</span></button>`}<button
          type="button"
          class="b"
          data-edit="acoes_gestao:${r.id}"
        >
          Abrir<span class="so"> ${r.titulo}</span>
        </button></span
      >
    </li>`,p=(r,C)=>{const l=r.mes in m?m[r.mes]:!1,v=r.itens.reduce((f,c)=>f+(+c.pessoas>0?+c.pessoas:0),0);return x`<details class="ag-g" data-agm="gq" data-agk="${r.mes}" ${Q(l?"open":"")}>
      <summary>
        <span class="ag-n"
          ><b>${H(r.mes+"-01")}</b><span class="ag-q">${fa(r.itens.length,"conquista","conquistas")}</span></span
        ><span class="ag-v">${v?fa(v,"pessoa","pessoas"):""}</span>
      </summary>
      ${l&&x`<ul class="hj-l gq-l">
        ${r.itens.map(u)}
      </ul>`}
    </details>`};return x`${s}
      <section class="dx-topo panel gs-dx gs-dx-c" aria-label="Conquistas em números">
        <div class="dx-exec">
          <span class="dx-rot">Ações concluídas</span>
          <div class="dx-exec-num"><b>${L(a.num.acoes)}</b></div>
          <div><span class="chip ${n?"ok":""}">${fa(n,"marco alcan\xE7ado","marcos alcan\xE7ados")}</span></div>
          <p class="small gq-txt">${a.texto}</p>
        </div>
        <div class="dx-kpis">
          ${ha(a,"entregas","entregas")} ${ha(a,"parcerias","parcerias firmadas")}
          ${ha(a,"eventos","eventos e feiras")} ${ha(a,"capacitados","pessoas capacitadas")}
        </div>
      </section>
      <div class="two">
        <section class="panel box" aria-labelledby="gq-p-t">
          <h2 class="sx c-roxo" id="gq-p-t">${Q(A.gente)}Pessoas</h2>
          ${Da([t("servidores"),t("capacitados"),e.terceirizados&&["A\xE7\xF5es com os terceirizados",L(e.terceirizados.v),e.terceirizados.sub],t("eventos","Eventos e feiras"),t("publico")],"Servidores novos, capacita\xE7\xF5es, a\xE7\xF5es com os terceirizados e eventos aparecem aqui quando forem feitos e aprovados.")}
        </section>
        <section class="panel box" aria-labelledby="gq-c-t">
          <h2 class="sx c-azul" id="gq-c-t">${Q(A.casa)}Campus, fazenda e comunidade</h2>
          ${Da([t("entregas"),t("parcerias"),t("mudas"),t("refeitorio"),t("economia")],"Entregas, parcerias e os n\xFAmeros da fazenda aparecem aqui quando houver.")}
          <p class="small">
            Os números da fazenda, do viveiro e do projeto de manejo são os mesmos das abas deles, desde ${h(Ia.GESTAO.CICLO.ini)}.
          </p>
        </section>
      </div>
      <section class="panel box" aria-labelledby="gq-l-t">
        <h2 class="sx c-mar" id="gq-l-t">${Q(A.cal)}Linha do tempo</h2>
        ${a.linha.length?x`<div class="ag-l gq-lt">${a.linha.map(p)}</div>`:x`<p class="small">Nenhuma ação da gestão marcada como feita e aprovada ainda.</p>`}
      </section>
      <details class="panel dx-mais gq-mais">
        <summary>Todos os marcos</summary>
        <p class="small">De cada assunto, o maior marco alcançado e o próximo a alcançar.</p>
        ${Da(a.marcos.map(r=>[r.titulo,r.feito?"alcan\xE7ado":`${r.meta-r.atual===1?"falta":"faltam"} ${L(r.meta-r.atual)}`,r.feito?r.de>1?`${r.de} marcos neste assunto`:"":`${L(r.atual)} de ${L(r.meta)}`]),"")}
      </details>`}async function Oo(){const o=ba.conquistasGestao(Z.db,Z.gNumCampus||{},y(w())),a={"A\xE7\xF5es conclu\xEDdas":"a\xE7\xE3o conclu\xEDda",Entregas:"entrega","Parcerias firmadas":"parceria firmada","Eventos e feiras":"evento ou feira","Pessoas capacitadas":"pessoa capacitada","A\xE7\xF5es com os terceirizados":"a\xE7\xE3o com os terceirizados","Servidores novos":"servidor novo","Participa\xE7\xF5es em eventos e forma\xE7\xF5es":"participa\xE7\xE3o em eventos e forma\xE7\xF5es","Mudas doadas":"muda doada","Litros de leite no refeit\xF3rio":"litro de leite no refeit\xF3rio"},e=n=>n.un==="R$"?`\u2022 ${n.rot}: ${Oa(n)}`:`\u2022 ${Oa(n)} ${+n.v==1&&a[n.rot]?a[n.rot]:n.rot.toLowerCase()}${n.un?" "+n.un:""}`,t=[o.texto,"",...o.destaques.map(n=>e(n)+(n.sub?` (${n.sub})`:""))].join(`
`);try{await navigator.clipboard.writeText(t),F("Resumo copiado. Cole onde quiser divulgar.")}catch{F("N\xE3o foi poss\xEDvel copiar neste navegador. Selecione o texto do resumo e copie.")}}var Ca=window.SQC=window.SQC||{},{html:j,cru:aa}=Ca.html,Do=Ca.dados,Ta=Ca.regras,Y=Ca.estado,Ba={EN:"c-azul",PE:"c-roxo",EX:"c-verde",GE:"c-mar",AE:"c-terra",CI:"c-ouro",IN:"c-terra2",RH:"c-oliva"},Mo={feito:["ok","Contemplada"],andamento:["f","Em andamento"],planejado:["","Planejada"],relacionado:["info","S\xF3 registro relacionado"],"":["sem-reg","Ainda sem registro"]},_=o=>Math.round(+o||0).toLocaleString("pt-BR"),qa=(o,a,e)=>`${_(o)} ${Math.round(o)===1?a:e}`,Qa=o=>String(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();function wo(o){const a=[];return o.acoes.slice().sort((e,t)=>String(t.fim||t.inicio||"").localeCompare(String(e.fim||e.inicio||""))).forEach(e=>a.push(j`<li>
          <span
            ><b>${e.titulo}</b
            ><small
              >Ação da gestão · ${e.situacao}${e.fim?j` · ${e.situacao==="Feito"?"pronta em":"prazo"} ${h(e.fim)}`:""}</small
            ></span
          ><button type="button" class="b" data-edit="acoes_gestao:${e.id}">Abrir<span class="so"> ${e.titulo}</span></button>
        </li>`)),o.outros.forEach(e=>a.push(j`<li>
        <span
          ><b>${e.un?e.un.join(" \xB7 "):e.n?qa(e.n,"registro","registros"):_(e.q)}</b
          ><small>${e.rot}${!e.un&&e.n&&e.q?j` · ${_(e.q)} no total`:""}</small></span
        >
      </li>`)),o.numeros&&a.push(j`<li>
        <span><b>${qa(o.numeros,"lan\xE7amento","lan\xE7amentos")}</b><small>Números do mês</small></span>
      </li>`),a}function Ro(){const o=Y.gNumCampus;o===void 0&&la();const a=Ta.planoAndamento(Y.db,o||null,y(w())),e=a.total?Math.round(100*a.feito/a.total):0,t=(Y.db.acoes_gestao||[]).filter(c=>c.aprovacao==="Aprovado"),n=t.filter(c=>Ta.planoDe("acoes_gestao",c).length).length,s=(Y.agF||{}).gpl||"",m=Qa((Y.agQ||{}).gpl||"").trim(),u=(Y.agAb||{}).gpl||{},p=c=>(!s||(s==="sem"?!c.estado:s==="feito"?c.estado==="feito":s==="rel"?c.estado==="relacionado":c.estado==="andamento"||c.estado==="planejado"))&&(!m||Qa(c.cod+" "+c.texto+" "+c.acoes.map(b=>b.titulo).join(" ")).includes(m)),r=j`<div class="head dx-cab gs-cab">
    <div>
      <h2>Plano de ação</h2>
      <p>
        As ${_(a.total)} ações do plano de ação da gestão 2024–2028, por dimensão, com o que já foi feito para cada uma desde
        ${h(Do.GESTAO.CICLO.ini)}
      </p>
    </div>
    <div class="acts"><button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button></div>
  </div>`,C=c=>j`<li class="pl-d ${Ba[c.pre]||""}">
      <span class="pl-dn">${aa(A[c.ic]||"")}<b>${c.nome}</b></span>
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
    </li>`,l=c=>{const b=Mo[c.estado],G=wo(c);return j`<li class="pl-i">
      <div class="pl-it">
        <span class="pl-c">${c.cod}</span>
        <p>${c.texto}</p>
        <span class="chip ${b[0]}">${b[1]}</span>
      </div>
      ${G.length>0&&j`<ul class="hj-l gs-cn pl-o">
        ${G}
      </ul>`}
    </li>`},v=(c,b)=>{const G=c.itens.filter(p);if(!G.length)return"";const oa=m||s?!0:c.pre in u?u[c.pre]:!1;return j`<details class="ag-g pl-g ${Ba[c.pre]||""}" data-agm="gpl" data-agk="${c.pre}" ${aa(oa?"open":"")}>
      <summary>
        <span class="ag-n">${aa(A[c.ic]||"")}<b>${c.nome}</b><span class="ag-q">${qa(c.total,"a\xE7\xE3o","a\xE7\xF5es")}</span></span
        ><span class="ag-v"
          ><span class="chip ${c.feito?"ok":""}">${c.feito} ${c.feito===1?"contemplada":"contempladas"}</span></span
        >
      </summary>
      ${oa&&j`<ul class="pl-l">
        ${G.map(l)}
      </ul>`}
    </details>`},f=a.dims.map(v).filter(Boolean);return j`${r}
      <section class="dx-topo panel gs-dx gs-dx-p pl-topo" aria-label="Plano de ação em números">
        <div class="dx-exec">
          <span class="dx-rot">Ações do plano contempladas</span>
          <div class="dx-exec-num"><b>${e}%</b></div>
          <div><span class="chip ${a.feito?"ok":""}">${a.feito} de ${a.total}</span></div>
          <p class="small gq-txt">
            Contemplada: tem ação da gestão concluída e aprovada. O que foi registrado pelo projeto de manejo, pela fazenda ou nos números do mês aparece como registro relacionado, à parte: mostra o assunto, mas não comprova o cumprimento.
            ${a.andamento+a.planejado>0&&j`${qa(a.andamento+a.planejado,"outra est\xE1","outras est\xE3o")} em andamento ou
            planejada${a.andamento+a.planejado===1?"":"s"}.`}
          </p>
        </div>
        <div class="dx-kpis">
          ${z(e,_(a.feito),` / ${_(a.total)}`,"itens do plano contemplados",`por a\xE7\xE3o da gest\xE3o feita e aprovada \xB7 ${_(a.relacionado)} s\xF3 com registro relacionado \xB7 ${_(a.total-a.feito-a.andamento-a.planejado-a.relacionado)} sem nada`)}
          ${z(a.total?100*(a.andamento+a.planejado)/a.total:0,_(a.andamento+a.planejado),"","em andamento ou planejadas","nas a\xE7\xF5es da gest\xE3o aprovadas","gacoes")}
          ${z(a.dims.length?100*a.dims.filter(c=>c.feito).length/a.dims.length:0,_(a.dims.filter(c=>c.feito).length),` / ${a.dims.length}`,"dimens\xF5es com a\xE7\xE3o contemplada",a.dims.some(c=>!c.feito)?"faltam: "+a.dims.filter(c=>!c.feito).map(c=>c.nome).join(", "):"todas as dimens\xF5es t\xEAm a\xE7\xE3o")}
          ${z(t.length?100*n/t.length:0,_(n),` / ${_(t.length)}`,"a\xE7\xF5es da gest\xE3o ligadas ao plano",t.length?"das aprovadas em A\xE7\xF5es":"nenhuma a\xE7\xE3o aprovada ainda","gacoes")}
        </div>
      </section>
      <section class="panel box" aria-labelledby="pl-d-t">
        <h2 class="sx c-mar" id="pl-d-t">${aa(A.alvo)}Por dimensão</h2>
        <ul class="pl-ds">
          ${a.dims.map(C)}
        </ul>
        <p class="small pl-leg">
          Na cor de cada dimensão: <span class="pl-lg1" aria-hidden="true"></span> parte cheia, contemplada;
          <span class="pl-lg2" aria-hidden="true"></span> parte clara, em andamento ou planejada
        </p>
      </section>
      <section class="panel box" aria-labelledby="pl-l-t">
        <h2 class="sx c-azul" id="pl-l-t">${aa(A.lupa)}Ações do plano</h2>
        <div class="ag-f pl-f">
          <div class="fld">
            <label for="pl-sit">Situação</label>
            <select id="pl-sit" data-agf="gpl">
              ${[["","Todas"],["feito","Contempladas"],["and","Em andamento ou planejadas"],["rel","S\xF3 com registro relacionado"],["sem","Ainda sem registro"]].map(([c,b])=>j`<option value="${c}" ${aa(c===s?"selected":"")}>${b}</option>`)}
            </select>
          </div>
          <div class="fld">
            <label for="pl-q">Procurar</label>
            <input id="pl-q" type="search" data-agq="gpl" value="${(Y.agQ||{}).gpl||""}" placeholder="código, texto ou ação" />
          </div>
        </div>
        ${f.length?j`<div class="ag-l pl-gs">${f}</div>`:j`<p class="small">Nenhuma ação do plano com este filtro.</p>`}
        ${!a.registroDb&&j`<p class="small">
          Do projeto de manejo e da fazenda entra o que o tipo da atividade e o destino da produção dizem; o detalhe, registro a registro,
          aparece para quem também é do projeto.
        </p>`}
      </section>`}var Sa=window.SQC=window.SQC||{},{html:U,cru:Ma}=Sa.html,ca=Sa.regras,E=Sa.estado,V={},pa={},Aa=o=>(E.db.fotos_gestao||[]).filter(a=>a.acao===o).sort((a,e)=>(a.criado_em||"")<(e.criado_em||"")?-1:1);function Ua(o){return!o||!ca.doCampus(E.eu)?!1:ca.direcao(E.eu)||o.criado_por===E.eu.id&&o.aprovacao!=="Aprovado"}var Lo=o=>Aa(o).length;function wa(o,a){const e=Na("acoes_gestao",o);if(!e)return;E.ed=null;const t=Aa(o),n=Ua(e);P("#frm").className="fm",P("#frm").innerHTML=U`<div class="fm-cab"><div><span class="fm-eye">Fotos da ação</span><h2>${e.titulo}</h2></div><button type="button" class="fm-x" data-fechar aria-label="Fechar">×</button></div>
   <div class="fm-corpo"><p class="fm-sub">${ca.eixosDe(e).join(", ")} · ${e.situacao}</p>
    <div class="fm-oque"><span>Evidência</span><p>Fotos de antes, durante e depois servem de evidência no relatório da gestão. Só a gestão do campus vê. A foto sobe reduzida e sem a localização gravada pelo celular. Até 10 por ação.${n?"":" Depois que a Dire\xE7\xE3o-Geral aprova a a\xE7\xE3o, s\xF3 ela muda as fotos."}</p></div>
    ${t.length?U`<ul class="ft-g">${t.map(s=>U`<li><div class="ft-i" data-gfimg="${s.id}" role="img" aria-label="${s.legenda||"Foto da a\xE7\xE3o"}"><span class="small">carregando…</span></div>
      <div class="ft-d">${s.legenda?U`<small>${s.legenda}</small>`:Ma("<small>sem legenda</small>")}
      ${n?U`<button type="button" class="ab d" title="Excluir foto" data-gfotodel="${s.id}">${Ma(eo)}<span class="so">Excluir foto</span></button>`:""}</div></li>`)}</ul>`:Ma('<p class="small">Nenhuma foto ainda.</p>')}
    ${n&&t.length<10?U`<h3 class="fm-sec">Anexar foto</h3><div class="fields"><div class="fld w"><label for="gf_leg">Legenda (opcional)</label><input id="gf_leg" maxlength="300" placeholder="Ex.: antes da reforma; rampa pronta"></div></div>
      <div class="acts"><label class="b p imp-b">Tirar foto<input type="file" id="gf_cam" data-gfacao="${o}" accept="image/*" capture="environment" class="imp-f"></label><label class="b imp-b">Escolher foto<input type="file" id="gf_arq" data-gfacao="${o}" accept="image/jpeg,image/png,image/webp,image/heic" class="imp-f"></label></div>`:""}</div>
   <div class="fm-pe"><div class="err" id="ferr" role="alert"></div><div class="ok-msg" id="fok" role="status">${a||""}</div><div class="frow"><button type="button" class="b" data-fechar>Fechar</button></div></div>`,P("#dlg").open?P("#frm .fm-x").focus():P("#dlg").showModal(),t.forEach(async s=>{const m=document.querySelector(`[data-gfimg="${CSS.escape(s.id)}"]`);if(m)try{V[s.id]||(V[s.id]=URL.createObjectURL(await E.api.arquivoFotoGestao(s))),m.innerHTML=U`<img src="${V[s.id]}" alt="${s.legenda||"Foto da a\xE7\xE3o"}" loading="lazy">`}catch(u){m.innerHTML=U`<span class="small">${u.semRede?"Sem internet: a foto aparece quando o sinal voltar.":u.message}</span>`}})}async function _o(o,a){if(!Na("acoes_gestao",o)||!a)return;const t=s=>{P("#ferr").textContent=s,P("#fok").textContent=""};if(!so()&&navigator.onLine===!1)return t("A foto precisa de internet para subir. Guarde a foto no celular e anexe quando o sinal voltar.");let n;try{P("#fok").textContent="Preparando a foto\u2026",n=await Sa.fotodia.reduzir(a)}catch(s){return t(s.message)}P("#fok").textContent="Enviando\u2026";try{const s=await E.api.enviarFotoGestao(o,n,((P("#gf_leg")||{}).value||"").trim());if(!E.eu||!E.db)return;(E.db.fotos_gestao||[]).some(m=>m.id===s.id)||(E.db.fotos_gestao=(E.db.fotos_gestao||[]).concat([s])),V[s.id]=URL.createObjectURL(n),pa[s.id]=n,ta(),wa(o,"Foto anexada.")}catch(s){t(s.semRede?"Sem internet agora: a foto n\xE3o subiu. Tente de novo quando o sinal voltar.":s.message)}}async function No(o){const a=(E.db.fotos_gestao||[]).find(e=>e.id===o);if(a)try{await E.api.excluirFotoGestao(a),E.db.fotos_gestao=(E.db.fotos_gestao||[]).filter(e=>e.id!==o),delete V[o],ta(),wa(a.acao,"Foto exclu\xEDda.")}catch(e){const t=P("#ferr");t?t.textContent=ca.mensagemErro?ca.mensagemErro(e):e.message:F(e.message)}}async function Va(o){try{const a=pa[o.id]||(pa[o.id]=await E.api.arquivoFotoGestao(o));return await new Promise((e,t)=>{const n=new FileReader;n.onload=()=>e(n.result),n.onerror=t,n.readAsDataURL(a)})}catch{return""}}function Go(){Object.keys(V).forEach(o=>{URL.revokeObjectURL(V[o]),delete V[o]}),Object.keys(pa).forEach(o=>delete pa[o])}var ja=window.SQC=window.SQC||{},{html:S}=ja.html,ma=ja.dados,N=ja.regras,I=ja.estado,k=o=>Math.round(+o||0).toLocaleString("pt-BR"),Wa=(o,a,e)=>`${k(o)} ${Math.round(o)===1?a:e}`,Ha={acoes:"a\xE7\xE3o conclu\xEDda",entregas:"entrega",parcerias:"parceria firmada",eventos:"evento ou feira",capacitados:"pessoa capacitada",servidores:"servidor novo",mudas:"muda doada",terceirizados:"a\xE7\xE3o com os terceirizados",publico:"participa\xE7\xE3o em evento ou forma\xE7\xE3o",refeitorio:"litro de leite no refeit\xF3rio"},Xa=o=>Number(o.v)===1&&Ha[o.k]?Ha[o.k]:String(o.rot).toLowerCase();function Ya(o){const a=ma.GESTAO.CICLO.ini,e=[["ciclo","Desde o in\xEDcio do ciclo",a,o]];for(let n=+a.slice(0,4)+1;n<=+o.slice(0,4);n++)e.push([String(n),String(n),`${n}-01-01`<a?a:`${n}-01-01`,`${n}-12-31`>o?o:`${n}-12-31`]);const t=new Date(o+"T12:00");return t.setFullYear(t.getFullYear()-1),t.setDate(t.getDate()+1),e.push(["12m","\xDAltimos 12 meses",y(t)<a?a:y(t),o]),e}function Ja(o){const a=Ya(y(w())).find(e=>e[0]===o);a&&(I.grel={k:a[0],de:a[2],ate:a[3]})}function Po(o,a){const e=I.db,t=s=>String(s||"")>=o&&String(s||"")<=a,n=s=>String(s||"").slice(0,7)>=o.slice(0,7)&&String(s||"").slice(0,7)<=a.slice(0,7);return Object.assign({},e,{acoes_gestao:(e.acoes_gestao||[]).filter(s=>s.situacao==="Feito"&&String(s.fim||"")<=a?t(s.fim):!s.inicio||String(s.inicio)<=a||s.situacao==="Planejado"&&a>=y(w())).map(s=>s.situacao==="Feito"&&String(s.fim||"")>a?Object.assign({},s,{situacao:"Em andamento"}):s),numeros_gestao:(e.numeros_gestao||[]).filter(s=>n(s.mes)),eventos:Array.isArray(e.eventos)?e.eventos.filter(s=>t(s.data)):e.eventos,producao:Array.isArray(e.producao)?e.producao.filter(s=>t(s.data)):e.producao})}function Fo(){const o=y(w());I.grel||Ja("ciclo");const{de:a,ate:e,k:t}=I.grel,n=I.gNumCampus;n===void 0&&la();const s=Po(a,e),m=(s.acoes_gestao||[]).filter(i=>i.aprovacao==="Aprovado"),u=m.filter(i=>i.situacao==="Feito").sort((i,$)=>String(i.fim).localeCompare(String($.fim))),p=m.filter(i=>i.situacao!=="Feito").sort((i,$)=>String(i.fim||"9").localeCompare(String($.fim||"9"))),r=t==="ciclo",C=r?n||{}:{},l=N.conquistasGestao(s,C,e),v=N.planoAndamento(s,r&&n||null,e),f={};(s.numeros_gestao||[]).filter(i=>i.aprovacao==="Aprovado").forEach(i=>{const $=N.tipoIndicador(i.indicador);if($!=="custo"&&$!=="receita"&&$!=="execucao"&&$!=="anulacao")return;const M=f[i.mes]=f[i.mes]||{mes:i.mes,custo:0,receita:0,execucao:0};$==="anulacao"?M.execucao-=+i.valor||0:M[$]+=+i.valor||0});const c=Object.values(f).sort((i,$)=>i.mes<$.mes?-1:1),b=i=>c.reduce(($,M)=>$+M[i],0),G=[];for(let i=+a.slice(0,4);i<=+e.slice(0,4);i++){const $=(I.db.numeros_gestao||[]).filter(O=>O.aprovacao==="Aprovado"&&String(O.mes||"").slice(0,4)===String(i)),M=$.filter(O=>N.tipoIndicador(O.indicador)==="orcamento").sort((O,T)=>O.mes<T.mes?1:-1)[0];if(!M)continue;const sa=$.filter(O=>N.tipoIndicador(O.indicador)==="execucao").reduce((O,T)=>O+(+T.valor||0),0)-$.filter(O=>N.tipoIndicador(O.indicador)==="anulacao").reduce((O,T)=>O+(+T.valor||0),0),ga=O=>$.filter(T=>N.tipoIndicador(T.indicador)===O).reduce((T,oo)=>T+(+oo.valor||0),0);G.push([i,(+M.valor||0)+ga("credito")-ga("corte"),sa])}const oa=u.map(i=>[i,Aa(i.id)[0]]).filter(i=>i[1]).slice(-12),Ra=i=>N.planoDe("acoes_gestao",i).join(", ")||"\u2014",Ka=Ya(o),Za=S`<div class="rel-topo noprint">
    <div class="rel-per" role="group" aria-label="Período do relatório">
      ${Ka.map(([i,$])=>S`<button type="button" class="b s${i===t?" on":""}" data-grp="${i}" aria-pressed="${String(i===t)}">${$}</button>`)}
    </div>
    <div class="rel-bts acts">
      <button type="button" class="b" data-print>Imprimir</button><button type="button" class="b" data-relpdf>Compartilhar PDF</button
      ><button type="button" class="b p" data-relword>Baixar para o Word</button>
    </div>
  </div>`,W=(i,$,M)=>$.length?S`<div class="scroll" role="region" aria-label="${i.join(", ")}" tabindex="0">
          <table>
            <thead>
              <tr>
                ${i.map(sa=>S`<th>${sa}</th>`)}
              </tr>
            </thead>
            <tbody>
              ${$.map(sa=>S`<tr>
                    ${sa.map(ga=>S`<td>${ga}</td>`)}
                  </tr>`)}
            </tbody>
          </table>
        </div>`:S`<p>${M}</p>`,ua=i=>N.aprovadoPelaMesmaPessoa(i)?"lan\xE7ado e aprovado pela Dire\xE7\xE3o-Geral":i.alterado_dg?"alterado pela Dire\xE7\xE3o-Geral":"",ea=[].concat(m.map(i=>["A\xE7\xE3o",i.titulo+(i.setor?` (${i.setor})`:""),i])).concat((s.numeros_gestao||[]).filter(i=>i.aprovacao==="Aprovado").map(i=>["N\xFAmero do m\xEAs",`${i.indicador}, ${H(i.mes)}${i.setor?` (${i.setor})`:""}`,i])).filter(([,,i])=>ua(i)),La=i=>ua(i)?` [${ua(i)}]`:"",ao=S`<div class="rel gr-rel">
    <header class="panel rel-doc rd-cab">
      <div class="rdc-top">
        <span class="rdc-tag"
          ><img src="assets/icone.svg" alt="" width="40" height="40" /><span class="rel-sup">Relatório da gestão</span></span
        ><span class="rdc-per"><span class="so">Período: </span>${h(a)} a ${h(e)}</span>
      </div>
      <div class="rdc-tit">
        <h2>Gestão do IFRN Campus Apodi</h2>
        <p class="rdc-sub">Ciclo de gestão de ${h(ma.GESTAO.CICLO.ini)} a ${h(ma.GESTAO.CICLO.fim)}</p>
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
        ${l.texto?t==="ciclo"?l.texto:l.texto.replace(/^Desde [0-9/]+,/,`De ${h(a)} a ${h(e)},`):"Nenhuma a\xE7\xE3o da gest\xE3o foi conclu\xEDda e aprovada neste per\xEDodo."}
      </p>
      <p>
        ${Wa(u.length,"a\xE7\xE3o conclu\xEDda","a\xE7\xF5es conclu\xEDdas")} no período e ${Wa(p.length,"a\xE7\xE3o","a\xE7\xF5es")} em andamento ou
        ${p.length===1?"planejada":"planejadas"}. ${v.feito} das ${v.total} ações do plano de ação da gestão
        ${v.feito===1?"foi contemplada":"foram contempladas"} por ações da gestão concluídas e aprovadas${v.relacionado>0&&S`; ${v.relacionado===1?"outra tem":`outras ${v.relacionado} t\xEAm`} só registro relacionado (números do mês, projeto de
        manejo ou fazenda), que não é conferido contra o plano`}.
      </p>
      <h4>Aprovação</h4>
      <p>
        ${ea.length?`Dos itens aprovados no per\xEDodo, ${ea.length===1?"um n\xE3o passou":ea.length+" n\xE3o passaram"} pela aprova\xE7\xE3o de outra pessoa: foram lan\xE7ados e aprovados pela pr\xF3pria Dire\xE7\xE3o-Geral, ou alterados por ela depois de o setor enviar.`:m.length+(s.numeros_gestao||[]).filter(i=>i.aprovacao==="Aprovado").length?"Todos os itens aprovados no per\xEDodo foram lan\xE7ados por um setor e aprovados pela Dire\xE7\xE3o-Geral, sem altera\xE7\xE3o dela.":"Nenhum item aprovado no per\xEDodo."}
      </p>
      ${ea.length>0&&W(["Tipo","Item","Aprova\xE7\xE3o"],ea.map(([i,$,M])=>[i,$,ua(M)]),"")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>2. Plano de ação da gestão</h3>
      <p>
        Ação do plano contemplada: tem ação da gestão concluída e aprovada no período, ligada a ela por quem lançou e conferida pela
        Direção-Geral. Registro relacionado: algo do projeto de manejo, da fazenda ou dos números do mês que as palavras ou o tipo ligam a
        ela; mostra atividade, mas não comprova o cumprimento.
      </p>
      ${W(["Dimens\xE3o","Contempladas","Em andamento ou planejadas","S\xF3 registro relacionado","Total"],v.dims.map(i=>[i.nome,k(i.feito),k(i.andamento+i.planejado),k(i.relacionado),k(i.total)]).concat([["Total",k(v.feito),k(v.andamento+v.planejado),k(v.relacionado),k(v.total)]]),"")}
      <h4>Ações do plano contempladas</h4>
      ${W(["C\xF3digo","A\xE7\xE3o do plano","O que contemplou"],v.dims.flatMap(i=>i.itens).filter(i=>i.estado==="feito").map(i=>[i.cod,i.texto,i.acoes.filter($=>$.situacao==="Feito").map($=>$.titulo).join("; ")]),"Nenhuma a\xE7\xE3o do plano contemplada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>3. O que ficou pronto</h3>
      ${W(["Eixo","A\xE7\xE3o","Pronta em","Custo","Plano"],u.map(i=>[N.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:"")+La(i),h(i.fim),i.custo?R(i.custo):"\u2014",Ra(i)]),"Nenhuma a\xE7\xE3o conclu\xEDda e aprovada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>4. Em andamento e planejado</h3>
      ${W(["Eixo","A\xE7\xE3o","Situa\xE7\xE3o","Prazo","Plano"],p.map(i=>[N.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:"")+La(i),i.situacao,i.fim?h(i.fim):"\u2014",Ra(i)]),"Nenhuma a\xE7\xE3o em andamento ou planejada aprovada.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>5. Custo, arrecadação e orçamento</h3>
      ${W(["M\xEAs","Custo de manuten\xE7\xE3o","Arrecada\xE7\xE3o pr\xF3pria","Despesa executada"],c.map(i=>[H(i.mes),R(i.custo),R(i.receita),R(i.execucao)]).concat(c.length?[["Total",R(b("custo")),R(b("receita")),R(b("execucao"))]]:[]),"Nenhum n\xFAmero do m\xEAs aprovado no per\xEDodo.")}
      ${G.length>0&&S`<h4>Execução do orçamento</h4>
        ${W(["Ano","Or\xE7amento (LOA)","Executado","%"],G.map(([i,$,M])=>[String(i),R($),R(M),$?Math.round(100*M/$)+"%":"\u2014"]),"")}`}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>6. O campus em números</h3>
      ${n&&!r?S`<ul>
              ${l.destaques.map(i=>S`<li>${i.un==="R$"?R(i.v):k(i.v)} ${Xa(i)}${i.sub?S` (${i.sub})`:""}</li>`)}
            </ul>
            <p>
              Os números da fazenda, do viveiro e do projeto de manejo saem só no relatório desde o início do ciclo: o servidor entrega o
              total desde ${h(ma.GESTAO.CICLO.ini)}, não por período.
            </p>`:n?S`<ul>
                ${l.destaques.map(i=>S`<li>${i.un==="R$"?R(i.v):k(i.v)} ${Xa(i)}${i.sub?S` (${i.sub})`:""}</li>`)}
              </ul>
              <p>Os números da fazenda, do viveiro e do projeto de manejo valem desde ${h(ma.GESTAO.CICLO.ini)}, como nas abas deles.</p>`:S`<p>Os números da fazenda e do projeto de manejo aparecem depois que o banco os entregar (script 24 ou mais novo).</p>`}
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
          <span class="rd-ass-l" aria-hidden="true"></span><b>${N.direcao(I.eu)&&I.eu.nome?I.eu.nome:""}</b
          ><span>Direção-Geral do IFRN Campus Apodi</span>
        </div>
      </div>
    </div>
  </div>`;return setTimeout(ko,0),S`<div class="head dx-cab gs-cab noprint">
        <div>
          <h2>Relatório da gestão</h2>
          <p>Para o Conselho Escolar, a prestação de contas e a reitoria: monte por período, confira e baixe em PDF ou Word.</p>
        </div>
      </div>
      ${Za} ${ao}`}async function ko(){for(const o of document.querySelectorAll("#view .gr-rel [data-grfoto]")){if(o.querySelector("img")||o.dataset.erro)continue;const a=(I.db.fotos_gestao||[]).find(s=>s.id===o.dataset.grfoto),e=a?await Va(a):"",t=o.querySelector("span.small");if(!e){o.dataset.erro="1",t&&(t.textContent="A foto n\xE3o carregou.");continue}const n=document.createElement("img");n.src=e,n.alt=(o.querySelector("figcaption")||{}).textContent||"Foto da a\xE7\xE3o",t&&t.replaceWith(n)}}export{_a as IC_EIXO,wa as abrirFotosGestao,z as anel,_o as anexarFotoGestao,qo as aprovarVarios,la as carregarNumerosCampus,Oo as copiarConquistas,jo as decidir,Ja as escolherPeriodo,Go as esquecerFotosGestao,No as excluirFotoGestao,Va as fotoParaRelatorio,Aa as fotosDe,ka as marcados,Ao as marcarTodos,Lo as nFotos,Ua as podeFoto,J as rsCurto,yo as telaGAcessos,fo as telaGAcoes,Co as telaGAprovar,Eo as telaGConquistas,ho as telaGNumeros,go as telaGPainel,Ro as telaGPlano,Fo as telaGRelatorio,da as todos};
