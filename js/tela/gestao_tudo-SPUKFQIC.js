import{$ as G,IC_EIXO as wa,IC_LIXO as Ja,IC_SX as C,brl as L,by as Ma,demo as Ka,dt as h,esc as O,gravarRegistro as Oa,hoje as D,iso as y,link as Da,mesExtenso as ea,render as sa,secoesDaDirecao as Za,tabela as Ca,toast as P}from"./chunk-L2RFCTD2.js";var ma=window.SQC=window.SQC||{},qa=ma.dados,q=ma.regras,g=ma.estado,{html:u,cru:w}=ma.html,Q=o=>L(o).replace("R$ ","R$\xA0"),V=(o,a,e)=>`${o.toLocaleString("pt-BR")} ${o===1?a:e}`,Ra={acao:["A\xE7\xE3o","bandeira"],divulgacao:["Divulga\xE7\xE3o","olho"],parceria:["Parceria","gente"]},ao={gconquistas:"Ver as conquistas",gacoes:"Ir para A\xE7\xF5es",gnumeros:"Ir para N\xFAmeros do m\xEAs"},X=o=>q.rsCurto(o),I=(o,a,e,s,n,t)=>{const p=2*Math.PI*18,m=Math.max(0,Math.min(100,Math.round(o||0))),d=u`<span class="dx-kpi-topo"
      ><span class="dx-anel" aria-hidden="true"
        ><svg viewBox="0 0 44 44" width="52" height="52" focusable="false">
          <circle cx="22" cy="22" r="18" class="tr" />
          ${m>0&&u`<circle
            cx="22"
            cy="22"
            r="18"
            class="pg"
            stroke-dasharray="${(p*m/100).toFixed(2)} ${p.toFixed(2)}"
            transform="rotate(-90 22 22)"
          />`}</svg
        ><b>${m}%</b></span
      ><span class="dx-kpi-n"><b class="${String(a).length>6?"dx-lg":""}">${a}</b><small>${e}</small></span></span
    ><span class="dx-kpi-r">${s}</span><span class="medidor fino" aria-hidden="true"><i style="width:${m}%"></i></span
    ><span class="dx-kpi-s">${n}</span>`;return t?u`<button type="button" class="dx-kpi" data-tab="${t}">${d}</button>`:u`<div class="dx-kpi">${d}</div>`};function oo(o){const a=o.ciclo,e=[];for(let n=+a.ini.slice(0,4);n<=+a.fim.slice(0,4);n++)e.push(n);const s=+y(D()).slice(0,4);return u`<div class="head dx-cab gs-cab">
    <div>
      <h2>Gestão do campus</h2>
      <p>
        Ciclo de ${h(a.ini)} a ${h(a.fim)} · ${a.pct}% do tempo ·
        ${a.faltam>1?`faltam ${a.faltam.toLocaleString("pt-BR")} dias`:a.faltam===1?"falta 1 dia":"encerrado"}
      </p>
    </div>
    <div
      class="linha-tempo-mini"
      role="img"
      aria-label="${`Ano ${Math.max(1,Math.min(e.length,s-e[0]+1))} de ${e.length} do ciclo`}"
      style="--n:${e.length}"
    >
      ${e.map(n=>u`<span class="${n<s?"passou":n===s?"agora":""}" title="${n}"></span>`)}
    </div>
  </div>`}function eo(o,a){const e=q.direcao(g.eu),s=y(D()),n=[];e&&o.esperando>0&&n.push(["pend","Aprovar",`${V(o.esperando,"lan\xE7amento espera","lan\xE7amentos esperam")} a sua aprova\xE7\xE3o`,"S\xF3 entra no painel o que a Dire\xE7\xE3o-Geral aprova.","","gaprovar"]);const t=e?0:(g.db.acoes_gestao||[]).concat(g.db.numeros_gestao||[]).filter(d=>d.aprovacao==="Enviado"&&d.criado_por===g.eu.id).length;t&&n.push(["pend","Aprova\xE7\xE3o",`${V(t,"lan\xE7amento seu","lan\xE7amentos seus")} esperando aprova\xE7\xE3o da Dire\xE7\xE3o-Geral`,"Entra no painel assim que for aprovado.","","gacoes"]),(g.db.acoes_gestao||[]).filter(d=>d.aprovacao==="Devolvido"&&(e||d.criado_por===g.eu.id)).forEach(d=>n.push(["pend","Devolvido",d.titulo,d.motivo||"Corrija e envie de novo.","","gacoes"])),(g.db.acoes_gestao||[]).filter(d=>d.aprovacao==="Aprovado"&&d.situacao!=="Feito"&&d.fim&&d.fim<s).sort((d,r)=>d.fim<r.fim?-1:1).forEach(d=>n.push(["bad","Prazo vencido",d.titulo,`${q.eixosDe(d).join(", ")}${d.setor?" \xB7 "+d.setor:""}`,d.fim,"gacoes"]));const p=(()=>{const d=new Date(s+"T12:00");return d.setDate(1),d.setMonth(d.getMonth()-1),y(d).slice(0,8)+"01"})();p>=qa.GESTAO.CICLO.ini.slice(0,8)+"01"&&!(g.db.numeros_gestao||[]).some(d=>d.mes===p&&q.tipoIndicador(d.indicador)==="custo")&&n.push(["pend","N\xFAmeros do m\xEAs",`Nenhum custo lan\xE7ado em ${ea(p)}`,"Energia, \xE1gua e contratos do m\xEAs passado: a fatura chega no come\xE7o do m\xEAs.","","gnumeros"]),a&&a.semConsumo&&n.push(["pend","Carbono","Consumos do m\xEAs ainda n\xE3o lan\xE7ados","Sem os kWh e os litros de combust\xEDvel, o balan\xE7o de carbono conta s\xF3 o rebanho.","","gnumeros"]);const m=d=>{const r=Math.round((new Date(d+"T12:00")-new Date(s+"T12:00"))/864e5);return r<0?`venceu h\xE1 ${V(-r,"dia","dias")}`:r===0?"hoje":`em ${V(r,"dia","dias")}`};return u`<section class="at panel ${n.some(d=>d[0]==="bad")?"crit":n.length?"pend":""}" aria-label="O que pede atenção">
    <div class="at-cab">
      <h2 class="sx c-terra">${w(C.atencao)}O que pede atenção</h2>
      <span class="chip">${n.length?V(n.length,"aviso","avisos"):"nada pendente"}</span>
    </div>
    ${n.length?u`<div class="at-col" aria-hidden="true"><span>Problema</span><span>Prazo</span><span></span></div>
          <ul class="at-lista">
            ${n.slice(0,10).map(d=>u`<li class="at-item ${d[0]}">
                  <div class="at-txt">
                    <span class="at-tag">${d[0]==="bad"?"Urgente":"Aten\xE7\xE3o"} · ${d[1]}</span><b>${d[2]}</b
                    ><span class="small">${d[3]}</span>
                  </div>
                  <div class="at-prazo">
                    ${d[4]?u`${h(d[4])}<small>${m(d[4])}</small>`:u`<span class="at-sem">sem prazo</span>`}
                  </div>
                  <div class="at-acao"><button class="b res" data-tab="${d[5]}">Resolver</button></div>
                </li>`)}
          </ul>`:u`<p class="small">Nada esperando aprovação, nenhum prazo vencido, números do mês passado lançados.</p>`}
  </section>`}function so(o){if(o===void 0)return u`<section class="panel box gs-sug">
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;const a=q.sugestoesGestao(g.db,o||{},y(D())),e=s=>u`<li class="gs-sg ${s.tipo}">
      <span class="gs-sg-i" aria-hidden="true">${w(C[Ra[s.tipo][1]])}</span>
      <div>
        <span class="gs-sg-t">${Ra[s.tipo][0]}</span><b>${s.titulo}</b>
        <p>${s.porque}</p>
        ${s.aba&&u`<button type="button" class="b gs-sg-b" data-tab="${s.aba}">${ao[s.aba]}</button>`}
      </div>
    </li>`;return u`<section class="panel box gs-sug" aria-labelledby="gs-sug-t">
    <div class="at-cab">
      <h2 class="sx c-roxo" id="gs-sug-t">${w(C.lupa)}Sugestões para a gestão</h2>
      <span class="chip">${a.length?V(a.length,"sugest\xE3o","sugest\xF5es"):"sem dados ainda"}</span>
    </div>
    <p class="small">Ações, divulgação e parcerias tiradas do que já foi lançado no sistema: cada uma diz o número de onde veio.</p>
    ${a.length?u`<ul class="gs-sgs">
            ${a.slice(0,6).map(e)}
          </ul>
          ${a.length>6&&u`<details class="dx-como gs-sg-mais">
            <summary>Ver as outras ${a.length-6}</summary>
            <ul class="gs-sgs">
              ${a.slice(6).map(e)}
            </ul>
          </details>`}`:u`<p>As sugestões aparecem quando houver ações, números do mês, produção ou atividades lançados.</p>`}
  </section>`}function to(o){if(o===void 0)return"";const a=q.conquistasGestao(g.db,o||{},y(D())),e=a.marcos.filter(n=>n.feito).reduce((n,t)=>n+(t.de||1),0),s=a.linha[0]&&a.linha[0].itens[0];return u`<section class="panel box gs-cq" aria-labelledby="gs-cq-t">
    <div class="at-cab">
      <h2 class="sx c-ouro" id="gs-cq-t">${w(C.bandeira)}Conquistas do ciclo</h2>
      <span class="chip ${e?"ok":""}">${V(e,"marco alcan\xE7ado","marcos alcan\xE7ados")}</span>
    </div>
    <p>${a.texto||"Quando uma a\xE7\xE3o for marcada como feita e aprovada, ela vira conquista."}</p>
    ${s&&u`<p class="small">A mais recente: ${s.titulo} (${h(s.fim)}).</p>`}
    <div class="acts gs-cq-a"><button type="button" class="b p" data-tab="gconquistas">Ver as conquistas</button></div>
  </section>`}function no(o){const a=q.planoAndamento(g.db,o||null,y(D())),e=a.total?Math.round(100*a.feito/a.total):0,s=a.dims.slice().sort((n,t)=>n.feito/n.total-t.feito/t.total)[0];return u`<section class="panel box gs-pl" aria-labelledby="gs-pl-t">
    <h3 class="sx c-mar" id="gs-pl-t">${w(C.alvo)}Plano de ação da gestão</h3>
    <p class="gs-pl-n"><b>${a.feito}</b> de ${a.total} ações do plano contempladas (${e}%)</p>
    <span class="medidor" role="img" aria-label="${`${e}% das a\xE7\xF5es do plano contempladas`}"><i style="width:${e}%"></i></span>
    <p class="small">
      ${a.andamento+a.planejado>0&&`${a.andamento+a.planejado} em andamento ou planejadas. `}${s&&`Dimens\xE3o com menos: ${s.nome} (${s.feito} de ${s.total}).`}
    </p>
    <div class="acts gs-cq-a"><button type="button" class="b" data-tab="gplano">Ver o plano</button></div>
  </section>`}function io(o){const a=o.orcamento,e=s=>Q(s);return u`<section class="panel box gs-orc" aria-labelledby="gs-orc-t">
    <h3 class="sx c-ouro" id="gs-orc-t">${w(C.moeda)}Orçamento de ${a.ano}</h3>
    ${a.previsto>0?u`<p class="gs-pl-n"><b>${a.pct}%</b> executado · ${a.tempo}% do ano até o mês passado</p>
          <div class="medidor gs-orc-m" role="img" aria-label="${`Executado ${a.pct}% do or\xE7amento; ${a.tempo}% do ano at\xE9 o m\xEAs passado`}">
            <i style="width:${Math.min(100,a.pct)}%"></i><span class="gs-orc-t" style="left:${a.tempo}%"></span>
          </div>
          <p class="small">
            ${e(a.executado)} de
            ${e(a.previsto)}${a.meses?` \xB7 despesa de ${a.meses} ${a.meses===1?"m\xEAs":"meses"} lan\xE7ada`:""}.
            ${a.pct+10<a.tempo?"A execu\xE7\xE3o est\xE1 atr\xE1s do tempo do ano: vale conferir o que falta empenhar.":a.pct>a.tempo+10?"A execu\xE7\xE3o est\xE1 \xE0 frente do tempo do ano. Contratos continuados costumam ser empenhados por estimativa no come\xE7o do ano; confira se o resto chega ao fim do ano.":"A execu\xE7\xE3o acompanha o tempo do ano."}
          </p>`:u`<p class="small">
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
  </section>`}function ro(o){if(o===void 0)return u`<div class="esq-l" aria-busy="true"><span></span><span></span><span></span></div>`;if(!o)return u`<p class="small">Os números da fazenda e do manejo aparecem aqui depois que o script 24 for rodado no banco.</p>`;const a=o.manejo||{},e=o.mudas||{},s=c=>(Math.round((+c||0)*10)/10).toLocaleString("pt-BR",{maximumFractionDigits:1}),n=[],t={L:"litros",kg:"kg",tonelada:"t",d\u00FAzia:"d\xFAzias",unidade:"unidades",cacho:"cachos"},p=c=>t[c]||c,m={};(o.producao||[]).forEach(c=>(m[c.tipo]=m[c.tipo]||[]).push(c)),Object.keys(m).forEach(c=>{const v=m[c].sort((b,F)=>(+F.qtd||0)-(+b.qtd||0)),f=v.filter(b=>+b.refeitorio).map(b=>`${s(b.refeitorio)} ${p(b.unidade)}`),l=v.filter(b=>+b.doacao).map(b=>`${s(b.doacao)} ${p(b.unidade)}`);n.push([c==="Colheita"?"Frutas e colheita":c,`${s(v[0].qtd)} ${p(v[0].unidade)}`,[v.length>1?"tamb\xE9m "+v.slice(1).map(b=>`${s(b.qtd)} ${p(b.unidade)}`).join(" e "):"",f.length?`no refeit\xF3rio: ${f.join(" e ")}`:"",l.length?`doados: ${l.join(" e ")}`:"",v.some(b=>+b.descarte)?`descartado ou perdido: ${v.filter(b=>+b.descarte).map(b=>`${s(b.descarte)} ${p(b.unidade)}`).join(" e ")}`:""].filter(Boolean).join(" \xB7 ")])}),(+e.semeadas||+e.doadas)&&n.push(["Mudas do viveiro",`${s(e.doadas)} doadas`,`${s(e.semeadas)} semeadas${+e.municipios?` \xB7 ${s(e.municipios)} ${+e.municipios==1?"munic\xEDpio":"munic\xEDpios"}`:""}`]);const d=c=>c.especie==="Abelha"||/apicultura/i.test(String(c.setor||"")),r=(o.plantel||[]).filter(c=>!d(c)).reduce((c,v)=>c+(+v.qtd||0),0),x=(o.plantel||[]).filter(d).reduce((c,v)=>c+(+v.qtd||0),0);return(r||x)&&n.push(["Rebanho hoje",`${s(r)} ${r===1?"animal":"animais"}${x?` e ${s(x)} ${x===1?"caixa":"caixas"} de abelha`:""}`,(o.plantel||[]).map(c=>`${c.setor}: ${s(c.qtd)}`).join(" \xB7 ")]),(+a.aplicacoes||+a.famacha||+a.opg||+a.cmt)&&n.push(["Sanidade do rebanho",`${s(a.aplicacoes)} ${+a.aplicacoes==1?"aplica\xE7\xE3o":"aplica\xE7\xF5es"}`,`${s(a.famacha)} ${+a.famacha==1?"avalia\xE7\xE3o":"avalia\xE7\xF5es"} FAMACHA \xB7 ${s(a.opg)} OPG \xB7 ${s(a.cmt)} CMT${+a.protocolos?` \xB7 ${s(a.protocolos)} ${+a.protocolos==1?"protocolo aprovado":"protocolos aprovados"}`:""}`]),+a.atividades&&n.push(["Forma\xE7\xE3o e extens\xE3o",`${s(a.atividades)} ${+a.atividades==1?"atividade":"atividades"}`,`${s(a.publico)} ${+a.publico==1?"participa\xE7\xE3o":"participa\xE7\xF5es"}${+a.estudantes?` \xB7 ${s(a.estudantes)} ${+a.estudantes==1?"estudante":"estudantes"}`:""}${+a.agricultores?` \xB7 ${s(a.agricultores)} ${+a.agricultores==1?"agricultor":"agricultores"}`:""}${+a.mulheres?` \xB7 ${s(a.mulheres)} ${+a.mulheres==1?"mulher":"mulheres"}`:""}`]),n.length?u`<ul class="hj-l gs-cn">
          ${n.map(c=>u`<li>
                <span><b>${c[0]}</b><small>${c[2]}</small></span
                ><span class="gs-cn-v">${c[1]}</span>
              </li>`)}
        </ul>
        <p class="small">
          Desde ${h(qa.GESTAO.CICLO.ini)}, como a Fazenda-escola e o projeto de manejo registraram: os mesmos números das abas Produção,
          Viveiro e do projeto, no mesmo período. Não é preciso lançar de novo.
        </p>`:u`<p class="small">Ainda não há produção nem manejo registrados no sistema.</p>`}function lo(){const o=q.resumoGestao(g.db,y(D())),a=g.gNumCampus;a===void 0&&ia();const e=a?q.balancoCarbono(a,g.db.numeros_gestao||[],y(D())):null,s=o.feito+o.andamento+o.planejado,n=s?100*o.feito/s:0,t=o.eixos.filter(c=>c.feito+c.andamento+c.planejado>0).length,p=a&&a.mudas||{},m=s?["",`${o.feito} de ${s} lan\xE7adas`]:["","Nada aprovado ainda"],d=c=>{const v=c.feito+c.andamento+c.planejado,f=l=>v?Math.round(l/v*100):0;return u`<li class="gs-er">
      <span class="gs-er-n">${w(wa[c.ic]||"")}<b>${c.nome}</b></span>
      <span class="gs-bar" role="img" aria-label="${`${c.feito} feitas, ${c.andamento} em andamento, ${c.planejado} planejadas`}"
        ><i class="gs-b1" style="width:${f(c.feito)}%"></i><i class="gs-b2" style="width:${f(c.andamento)}%"></i
        ><i class="gs-b3" style="width:${f(c.planejado)}%"></i
      ></span>
      <span class="gs-er-q"
        >${v?`${c.feito} de ${v} ${v===1?"feita":"feitas"}`:"nenhuma ainda"}${c.atrasado>0?u` · <span class="chip bad">${c.atrasado} com prazo vencido</span>`:""}</span
      >
    </li>`},r=o.porMes.slice(-12),x=r.length?u`<div class="gs-tmw" role="region" aria-label="Custo e arrecadação por mês" tabindex="0">
          <table class="gs-tm" data-semcartao>
            <thead>
              <tr>
                <th>Mês</th>
                <th class="n">Custo</th>
                <th class="n">Arrecadação</th>
              </tr>
            </thead>
            <tbody>
              ${r.slice().reverse().map(c=>u`<tr>
                      <td>${ea(c.mes)}</td>
                      <td class="n">${Q(c.custo)}</td>
                      <td class="n">${Q(c.receita)}</td>
                    </tr>`)}
            </tbody>
          </table>
        </div>
        <p class="small">No ciclo: custo ${Q(o.custoMeses)} · arrecadação ${Q(o.receitaMeses)}</p>`:u`<p class="small">Nenhum número do mês aprovado ainda. Lance em “Números do mês”.</p>`;return String(u`${oo(o)}
      ${g.api&&g.api.semGestao&&u`<div class="banner">
        <span><b>Falta o script 19 no banco.</b> Rode <code>19_gestao_do_campus.sql</code> no SQL Editor do Supabase.</span>
      </div>`}
      ${eo(o,e)}
      <section class="dx-topo panel gs-dx gs-dx-p" aria-label="Indicadores da gestão">
        <div class="dx-exec">
          <span class="dx-rot">Ações lançadas já concluídas</span>
          <div class="dx-exec-num"><b>${Math.round(n)}%</b></div>
          <div><span class="chip ${m[0]}">${m[1]}</span></div>
          <div class="medidor" role="img" aria-label="${`Conclu\xEDdas ${Math.round(n)}%, tempo do ciclo ${o.ciclo.pct}%`}">
            <i class="${m[0]}" style="width:${Math.min(100,n)}%"></i><b style="left:${o.ciclo.pct}%"></b>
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
          ${I(100*t/o.eixos.length,t,` / ${o.eixos.length}`,"eixos com a\xE7\xE3o lan\xE7ada",`${o.andamento} em andamento \xB7 ${o.planejado} planejadas`,"gacoes")}
          ${I(o.custoAcoes?Math.min(100,100*o.economia/o.custoAcoes):0,X(o.economia),"","de economia por ano estimada (informada pelos setores) nas a\xE7\xF5es aprovadas",`${X(o.economiaFeita)} com as j\xE1 conclu\xEDdas \xB7 custo informado ${X(o.custoAcoes)}`,"gacoes")}
          ${I(o.custoMeses?100*o.receitaMeses/o.custoMeses:0,X(o.receitaMeses),"","de arrecada\xE7\xE3o pr\xF3pria no ciclo",`custo de manuten\xE7\xE3o ${X(o.custoMeses)}`,"gnumeros")}
          ${I(+p.semeadas?100*(+p.doadas||0)/+p.semeadas:0,(+p.doadas||0).toLocaleString("pt-BR"),"","mudas doadas pelo viveiro",`${(+p.municipios||0).toLocaleString("pt-BR")} munic\xEDpios \xB7 ${(+p.semeadas||0).toLocaleString("pt-BR")} semeadas`)}
        </div>
      </section>
      ${to(a)}
      <div class="two">${no(a)} ${io(o)}</div>
      ${so(a)}
      <div class="two">
        <section class="panel box" aria-labelledby="gs-cn-t">
          <h3 class="sx c-azul" id="gs-cn-t">${w(C.casa)}O campus em números</h3>
          ${ro(a)}
        </section>
        ${co(a)}
      </div>
      <details class="dx-mais" id="gs-mais" ${g.gsMais?" open":""}>
        <summary>
          <span class="dx-mais-i" aria-hidden="true">${w(C.grafico)}</span
          ><span class="dx-mais-t"
            ><b>Eixos e custos em detalhe</b
            ><small>Quanto cada eixo da gestão já fez, ação por ação, e o custo e a arrecadação do campus mês a mês.</small></span
          ><span class="dx-mais-v" aria-hidden="true"
            ><span class="dx-mais-a">Ver os eixos e custos</span><span class="dx-mais-f">Esconder</span></span
          >
        </summary>
        <div class="two">
          <section class="panel box">
            <h3 class="sx c-mar">${w(C.alvo)}Por eixo</h3>
            <p class="gs-leg">
              <span><i class="gs-b1"></i> feitas</span><span><i class="gs-b2"></i> em andamento</span
              ><span><i class="gs-b3"></i> planejadas</span>
            </p>
            <ul class="gs-ers">
              ${o.eixos.map(d)}
            </ul>
          </section>
          <section class="panel box">
            <h3 class="sx c-terra2">${w(C.grafico)}Custo e arrecadação por mês</h3>
            ${x}
          </section>
        </div>
      </details> `)}var Y=o=>(o>=100?Math.round(o):Math.round(o*10)/10).toLocaleString("pt-BR"),ta=(o,a,e)=>e(o)===e(a)?e(o):`${e(o)} a ${e(a)}`,na=o=>Math.round(o).toLocaleString("pt-BR");function co(o){const a=u`<h3 class="sx c-verde" id="gs-co2-t">${w(C.nuvem)}Balanço de carbono (estimativa)</h3>`;if(o===void 0)return u`<section class="panel box gs-co2">
      ${a}
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;if(!o)return u`<section class="panel box gs-co2" aria-labelledby="gs-co2-t">
      ${a}
      <p class="small">Aparece aqui depois que o script 22 for rodado no banco.</p>
    </section>`;const e=q.balancoCarbono(o,g.db.numeros_gestao||[],y(D())),s=qa.CARBONO,n=e.rebanho.filter(m=>m.t>0).map(m=>[`Rebanho: ${m.setor}`,`${na(m.qtd)} ${m.qtd===1?"animal":"animais"} \xB7 metano da digest\xE3o`,m.t]).concat(e.consumos.filter(m=>m.meses>0).map(m=>[m.indicador.replace(/ \(.*\)$/,""),`${na(m.quantidadeAno)} ${m.unidade} por ano${m.meses<12?` (m\xE9dia de ${m.meses} ${m.meses===1?"m\xEAs":"meses"})`:""}`,m.t])),t=`de ${Math.round(e.sob[0]*100)}% a ${Math.round(e.sob[e.sob.length-1]*100)}% vingando`,p=e.emite<=0?u`<p class="gs-co2-v">Ainda sem dados: o rebanho vem da Fazenda-escola e os consumos de “Números do mês”.</p>`:e.semConsumo?u`<p class="gs-co2-v">
            <span class="chip f">Conta incompleta</span> Sem a energia e os combustíveis em “Números do mês”, só o rebanho entra no que o
            campus emite: o balanço ainda não diz se ele é carbono neutro.
          </p>`:e.neutro&&!e.neutroCampus?u`<p class="gs-co2-v">
              <span class="chip ok">Neutro contando as mudas doadas (estimativa)</span> Só com as árvores plantadas no próprio campus a
              conta ainda não fecha; as mudas doadas para plantio contam se vingarem onde foram plantadas.
            </p>`:e.neutro?u`<p class="gs-co2-v">
                <span class="chip ok">Carbono neutro (estimativa)</span> Só as árvores plantadas no campus já capturam mais do que ele
                emite.
              </p>`:u`<p class="gs-co2-v">
                <span class="chip f">${e.talvez?"Perto de neutro":"Ainda n\xE3o \xE9 carbono neutro"}</span> Faltam
                <b>${ta(e.faltaMin,e.faltaMax,Y)} t de CO₂e por ano</b>: plantar no campus
                <b>${ta(e.mudasMin,e.mudasMax,na)} mudas de árvore</b> fecharia a conta.
              </p>`;return u`<section class="panel box gs-co2" aria-labelledby="gs-co2-t">
    ${a} ${p}
    <ul class="hj-l gs-cn">
      ${n.map(m=>u`<li>
            <span><b>${m[0]}</b><small>${m[1]}</small></span
            ><span class="gs-cn-v">${Y(m[2])} t</span>
          </li>`)}
      <li class="gs-co2-tot">
        <span><b>Emite por ano</b></span
        ><span class="gs-cn-v">${Y(e.emite)} t</span>
      </li>
      <li>
        <span
          ><b>Captura das árvores plantadas no campus</b
          ><small>${na(e.arvoresCampus)} ${e.arvoresCampus===1?"muda":"mudas"} · ${t}</small></span
        ><span class="gs-cn-v">${ta(e.capCampus[0],e.capCampus[1],Y)} t</span>
      </li>
      <li>
        <span
          ><b>Captura das mudas de árvore doadas para plantio</b
          ><small>${na(e.arvoresDoadas)} ${e.arvoresDoadas===1?"muda doada":"mudas doadas"} · ${t}</small></span
        ><span class="gs-cn-v">${ta(e.capDoadas[0],e.capDoadas[1],Y)} t</span>
      </li>
      <li class="gs-co2-tot">
        <span><b>Captura por ano</b></span
        ><span class="gs-cn-v">${ta(e.capMin,e.capMax,Y)} t</span>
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
  </section>`}function ia(){g.gBuscando||(g.gBuscando=!0,g.api.numerosCampus().catch(()=>null).then(o=>{g.gBuscando=!1,g.mudar({gNumCampus:o?q.ajustarNumerosCampus(o):null})}))}var po=()=>g.eu&&g.eu.orgao?"setor:"+g.eu.orgao:"",mo=()=>Ca("acoes_gestao",null,po()),uo=()=>Ca("numeros_gestao");function go(){const o=[].concat((g.db.acoes_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["acoes_gestao",n])).concat((g.db.numeros_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["numeros_gestao",n])),a=n=>(g.db.pessoas.find(t=>t.id===n)||{}).nome||"",e=g.gapMais||100,s=([n,t])=>{const p=n==="acoes_gestao",m=p?[t.setor,t.custo>0?`custo ${Q(t.custo)}`:"",t.economia>0?`economia ${Q(t.economia)} por ano`:"",+t.pessoas>0?`${t.pessoas} pessoas`:""]:[t.setor,t.fonte?`fonte: ${t.fonte}`:""],d=p?t.titulo:`${t.indicador}: ${Q(t.valor)}`;return u`<li class="at-item gs-ap" data-id="${t.id}">
      <div class="at-txt">
        <span class="at-tag">${p?`${q.eixosDe(t).join(", ")} \xB7 ${t.situacao}`:`N\xFAmero do m\xEAs \xB7 ${ea(t.mes)}`}</span>
        <b>${p?t.titulo:`${t.indicador}: ${Q(t.valor)}`}</b>
        <span class="small"
          >Lançado por ${a(t.criado_por)||"um setor"}${m.filter(Boolean).length?" \xB7 "+m.filter(Boolean).join(" \xB7 "):""}</span
        >
        ${t.descricao&&u`<span class="small">${t.descricao}</span>`}
        ${t.evidencia&&w(Da(t.evidencia,"Ver a evid\xEAncia","small"))}
      </div>
      <div class="at-prazo">
        ${p&&t.fim?u`${h(t.fim)}<small>${t.situacao==="Feito"?"pronto em":"prazo"}</small>`:p?u`<span class="at-sem">sem prazo</span>`:""}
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
            aria-label="${"Selecionar: "+d}"
            ${(g.gsel||new Set).has(n+":"+t.id)?w("checked"):""}
          />Selecionar</label
        ><button type="button" class="b" data-gdevolver="${n+":"+t.id}" aria-label="${"Devolver: "+d}">Devolver</button
        ><button type="button" class="b p" data-gaprovar="${n+":"+t.id}" aria-label="${"Aprovar: "+d}">Aprovar</button>
      </div>
    </li>`};return String(u`<div class="head">
        <div>
          <h2>Aprovar</h2>
          <p>
            O que os setores lançaram e ainda não entrou no painel. Aprove, ou devolva com o motivo: o setor vê o motivo, corrige e o
            lançamento volta para cá.
          </p>
        </div>
      </div>
      ${o.length?u`<section class="at panel pend" aria-label="Esperando aprovação">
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
            ${o.length>e&&u`<p class="ag-mais">
              <button type="button" class="b s" data-gapmais>
                Mostrar mais ${Math.min(100,o.length-e)}
                <span class="small">(faltam ${(o.length-e).toLocaleString("pt-BR")} de ${o.length.toLocaleString("pt-BR")})</span>
              </button>
            </p>`}
          </section>`:u`<div class="panel">
            <div class="vazio">
              ${w(C.passos)}<b>Nada esperando aprovação</b>
              <p>Quando um setor lançar uma ação ou um número do mês, ele aparece aqui.</p>
            </div>
          </div>`}`)}async function vo(o){if(!q.direcao(g.eu))return;if(!o.length)return P("Marque \u201CSelecionar\u201D nos lan\xE7amentos que quer aprovar.");let a=0,e=0,s="";for(const p of o){const[m,d]=String(p).split(":"),r=(g.db[m]||[]).find(f=>f.id===d);if(!r||r.aprovacao!=="Enviado"){e++;continue}P(`Aprovando ${a+1} de ${o.length}\u2026`);const x=Object.assign({},r,{aprovacao:"Aprovado",motivo:null}),c=q.validar(g.db,m,x,r,g.eu);if(c){s=s||c;continue}const v=await Oa(m,x,r);v.ok?a++:s=s||v.msg||"N\xE3o foi poss\xEDvel gravar."}g.gsel&&o.forEach(p=>g.gsel.delete(p));const n=o.length-a-e;if(!a&&!n)return P("Os marcados j\xE1 tinham sido decididos: a lista foi atualizada."),sa(),Sa(0);const t=ra().length-n;P((a?`${a} ${a===1?"aprovado":"aprovados"}: j\xE1 ${a===1?"conta":"contam"} no painel.`:"Nenhum aprovado.")+(n>0?` ${n} ${n===1?"ficou":"ficaram"} na lista: ${s||"o servidor n\xE3o respondeu; tente de novo."}`:"")+(t>0?` ${t.toLocaleString("pt-BR")} ${t===1?"continua esperando":"continuam esperando"} (n\xE3o ${t===1?"estava marcado":"estavam marcados"}).`:"")),sa(),Sa(0)}var La=()=>{const o=new Set(g.gsel||[]);return document.querySelectorAll("#view [data-gsel]").forEach(a=>a.checked?o.add(a.dataset.gsel):o.delete(a.dataset.gsel)),[...o]},$o=()=>{const o=new Set(ra());return La().filter(a=>o.has(a))};function bo(){const o=ra(),a=g.gsel||new Set,e=o.length>0&&o.every(s=>a.has(s));g.gsel=e?new Set:new Set(o),document.querySelectorAll("#view [data-gsel]").forEach(s=>s.checked=g.gsel.has(s.dataset.gsel)),_a()}function _a(){const o=$o().length,a=ra().length,e=document.querySelector("#gs-marcados"),s=document.querySelector("#view [data-gselall] .gs-t");e&&(e.textContent=o?`${o.toLocaleString("pt-BR")} de ${a.toLocaleString("pt-BR")} marcados.`:""),s&&(s.textContent=a&&o===a?"Desmarcar todos":`Selecionar todos (${a.toLocaleString("pt-BR")})`)}document.addEventListener("change",o=>{const a=o.target&&o.target.closest&&o.target.closest("#view [data-gsel]");a&&(g.gsel=g.gsel||new Set,a.checked?g.gsel.add(a.dataset.gsel):g.gsel.delete(a.dataset.gsel),_a())});var ra=()=>["acoes_gestao","numeros_gestao"].flatMap(o=>(g.db[o]||[]).filter(a=>a.aprovacao==="Enviado").map(a=>o+":"+a.id));async function fo(o,a){const[e,s]=String(o).split(":"),n=(g.db[e]||[]).find(f=>f.id===s);if(!n||!q.direcao(g.eu))return;const t=document.getElementById("gmot-"+s),p=t&&t.closest(".gs-mot"),m=t&&t.value||"";if(!a&&!m.trim()){if(p&&p.hidden){p.hidden=!1,t.focus();return}if(t){let f=p&&p.querySelector(".gs-mot-err");p&&!f&&(f=document.createElement("p"),f.className="err gs-mot-err",f.id="gmot-err-"+s,p.appendChild(f)),f&&(f.textContent="Escreva o motivo para devolver: o setor l\xEA e corrige.",t.setAttribute("aria-describedby",f.id)),t.setAttribute("aria-invalid","true"),t.focus()}P("Para devolver, escreva o motivo (o setor v\xEA).");return}const d=Object.assign({},n,{aprovacao:a?"Aprovado":"Devolvido",motivo:a?null:m.trim()}),r=q.validar(g.db,e,d,n,g.eu);if(r)return P(r);const x=await Oa(e,d,n);if(!x.ok)return P(x.msg||"N\xE3o foi poss\xEDvel gravar.");P(a?"Aprovado: j\xE1 conta no painel.":"Devolvido ao setor, com o motivo.");const c=[...document.querySelectorAll("#view .gs-ap")],v=c.findIndex(f=>f.dataset.id===s);sa(),Sa(v)}function Sa(o){const a=[...document.querySelectorAll("#view .gs-ap")],e=a[Math.min(Math.max(o,0),a.length-1)],s=e&&e.querySelector("button"),n=document.querySelector("#view h1, #view h2"),t=s||n;t&&(s||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!1}))}var ho=()=>{const o=(g.db.pessoas||[]).filter(e=>q.DO_PROJETO.includes(e.perfil)&&q.CAMPUS.includes(e.campus)&&e.ativo!==!1),a=o.length>0&&u`<section class="panel box g-pr" aria-labelledby="g-pr-t">
      <h3 id="g-pr-t">Do projeto, com acesso à gestão pelo botão “Espaço”</h3>
      <p class="muted">
        Usam o mesmo e-mail e a mesma senha do projeto e trocam de espaço pelo botão “Espaço”, no alto. Para dar ou tirar esse acesso, peça
        a quem cuida do banco do sistema.
      </p>
      <ul class="g-prl">
        ${o.map(e=>u`<li>
              <b>${e.nome}</b><span class="muted">${e.email}</span
              ><span class="chip ${e.campus==="Dire\xE7\xE3o-Geral"?"ok":""}"
                >${e.campus==="Dire\xE7\xE3o-Geral"?"Dire\xE7\xE3o-Geral: aprova":"Gest\xE3o: lan\xE7a, a Dire\xE7\xE3o aprova"}</span
              >
            </li>`)}
      </ul>
    </section>`;return Ca("pessoas",e=>q.CAMPUS.includes(e.perfil))+String(a||"")+(q.direcao(g.eu)?Za():"")},ua=window.SQC=window.SQC||{},Na=ua.dados,ga=ua.regras,J=ua.estado,{html:M,cru:K}=ua.html,_=o=>Math.round(+o||0).toLocaleString("pt-BR"),va=(o,a,e)=>`${_(o)} ${Math.round(o)===1?a:e}`,Fa=o=>o.un==="R$"?`R$\xA0${_(o.v)}`:_(o.v);function $a(o,a,e){const s=ga.MARCOS.find(p=>p[0]===a),n=o.num[a]||0,t=s[3].find(p=>n<p);return I(t?100*n/t:100,_(n),t?` / ${_(t)}`:"",e,t?`pr\xF3ximo marco: ${_(t)}`:"todos os marcos alcan\xE7ados","gacoes")}function Aa(o,a){const e=o.filter(Boolean);return e.length?M`<ul class="hj-l gs-cn">
        ${e.map(s=>M`<li>
              <span><b>${s[0]}</b>${s[2]&&M`<small>${s[2]}</small>`}</span><span class="gs-cn-v">${s[1]}</span>
            </li>`)}
      </ul>`:M`<p class="small">${a}</p>`}function xo(){const o=J.gNumCampus;o===void 0&&ia();const a=ga.conquistasGestao(J.db,o||{},y(D())),e=Object.fromEntries(a.destaques.map(r=>[r.k,r])),s=(r,x)=>e[r]&&[x||e[r].rot,Fa(e[r]),e[r].sub],n=a.marcos.filter(r=>r.feito).reduce((r,x)=>r+(x.de||1),0),t=M`<div class="head dx-cab gs-cab">
    <div>
      <h2>Conquistas</h2>
      <p>O que a gestão do campus já entregou desde ${h(Na.GESTAO.CICLO.ini)}</p>
    </div>
    <div class="acts">
      ${a.texto&&M`<button type="button" class="b" data-gcopiar>Copiar o resumo para divulgar</button>`}
      <button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button>
    </div>
  </div>`;if(!a.destaques.length&&!a.linha.length)return String(M`${t}
        <section class="panel box">
          <h2 class="sx c-ouro">${K(C.bandeira)}Ainda não há conquistas</h2>
          <p>
            Quando uma ação for marcada como feita em Ações e aprovada pela Direção-Geral, ela aparece aqui — e também as entregas, os
            eventos, as capacitações e os números da fazenda.
          </p>
        </section>`);const p=(J.agAb||{}).gq||{},m=r=>M`<li>
      <span
        ><b>${r.titulo}</b
        ><small
          >${ga.eixosDe(r).join(", ")} · pronto em
          ${h(r.fim)}${r.setor?` \xB7 ${r.setor}`:""}${+r.pessoas>0?` \xB7 ${va(r.pessoas,"pessoa","pessoas")}`:""}${+r.economia>0?` \xB7 economia de R$\xA0${_(r.economia)} por ano`:""}</small
        ></span
      ><span class="gq-a"
        >${r.evidencia&&K(Da(r.evidencia,'Evid\xEAncia<span class="so"> de '+O(r.titulo)+" (abre em outra aba)</span>","b"))}${(J.db.fotos_gestao||[]).some(x=>x.acao===r.id)&&M`<button type="button" class="b" data-gfotos="${r.id}">Fotos<span class="so"> de ${r.titulo}</span></button>`}<button
          type="button"
          class="b"
          data-edit="acoes_gestao:${r.id}"
        >
          Abrir<span class="so"> ${r.titulo}</span>
        </button></span
      >
    </li>`,d=(r,x)=>{const c=r.mes in p?p[r.mes]:x===0,v=r.itens.reduce((f,l)=>f+(+l.pessoas>0?+l.pessoas:0),0);return M`<details class="ag-g" data-agm="gq" data-agk="${r.mes}" ${K(c?"open":"")}>
      <summary>
        <span class="ag-n"
          ><b>${ea(r.mes+"-01")}</b><span class="ag-q">${va(r.itens.length,"conquista","conquistas")}</span></span
        ><span class="ag-v">${v?va(v,"pessoa","pessoas"):""}</span>
      </summary>
      ${c&&M`<ul class="hj-l gq-l">
        ${r.itens.map(m)}
      </ul>`}
    </details>`};return String(M`${t}
      <section class="dx-topo panel gs-dx gs-dx-c" aria-label="Conquistas em números">
        <div class="dx-exec">
          <span class="dx-rot">Ações concluídas</span>
          <div class="dx-exec-num"><b>${_(a.num.acoes)}</b></div>
          <div><span class="chip ${n?"ok":""}">${va(n,"marco alcan\xE7ado","marcos alcan\xE7ados")}</span></div>
          <p class="small gq-txt">${a.texto}</p>
        </div>
        <div class="dx-kpis">
          ${$a(a,"entregas","entregas")} ${$a(a,"parcerias","parcerias firmadas")}
          ${$a(a,"eventos","eventos e feiras")} ${$a(a,"capacitados","pessoas capacitadas")}
        </div>
      </section>
      <div class="two">
        <section class="panel box" aria-labelledby="gq-p-t">
          <h2 class="sx c-roxo" id="gq-p-t">${K(C.gente)}Pessoas</h2>
          ${Aa([s("servidores"),s("capacitados"),e.terceirizados&&["A\xE7\xF5es com os terceirizados",_(e.terceirizados.v),e.terceirizados.sub],s("eventos","Eventos e feiras"),s("publico")],"Servidores novos, capacita\xE7\xF5es, a\xE7\xF5es com os terceirizados e eventos aparecem aqui quando forem feitos e aprovados.")}
        </section>
        <section class="panel box" aria-labelledby="gq-c-t">
          <h2 class="sx c-azul" id="gq-c-t">${K(C.casa)}Campus, fazenda e comunidade</h2>
          ${Aa([s("entregas"),s("parcerias"),s("mudas"),s("refeitorio"),s("economia")],"Entregas, parcerias e os n\xFAmeros da fazenda aparecem aqui quando houver.")}
          <p class="small">
            Os números da fazenda, do viveiro e do projeto de manejo são os mesmos das abas deles, desde ${h(Na.GESTAO.CICLO.ini)}.
          </p>
        </section>
      </div>
      <section class="panel box" aria-labelledby="gq-l-t">
        <h2 class="sx c-mar" id="gq-l-t">${K(C.cal)}Linha do tempo</h2>
        ${a.linha.length?M`<div class="ag-l gq-lt">${a.linha.map(d)}</div>`:M`<p class="small">Nenhuma ação da gestão marcada como feita e aprovada ainda.</p>`}
      </section>
      <details class="panel dx-mais gq-mais">
        <summary>Todos os marcos</summary>
        <p class="small">De cada assunto, o maior marco alcançado e o próximo a alcançar.</p>
        ${Aa(a.marcos.map(r=>[r.titulo,r.feito?"alcan\xE7ado":`${r.meta-r.atual===1?"falta":"faltam"} ${_(r.meta-r.atual)}`,r.feito?r.de>1?`${r.de} marcos neste assunto`:"":`${_(r.atual)} de ${_(r.meta)}`]),"")}
      </details>`)}async function Co(){const o=ga.conquistasGestao(J.db,J.gNumCampus||{},y(D())),a=[o.texto,"",...o.destaques.map(e=>`\u2022 ${Fa(e)} ${e.rot.toLowerCase()}${e.sub?` (${e.sub})`:""}`)].join(`
`);try{await navigator.clipboard.writeText(a),P("Resumo copiado. Cole onde quiser divulgar.")}catch{P("N\xE3o foi poss\xEDvel copiar neste navegador. Selecione o texto do resumo e copie.")}}var ba=window.SQC=window.SQC||{},qo=ba.dados,Ga=ba.regras,W=ba.estado,{html:E,cru:Z}=ba.html,Pa={EN:"c-azul",PE:"c-roxo",EX:"c-verde",GE:"c-mar",AE:"c-terra",CI:"c-ouro",IN:"c-terra2",RH:"c-oliva"},So={feito:["ok","Contemplada"],andamento:["f","Em andamento"],planejado:["","Planejada"],relacionado:["info","S\xF3 registro relacionado"],"":["sem-reg","Ainda sem registro"]},N=o=>Math.round(+o||0).toLocaleString("pt-BR"),fa=(o,a,e)=>`${N(o)} ${Math.round(o)===1?a:e}`,ka=o=>String(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();function Ao(o){const a=[];return o.acoes.slice().sort((e,s)=>String(s.fim||s.inicio||"").localeCompare(String(e.fim||e.inicio||""))).forEach(e=>a.push(E`<li>
          <span
            ><b>${e.titulo}</b
            ><small
              >Ação da gestão · ${e.situacao}${e.fim?` \xB7 ${e.situacao==="Feito"?"pronta em":"prazo"} ${h(e.fim)}`:""}</small
            ></span
          ><button type="button" class="b" data-edit="acoes_gestao:${e.id}">Abrir<span class="so"> ${e.titulo}</span></button>
        </li>`)),o.outros.forEach(e=>a.push(E`<li>
        <span
          ><b>${e.un?e.un.join(" \xB7 "):e.n?fa(e.n,"registro","registros"):N(e.q)}</b
          ><small>${e.rot}${!e.un&&e.n&&e.q?` \xB7 ${N(e.q)} no total`:""}</small></span
        >
      </li>`)),o.numeros&&a.push(E`<li>
        <span><b>${fa(o.numeros,"lan\xE7amento","lan\xE7amentos")}</b><small>Números do mês</small></span>
      </li>`),a}function jo(){const o=W.gNumCampus;o===void 0&&ia();const a=Ga.planoAndamento(W.db,o||null,y(D())),e=a.total?Math.round(100*a.feito/a.total):0,s=(W.db.acoes_gestao||[]).filter(l=>l.aprovacao==="Aprovado"),n=s.filter(l=>Ga.planoDe("acoes_gestao",l).length).length,t=(W.agF||{}).gpl||"",p=ka((W.agQ||{}).gpl||"").trim(),m=(W.agAb||{}).gpl||{},d=l=>(!t||(t==="sem"?!l.estado:t==="feito"?l.estado==="feito":t==="rel"?l.estado==="relacionado":l.estado==="andamento"||l.estado==="planejado"))&&(!p||ka(l.cod+" "+l.texto+" "+l.acoes.map(b=>b.titulo).join(" ")).includes(p)),r=E`<div class="head dx-cab gs-cab">
    <div>
      <h2>Plano de ação</h2>
      <p>
        As ${N(a.total)} ações do plano de ação da gestão 2024–2028, por dimensão, com o que já foi feito para cada uma desde
        ${h(qo.GESTAO.CICLO.ini)}
      </p>
    </div>
    <div class="acts"><button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button></div>
  </div>`,x=l=>E`<li class="pl-d ${Pa[l.pre]||""}">
      <span class="pl-dn">${Z(C[l.ic]||"")}<b>${l.nome}</b></span>
      <span
        class="pl-db"
        role="img"
        aria-label="${`${l.feito} de ${l.total} contempladas, ${l.andamento+l.planejado} em andamento ou planejadas`}"
        ><i class="pl-b1" style="width:${(100*l.feito/l.total).toFixed(1)}%"></i
        ><i class="pl-b2" style="width:${(100*(l.andamento+l.planejado)/l.total).toFixed(1)}%"></i
      ></span>
      <span class="pl-dq"
        >${l.feito} de ${l.total}${l.andamento+l.planejado>0&&E`<small> · ${l.andamento+l.planejado} em andamento</small>`}</span
      >
    </li>`,c=l=>{const b=So[l.estado],F=Ao(l);return E`<li class="pl-i">
      <div class="pl-it">
        <span class="pl-c">${l.cod}</span>
        <p>${l.texto}</p>
        <span class="chip ${b[0]}">${b[1]}</span>
      </div>
      ${F.length>0&&E`<ul class="hj-l gs-cn pl-o">
        ${F}
      </ul>`}
    </li>`},v=(l,b)=>{const F=l.itens.filter(d);if(!F.length)return"";const aa=p||t?!0:l.pre in m?m[l.pre]:b===0;return E`<details class="ag-g pl-g ${Pa[l.pre]||""}" data-agm="gpl" data-agk="${l.pre}" ${Z(aa?"open":"")}>
      <summary>
        <span class="ag-n">${Z(C[l.ic]||"")}<b>${l.nome}</b><span class="ag-q">${fa(l.total,"a\xE7\xE3o","a\xE7\xF5es")}</span></span
        ><span class="ag-v"
          ><span class="chip ${l.feito?"ok":""}">${l.feito} ${l.feito===1?"contemplada":"contempladas"}</span></span
        >
      </summary>
      ${aa&&E`<ul class="pl-l">
        ${F.map(c)}
      </ul>`}
    </details>`},f=a.dims.map(v).filter(Boolean);return String(E`${r}
      <section class="dx-topo panel gs-dx gs-dx-p pl-topo" aria-label="Plano de ação em números">
        <div class="dx-exec">
          <span class="dx-rot">Ações do plano contempladas</span>
          <div class="dx-exec-num"><b>${e}%</b></div>
          <div><span class="chip ${a.feito?"ok":""}">${a.feito} de ${a.total}</span></div>
          <p class="small gq-txt">
            Contemplada: tem ação da gestão feita e aprovada, ou algo registrado pelo projeto de manejo, pela fazenda ou nos números do mês.
            ${a.andamento+a.planejado>0&&E`${fa(a.andamento+a.planejado,"outra est\xE1","outras est\xE3o")} em andamento ou
            planejada${a.andamento+a.planejado===1?"":"s"}.`}
          </p>
        </div>
        <div class="dx-kpis">
          ${I(e,N(a.feito),` / ${N(a.total)}`,"itens do plano contemplados",`por a\xE7\xE3o da gest\xE3o feita e aprovada \xB7 ${N(a.relacionado)} s\xF3 com registro relacionado \xB7 ${N(a.total-a.feito-a.andamento-a.planejado-a.relacionado)} sem nada`)}
          ${I(a.total?100*(a.andamento+a.planejado)/a.total:0,N(a.andamento+a.planejado),"","em andamento ou planejadas","nas a\xE7\xF5es da gest\xE3o aprovadas","gacoes")}
          ${I(a.dims.length?100*a.dims.filter(l=>l.feito).length/a.dims.length:0,N(a.dims.filter(l=>l.feito).length),` / ${a.dims.length}`,"dimens\xF5es com a\xE7\xE3o contemplada",a.dims.some(l=>!l.feito)?"faltam: "+a.dims.filter(l=>!l.feito).map(l=>l.nome).join(", "):"todas as dimens\xF5es t\xEAm a\xE7\xE3o")}
          ${I(s.length?100*n/s.length:0,N(n),` / ${N(s.length)}`,"a\xE7\xF5es da gest\xE3o ligadas ao plano",s.length?"das aprovadas em A\xE7\xF5es":"nenhuma a\xE7\xE3o aprovada ainda","gacoes")}
        </div>
      </section>
      <section class="panel box" aria-labelledby="pl-d-t">
        <h2 class="sx c-mar" id="pl-d-t">${Z(C.alvo)}Por dimensão</h2>
        <ul class="pl-ds">
          ${a.dims.map(x)}
        </ul>
        <p class="small pl-leg">
          Na cor de cada dimensão: <span class="pl-lg1" aria-hidden="true"></span> parte cheia, contemplada;
          <span class="pl-lg2" aria-hidden="true"></span> parte clara, em andamento ou planejada
        </p>
      </section>
      <section class="panel box" aria-labelledby="pl-l-t">
        <h2 class="sx c-azul" id="pl-l-t">${Z(C.lupa)}Ações do plano</h2>
        <div class="ag-f pl-f">
          <div class="fld">
            <label for="pl-sit">Situação</label>
            <select id="pl-sit" data-agf="gpl">
              ${[["","Todas"],["feito","Contempladas"],["and","Em andamento ou planejadas"],["rel","S\xF3 com registro relacionado"],["sem","Ainda sem registro"]].map(([l,b])=>E`<option value="${l}" ${Z(l===t?"selected":"")}>${b}</option>`)}
            </select>
          </div>
          <div class="fld">
            <label for="pl-q">Procurar</label>
            <input id="pl-q" type="search" data-agq="gpl" value="${(W.agQ||{}).gpl||""}" placeholder="código, texto ou ação" />
          </div>
        </div>
        ${f.length?E`<div class="ag-l pl-gs">${f}</div>`:E`<p class="small">Nenhuma ação do plano com este filtro.</p>`}
        ${!a.registroDb&&E`<p class="small">
          Do projeto de manejo e da fazenda entra o que o tipo da atividade e o destino da produção dizem; o detalhe, registro a registro,
          aparece para quem também é do projeto.
        </p>`}
      </section>`)}var ja=window.SQC=window.SQC||{},la=ja.regras,A=ja.estado,U={},da={},ha=o=>(A.db.fotos_gestao||[]).filter(a=>a.acao===o).sort((a,e)=>(a.criado_em||"")<(e.criado_em||"")?-1:1);function za(o){return!o||!la.doCampus(A.eu)?!1:la.direcao(A.eu)||o.criado_por===A.eu.id&&o.aprovacao!=="Aprovado"}var yo=o=>ha(o).length;function ya(o,a){const e=Ma("acoes_gestao",o);if(!e)return;A.ed=null;const s=ha(o),n=za(e);G("#frm").className="fm",G("#frm").innerHTML=`<div class="fm-cab"><div><span class="fm-eye">Fotos da a\xE7\xE3o</span><h2>${O(e.titulo)}</h2></div><button type="button" class="fm-x" data-fechar aria-label="Fechar">\xD7</button></div>
   <div class="fm-corpo"><p class="fm-sub">${O(la.eixosDe(e).join(", "))} \xB7 ${O(e.situacao)}</p>
    <div class="fm-oque"><span>Evid\xEAncia</span><p>Fotos de antes, durante e depois servem de evid\xEAncia no relat\xF3rio da gest\xE3o. S\xF3 a gest\xE3o do campus v\xEA. A foto sobe reduzida e sem a localiza\xE7\xE3o gravada pelo celular. At\xE9 10 por a\xE7\xE3o.${n?"":" Depois que a Dire\xE7\xE3o-Geral aprova a a\xE7\xE3o, s\xF3 ela muda as fotos."}</p></div>
    ${s.length?`<ul class="ft-g">${s.map(t=>`<li><div class="ft-i" data-gfimg="${O(t.id)}" role="img" aria-label="${O(t.legenda||"Foto da a\xE7\xE3o")}"><span class="small">carregando\u2026</span></div>
      <div class="ft-d">${t.legenda?`<small>${O(t.legenda)}</small>`:"<small>sem legenda</small>"}
      ${n?`<button type="button" class="ab d" title="Excluir foto" data-gfotodel="${O(t.id)}">${Ja}<span class="so">Excluir foto</span></button>`:""}</div></li>`).join("")}</ul>`:'<p class="small">Nenhuma foto ainda.</p>'}
    ${n&&s.length<10?`<h3 class="fm-sec">Anexar foto</h3><div class="fields"><div class="fld w"><label for="gf_leg">Legenda (opcional)</label><input id="gf_leg" maxlength="300" placeholder="Ex.: antes da reforma; rampa pronta"></div></div>
      <div class="acts"><label class="b p imp-b">Tirar foto<input type="file" id="gf_cam" data-gfacao="${O(o)}" accept="image/*" capture="environment" class="imp-f"></label><label class="b imp-b">Escolher foto<input type="file" id="gf_arq" data-gfacao="${O(o)}" accept="image/jpeg,image/png,image/webp,image/heic" class="imp-f"></label></div>`:""}</div>
   <div class="fm-pe"><div class="err" id="ferr" role="alert"></div><div class="ok-msg" id="fok" role="status">${O(a||"")}</div><div class="frow"><button type="button" class="b" data-fechar>Fechar</button></div></div>`,G("#dlg").open?G("#frm .fm-x").focus():G("#dlg").showModal(),s.forEach(async t=>{const p=document.querySelector(`[data-gfimg="${CSS.escape(t.id)}"]`);if(p)try{U[t.id]||(U[t.id]=URL.createObjectURL(await A.api.arquivoFotoGestao(t))),p.innerHTML=`<img src="${U[t.id]}" alt="${O(t.legenda||"Foto da a\xE7\xE3o")}" loading="lazy">`}catch(m){p.innerHTML=`<span class="small">${O(m.semRede?"Sem internet: a foto aparece quando o sinal voltar.":m.message)}</span>`}})}async function Eo(o,a){if(!Ma("acoes_gestao",o)||!a)return;const s=t=>{G("#ferr").textContent=t,G("#fok").textContent=""};if(!Ka()&&navigator.onLine===!1)return s("A foto precisa de internet para subir. Guarde a foto no celular e anexe quando o sinal voltar.");let n;try{G("#fok").textContent="Preparando a foto\u2026",n=await ja.fotodia.reduzir(a)}catch(t){return s(t.message)}G("#fok").textContent="Enviando\u2026";try{const t=await A.api.enviarFotoGestao(o,n,((G("#gf_leg")||{}).value||"").trim());if(!A.eu||!A.db)return;(A.db.fotos_gestao||[]).some(p=>p.id===t.id)||(A.db.fotos_gestao=(A.db.fotos_gestao||[]).concat([t])),U[t.id]=URL.createObjectURL(n),da[t.id]=n,sa(),ya(o,"Foto anexada.")}catch(t){s(t.semRede?"Sem internet agora: a foto n\xE3o subiu. Tente de novo quando o sinal voltar.":t.message)}}async function wo(o){const a=(A.db.fotos_gestao||[]).find(e=>e.id===o);if(a)try{await A.api.excluirFotoGestao(a),A.db.fotos_gestao=(A.db.fotos_gestao||[]).filter(e=>e.id!==o),delete U[o],sa(),ya(a.acao,"Foto exclu\xEDda.")}catch(e){const s=G("#ferr");s?s.textContent=la.mensagemErro?la.mensagemErro(e):e.message:P(e.message)}}async function Ia(o){try{const a=da[o.id]||(da[o.id]=await A.api.arquivoFotoGestao(o));return await new Promise((e,s)=>{const n=new FileReader;n.onload=()=>e(n.result),n.onerror=s,n.readAsDataURL(a)})}catch{return""}}function Mo(){Object.keys(U).forEach(o=>{URL.revokeObjectURL(U[o]),delete U[o]}),Object.keys(da).forEach(o=>delete da[o])}var xa=window.SQC=window.SQC||{},ca=xa.dados,k=xa.regras,T=xa.estado,{html:S}=xa.html,z=o=>Math.round(+o||0).toLocaleString("pt-BR"),Ta=(o,a,e)=>`${z(o)} ${Math.round(o)===1?a:e}`,Ba={acoes:"a\xE7\xE3o conclu\xEDda",entregas:"entrega",parcerias:"parceria firmada",eventos:"evento ou feira",capacitados:"pessoa capacitada",servidores:"servidor novo",mudas:"muda doada",terceirizados:"a\xE7\xE3o com os terceirizados",publico:"participa\xE7\xE3o em evento ou forma\xE7\xE3o",refeitorio:"litro de leite no refeit\xF3rio"},Qa=o=>Number(o.v)===1&&Ba[o.k]?Ba[o.k]:String(o.rot).toLowerCase();function Ua(o){const a=ca.GESTAO.CICLO.ini,e=[["ciclo","Desde o in\xEDcio do ciclo",a,o]];for(let n=+a.slice(0,4)+1;n<=+o.slice(0,4);n++)e.push([String(n),String(n),`${n}-01-01`<a?a:`${n}-01-01`,`${n}-12-31`>o?o:`${n}-12-31`]);const s=new Date(o+"T12:00");return s.setFullYear(s.getFullYear()-1),e.push(["12m","\xDAltimos 12 meses",y(s)<a?a:y(s),o]),e}function Va(o){const a=Ua(y(D())).find(e=>e[0]===o);a&&(T.grel={k:a[0],de:a[2],ate:a[3]})}function Oo(o,a){const e=T.db,s=t=>String(t||"")>=o&&String(t||"")<=a,n=t=>String(t||"").slice(0,7)>=o.slice(0,7)&&String(t||"").slice(0,7)<=a.slice(0,7);return Object.assign({},e,{acoes_gestao:(e.acoes_gestao||[]).filter(t=>t.situacao==="Feito"&&String(t.fim||"")<=a?s(t.fim):!t.inicio||String(t.inicio)<=a).map(t=>t.situacao==="Feito"&&String(t.fim||"")>a?Object.assign({},t,{situacao:"Em andamento"}):t),numeros_gestao:(e.numeros_gestao||[]).filter(t=>n(t.mes)),eventos:Array.isArray(e.eventos)?e.eventos.filter(t=>s(t.data)):e.eventos,producao:Array.isArray(e.producao)?e.producao.filter(t=>s(t.data)):e.producao})}function Do(){const o=y(D());T.grel||Va("ciclo");const{de:a,ate:e,k:s}=T.grel,n=T.gNumCampus;n===void 0&&ia();const t=Oo(a,e),p=(t.acoes_gestao||[]).filter(i=>i.aprovacao==="Aprovado"),m=p.filter(i=>i.situacao==="Feito").sort((i,$)=>String(i.fim).localeCompare(String($.fim))),d=p.filter(i=>i.situacao!=="Feito").sort((i,$)=>String(i.fim||"9").localeCompare(String($.fim||"9"))),r=s==="ciclo",x=r?n||{}:{},c=k.conquistasGestao(t,x,e),v=k.planoAndamento(t,r&&n||null,e),f={};(t.numeros_gestao||[]).filter(i=>i.aprovacao==="Aprovado").forEach(i=>{const $=k.tipoIndicador(i.indicador);if($!=="custo"&&$!=="receita"&&$!=="execucao"&&$!=="anulacao")return;const R=f[i.mes]=f[i.mes]||{mes:i.mes,custo:0,receita:0,execucao:0};$==="anulacao"?R.execucao-=+i.valor||0:R[$]+=+i.valor||0});const l=Object.values(f).sort((i,$)=>i.mes<$.mes?-1:1),b=i=>l.reduce(($,R)=>$+R[i],0),F=[];for(let i=+a.slice(0,4);i<=+e.slice(0,4);i++){const $=(T.db.numeros_gestao||[]).filter(j=>j.aprovacao==="Aprovado"&&String(j.mes||"").slice(0,4)===String(i)),R=$.filter(j=>k.tipoIndicador(j.indicador)==="orcamento").sort((j,B)=>j.mes<B.mes?1:-1)[0];if(!R)continue;const oa=$.filter(j=>k.tipoIndicador(j.indicador)==="execucao").reduce((j,B)=>j+(+B.valor||0),0)-$.filter(j=>k.tipoIndicador(j.indicador)==="anulacao").reduce((j,B)=>j+(+B.valor||0),0),pa=j=>$.filter(B=>k.tipoIndicador(B.indicador)===j).reduce((B,Ya)=>B+(+Ya.valor||0),0);F.push([i,(+R.valor||0)+pa("credito")-pa("corte"),oa])}const aa=m.map(i=>[i,ha(i.id)[0]]).filter(i=>i[1]).slice(-12),Ea=i=>k.planoDe("acoes_gestao",i).join(", ")||"\u2014",Wa=Ua(o),Ha=S`<div class="rel-topo noprint">
    <div class="rel-per" role="group" aria-label="Período do relatório">
      ${Wa.map(([i,$])=>S`<button type="button" class="b s${i===s?" on":""}" data-grp="${i}" aria-pressed="${i===s}">${$}</button>`)}
    </div>
    <div class="rel-bts acts">
      <button type="button" class="b" data-print>Imprimir</button><button type="button" class="b" data-relpdf>Compartilhar PDF</button
      ><button type="button" class="b p" data-relword>Baixar para o Word</button>
    </div>
  </div>`,H=(i,$,R)=>$.length?S`<div class="scroll" role="region" aria-label="${i.join(", ")}" tabindex="0">
          <table>
            <thead>
              <tr>
                ${i.map(oa=>S`<th>${oa}</th>`)}
              </tr>
            </thead>
            <tbody>
              ${$.map(oa=>S`<tr>
                    ${oa.map(pa=>S`<td>${pa}</td>`)}
                  </tr>`)}
            </tbody>
          </table>
        </div>`:S`<p>${R}</p>`,Xa=S`<div class="rel gr-rel">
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
        ${c.texto?s==="ciclo"?c.texto:c.texto.replace(/^Desde [0-9/]+,/,`De ${h(a)} a ${h(e)},`):"Nenhuma a\xE7\xE3o da gest\xE3o foi conclu\xEDda e aprovada neste per\xEDodo."}
      </p>
      <p>
        ${Ta(m.length,"a\xE7\xE3o conclu\xEDda","a\xE7\xF5es conclu\xEDdas")} no período e ${Ta(d.length,"a\xE7\xE3o","a\xE7\xF5es")} em andamento ou
        planejadas. ${v.feito} das ${v.total} ações do plano de ação da gestão foram contempladas por ações da gestão concluídas e
        aprovadas${v.relacionado>0&&S`; outras ${v.relacionado} têm só registro relacionado (números do mês, projeto de manejo ou fazenda), que não é conferido
        contra o plano`}.
      </p>
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>2. Plano de ação da gestão</h3>
      <p>
        Ação do plano contemplada: tem ação da gestão concluída e aprovada no período, ligada a ela por quem lançou e conferida pela
        Direção-Geral. Registro relacionado: algo do projeto de manejo, da fazenda ou dos números do mês que as palavras ou o tipo ligam a
        ela; mostra atividade, mas não comprova o cumprimento.
      </p>
      ${H(["Dimens\xE3o","Contempladas","Em andamento ou planejadas","S\xF3 registro relacionado","Total"],v.dims.map(i=>[i.nome,z(i.feito),z(i.andamento+i.planejado),z(i.relacionado),z(i.total)]).concat([["Total",z(v.feito),z(v.andamento+v.planejado),z(v.relacionado),z(v.total)]]),"")}
      <h4>Ações do plano contempladas</h4>
      ${H(["C\xF3digo","A\xE7\xE3o do plano","O que contemplou"],v.dims.flatMap(i=>i.itens).filter(i=>i.estado==="feito").map(i=>[i.cod,i.texto,i.acoes.filter($=>$.situacao==="Feito").map($=>$.titulo).join("; ")]),"Nenhuma a\xE7\xE3o do plano contemplada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>3. O que ficou pronto</h3>
      ${H(["Eixo","A\xE7\xE3o","Pronta em","Custo","Plano"],m.map(i=>[k.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:""),h(i.fim),i.custo?L(i.custo):"\u2014",Ea(i)]),"Nenhuma a\xE7\xE3o conclu\xEDda e aprovada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>4. Em andamento e planejado</h3>
      ${H(["Eixo","A\xE7\xE3o","Situa\xE7\xE3o","Prazo","Plano"],d.map(i=>[k.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:""),i.situacao,i.fim?h(i.fim):"\u2014",Ea(i)]),"Nenhuma a\xE7\xE3o em andamento ou planejada aprovada.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>5. Custo, arrecadação e orçamento</h3>
      ${H(["M\xEAs","Custo de manuten\xE7\xE3o","Arrecada\xE7\xE3o pr\xF3pria","Despesa executada"],l.map(i=>[ea(i.mes),L(i.custo),L(i.receita),L(i.execucao)]).concat(l.length?[["Total",L(b("custo")),L(b("receita")),L(b("execucao"))]]:[]),"Nenhum n\xFAmero do m\xEAs aprovado no per\xEDodo.")}
      ${F.length>0&&S`<h4>Execução do orçamento</h4>
        ${H(["Ano","Or\xE7amento (LOA)","Executado","%"],F.map(([i,$,R])=>[String(i),L($),L(R),$?Math.round(100*R/$)+"%":"\u2014"]),"")}`}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>6. O campus em números</h3>
      ${n&&!r?S`<ul>
              ${c.destaques.map(i=>S`<li>${i.un==="R$"?L(i.v):z(i.v)} ${Qa(i)}${i.sub?` (${i.sub})`:""}</li>`)}
            </ul>
            <p>
              Os números da fazenda, do viveiro e do projeto de manejo saem só no relatório desde o início do ciclo: o servidor entrega o
              total desde ${h(ca.GESTAO.CICLO.ini)}, não por período.
            </p>`:n?S`<ul>
                ${c.destaques.map(i=>S`<li>${i.un==="R$"?L(i.v):z(i.v)} ${Qa(i)}${i.sub?` (${i.sub})`:""}</li>`)}
              </ul>
              <p>Os números da fazenda, do viveiro e do projeto de manejo valem desde ${h(ca.GESTAO.CICLO.ini)}, como nas abas deles.</p>`:S`<p>Os números da fazenda e do projeto de manejo aparecem depois que o banco os entregar (script 24 ou mais novo).</p>`}
    </section>
    ${aa.length>0&&S`<section class="panel rel-doc rs gr-s">
      <h3>7. Fotos das ações concluídas</h3>
      <ul class="gr-fotos">
        ${aa.map(([i,$])=>S`<li>
              <figure data-relfoto="${$.id}" data-grfoto="${$.id}">
                <span class="small">carregando a foto…</span>
                <figcaption>${i.titulo} · pronta em ${h(i.fim)}${$.legenda?` \xB7 ${$.legenda}`:""}</figcaption>
              </figure>
            </li>`)}
      </ul>
    </section>`}
    <div class="panel rel-doc rd-ass" role="group" aria-label="Assinatura">
      <p class="rd-ass-d">Apodi/RN, ${h(o)}.</p>
      <div class="rd-ass-g">
        <div class="rd-ass-b">
          <span class="rd-ass-l" aria-hidden="true"></span><b>${k.direcao(T.eu)&&T.eu.nome?T.eu.nome:""}</b
          ><span>Direção-Geral do IFRN Campus Apodi</span>
        </div>
      </div>
    </div>
  </div>`;return setTimeout(Ro,0),String(S`<div class="head dx-cab gs-cab noprint">
        <div>
          <h2>Relatório da gestão</h2>
          <p>Para o Conselho Escolar, a prestação de contas e a reitoria: monte por período, confira e baixe em PDF ou Word.</p>
        </div>
      </div>
      ${Ha} ${Xa}`)}async function Ro(){for(const o of document.querySelectorAll("#view .gr-rel [data-grfoto]")){if(o.querySelector("img")||o.dataset.erro)continue;const a=(T.db.fotos_gestao||[]).find(t=>t.id===o.dataset.grfoto),e=a?await Ia(a):"",s=o.querySelector("span.small");if(!e){o.dataset.erro="1",s&&(s.textContent="A foto n\xE3o carregou.");continue}const n=document.createElement("img");n.src=e,n.alt=(o.querySelector("figcaption")||{}).textContent||"Foto da a\xE7\xE3o",s&&s.replaceWith(n)}}export{wa as IC_EIXO,ya as abrirFotosGestao,I as anel,Eo as anexarFotoGestao,vo as aprovarVarios,ia as carregarNumerosCampus,Co as copiarConquistas,fo as decidir,Va as escolherPeriodo,Mo as esquecerFotosGestao,wo as excluirFotoGestao,Ia as fotoParaRelatorio,ha as fotosDe,La as marcados,bo as marcarTodos,yo as nFotos,za as podeFoto,X as rsCurto,ho as telaGAcessos,mo as telaGAcoes,go as telaGAprovar,xo as telaGConquistas,uo as telaGNumeros,lo as telaGPainel,jo as telaGPlano,Do as telaGRelatorio,ra as todos};
