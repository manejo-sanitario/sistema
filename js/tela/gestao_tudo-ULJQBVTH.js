import{$ as N,IC_EIXO as Ea,IC_LIXO as Qa,IC_SX as x,brl as _,by as Ma,demo as Ua,dt as f,esc as O,gravarRegistro as Oa,hoje as w,iso as S,link as wa,mesExtenso as aa,render as oa,secoesDaDirecao as Va,tabela as xa,toast as F}from"./chunk-VGJ62E2B.js";var da=window.SQC=window.SQC||{},Ca=da.dados,C=da.regras,g=da.estado,{html:u,cru:E}=da.html,B=o=>_(o).replace("R$ ","R$\xA0"),U=(o,a,s)=>`${o.toLocaleString("pt-BR")} ${o===1?a:s}`,Da={acao:["A\xE7\xE3o","bandeira"],divulgacao:["Divulga\xE7\xE3o","olho"],parceria:["Parceria","gente"]},Wa={gconquistas:"Ver as conquistas",gacoes:"Ir para A\xE7\xF5es",gnumeros:"Ir para N\xFAmeros do m\xEAs"},sa=o=>C.rsCurto(o),k=(o,a,s,e,n,t)=>{const m=2*Math.PI*18,p=Math.max(0,Math.min(100,Math.round(o||0))),d=u`<span class="dx-kpi-topo"
      ><span class="dx-anel" aria-hidden="true"
        ><svg viewBox="0 0 44 44" width="52" height="52" focusable="false">
          <circle cx="22" cy="22" r="18" class="tr" />
          ${p>0&&u`<circle
            cx="22"
            cy="22"
            r="18"
            class="pg"
            stroke-dasharray="${(m*p/100).toFixed(2)} ${m.toFixed(2)}"
            transform="rotate(-90 22 22)"
          />`}</svg
        ><b>${p}%</b></span
      ><span class="dx-kpi-n"><b>${a}</b><small>${s}</small></span></span
    ><span class="dx-kpi-r">${e}</span><span class="medidor fino" aria-hidden="true"><i style="width:${p}%"></i></span
    ><span class="dx-kpi-s">${n}</span>`;return t?u`<button type="button" class="dx-kpi" data-tab="${t}">${d}</button>`:u`<div class="dx-kpi">${d}</div>`};function Ha(o){const a=o.ciclo,s=[];for(let n=+a.ini.slice(0,4);n<=+a.fim.slice(0,4);n++)s.push(n);const e=+S(w()).slice(0,4);return u`<div class="head dx-cab gs-cab">
    <div>
      <h2>Gestão do campus</h2>
      <p>
        Ciclo de ${f(a.ini)} a ${f(a.fim)} · ${a.pct}% do tempo ·
        ${a.faltam>1?`faltam ${a.faltam.toLocaleString("pt-BR")} dias`:a.faltam===1?"falta 1 dia":"encerrado"}
      </p>
    </div>
    <div
      class="linha-tempo-mini"
      role="img"
      aria-label="${`Ano ${Math.max(1,Math.min(s.length,e-s[0]+1))} de ${s.length} do ciclo`}"
      style="--n:${s.length}"
    >
      ${s.map(n=>u`<span class="${n<e?"passou":n===e?"agora":""}" title="${n}"></span>`)}
    </div>
  </div>`}function Xa(o,a){const s=C.direcao(g.eu),e=S(w()),n=[];s&&o.esperando>0&&n.push(["pend","Aprovar",`${U(o.esperando,"lan\xE7amento espera","lan\xE7amentos esperam")} a sua aprova\xE7\xE3o`,"S\xF3 entra no painel o que a Dire\xE7\xE3o-Geral aprova.","","gaprovar"]);const t=s?0:(g.db.acoes_gestao||[]).concat(g.db.numeros_gestao||[]).filter(d=>d.aprovacao==="Enviado"&&d.criado_por===g.eu.id).length;t&&n.push(["pend","Aprova\xE7\xE3o",`${U(t,"lan\xE7amento seu","lan\xE7amentos seus")} esperando aprova\xE7\xE3o da Dire\xE7\xE3o-Geral`,"Entra no painel assim que for aprovado.","","gacoes"]),(g.db.acoes_gestao||[]).filter(d=>d.aprovacao==="Devolvido"&&(s||d.criado_por===g.eu.id)).forEach(d=>n.push(["pend","Devolvido",d.titulo,d.motivo||"Corrija e envie de novo.","","gacoes"])),(g.db.acoes_gestao||[]).filter(d=>d.aprovacao==="Aprovado"&&d.situacao!=="Feito"&&d.fim&&d.fim<e).sort((d,l)=>d.fim<l.fim?-1:1).forEach(d=>n.push(["bad","Prazo vencido",d.titulo,`${C.eixosDe(d).join(", ")}${d.setor?" \xB7 "+d.setor:""}`,d.fim,"gacoes"]));const m=(()=>{const d=new Date(e+"T12:00");return d.setDate(1),d.setMonth(d.getMonth()-1),S(d).slice(0,8)+"01"})();m>=Ca.GESTAO.CICLO.ini.slice(0,8)+"01"&&!(g.db.numeros_gestao||[]).some(d=>d.mes===m&&C.tipoIndicador(d.indicador)==="custo")&&n.push(["pend","N\xFAmeros do m\xEAs",`Nenhum custo lan\xE7ado em ${aa(m)}`,"Energia, \xE1gua e contratos do m\xEAs passado: a fatura chega no come\xE7o do m\xEAs.","","gnumeros"]),a&&a.semConsumo&&n.push(["pend","Carbono","Consumos do m\xEAs ainda n\xE3o lan\xE7ados","Sem os kWh e os litros de combust\xEDvel, o balan\xE7o de carbono conta s\xF3 o rebanho.","","gnumeros"]);const p=d=>{const l=Math.round((new Date(d+"T12:00")-new Date(e+"T12:00"))/864e5);return l<0?`venceu h\xE1 ${U(-l,"dia","dias")}`:l===0?"hoje":`em ${U(l,"dia","dias")}`};return u`<section class="at panel ${n.some(d=>d[0]==="bad")?"crit":n.length?"pend":""}" aria-label="O que pede atenção">
    <div class="at-cab">
      <h2 class="sx c-terra">${E(x.atencao)}O que pede atenção</h2>
      <span class="chip">${n.length?U(n.length,"aviso","avisos"):"nada pendente"}</span>
    </div>
    ${n.length?u`<div class="at-col" aria-hidden="true"><span>Problema</span><span>Prazo</span><span></span></div>
          <ul class="at-lista">
            ${n.slice(0,10).map(d=>u`<li class="at-item ${d[0]}">
                  <div class="at-txt">
                    <span class="at-tag">${d[0]==="bad"?"Urgente":"Aten\xE7\xE3o"} · ${d[1]}</span><b>${d[2]}</b
                    ><span class="small">${d[3]}</span>
                  </div>
                  <div class="at-prazo">${d[4]?u`${f(d[4])}<small>${p(d[4])}</small>`:"\u2014"}</div>
                  <div class="at-acao"><button class="b res" data-tab="${d[5]}">Resolver</button></div>
                </li>`)}
          </ul>`:u`<p class="small">Nada esperando aprovação, nenhum prazo vencido, números do mês passado lançados.</p>`}
  </section>`}function Ya(o){if(o===void 0)return u`<section class="panel box gs-sug">
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;const a=C.sugestoesGestao(g.db,o||{},S(w())),s=e=>u`<li class="gs-sg ${e.tipo}">
      <span class="gs-sg-i" aria-hidden="true">${E(x[Da[e.tipo][1]])}</span>
      <div>
        <span class="gs-sg-t">${Da[e.tipo][0]}</span><b>${e.titulo}</b>
        <p>${e.porque}</p>
        ${e.aba&&u`<button type="button" class="b gs-sg-b" data-tab="${e.aba}">${Wa[e.aba]}</button>`}
      </div>
    </li>`;return u`<section class="panel box gs-sug" aria-labelledby="gs-sug-t">
    <div class="at-cab">
      <h2 class="sx c-roxo" id="gs-sug-t">${E(x.lupa)}Sugestões para a gestão</h2>
      <span class="chip">${a.length?U(a.length,"sugest\xE3o","sugest\xF5es"):"sem dados ainda"}</span>
    </div>
    <p class="small">Ações, divulgação e parcerias tiradas do que já foi lançado no sistema: cada uma diz o número de onde veio.</p>
    ${a.length?u`<ul class="gs-sgs">
            ${a.slice(0,6).map(s)}
          </ul>
          ${a.length>6&&u`<details class="dx-como gs-sg-mais">
            <summary>Ver as outras ${a.length-6}</summary>
            <ul class="gs-sgs">
              ${a.slice(6).map(s)}
            </ul>
          </details>`}`:u`<p>As sugestões aparecem quando houver ações, números do mês, produção ou atividades lançados.</p>`}
  </section>`}function Ja(o){if(o===void 0)return"";const a=C.conquistasGestao(g.db,o||{},S(w())),s=a.marcos.filter(n=>n.feito).reduce((n,t)=>n+(t.de||1),0),e=a.linha[0]&&a.linha[0].itens[0];return u`<section class="panel box gs-cq" aria-labelledby="gs-cq-t">
    <div class="at-cab">
      <h2 class="sx c-ouro" id="gs-cq-t">${E(x.bandeira)}Conquistas do ciclo</h2>
      <span class="chip ${s?"ok":""}">${U(s,"marco alcan\xE7ado","marcos alcan\xE7ados")}</span>
    </div>
    <p>${a.texto||"Quando uma a\xE7\xE3o for marcada como feita e aprovada, ela vira conquista."}</p>
    ${e&&u`<p class="small">A mais recente: ${e.titulo} (${f(e.fim)}).</p>`}
    <div class="acts gs-cq-a"><button type="button" class="b p" data-tab="gconquistas">Ver as conquistas</button></div>
  </section>`}function Ka(o){const a=C.planoAndamento(g.db,o||null,S(w())),s=a.total?Math.round(100*a.feito/a.total):0,e=a.dims.slice().sort((n,t)=>n.feito/n.total-t.feito/t.total)[0];return u`<section class="panel box gs-pl" aria-labelledby="gs-pl-t">
    <h3 class="sx c-mar" id="gs-pl-t">${E(x.alvo)}Plano de ação da gestão</h3>
    <p class="gs-pl-n"><b>${a.feito}</b> de ${a.total} ações do plano contempladas (${s}%)</p>
    <span class="medidor" role="img" aria-label="${`${s}% das a\xE7\xF5es do plano contempladas`}"><i style="width:${s}%"></i></span>
    <p class="small">
      ${a.andamento+a.planejado>0&&`${a.andamento+a.planejado} em andamento ou planejadas. `}${e&&`Dimens\xE3o com menos: ${e.nome} (${e.feito} de ${e.total}).`}
    </p>
    <div class="acts gs-cq-a"><button type="button" class="b" data-tab="gplano">Ver o plano</button></div>
  </section>`}function Za(o){const a=o.orcamento,s=e=>B(e);return u`<section class="panel box gs-orc" aria-labelledby="gs-orc-t">
    <h3 class="sx c-ouro" id="gs-orc-t">${E(x.moeda)}Orçamento de ${a.ano}</h3>
    ${a.previsto>0?u`<p class="gs-pl-n"><b>${a.pct}%</b> executado · ${a.tempo}% do ano até o mês passado</p>
          <div class="medidor gs-orc-m" role="img" aria-label="${`Executado ${a.pct}% do or\xE7amento; ${a.tempo}% do ano at\xE9 o m\xEAs passado`}">
            <i style="width:${Math.min(100,a.pct)}%"></i><span class="gs-orc-t" style="left:${a.tempo}%"></span>
          </div>
          <p class="small">
            ${s(a.executado)} de
            ${s(a.previsto)}${a.meses?` \xB7 despesa de ${a.meses} ${a.meses===1?"m\xEAs":"meses"} lan\xE7ada`:""}.
            ${a.pct+10<a.tempo?"A execu\xE7\xE3o est\xE1 atr\xE1s do tempo do ano: vale conferir o que falta empenhar.":a.pct>a.tempo+10?"A execu\xE7\xE3o est\xE1 \xE0 frente do tempo do ano: confira se o or\xE7amento chega ao fim do ano.":"A execu\xE7\xE3o acompanha o tempo do ano."}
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
  </section>`}function ao(o){if(o===void 0)return u`<div class="esq-l" aria-busy="true"><span></span><span></span><span></span></div>`;if(!o)return u`<p class="small">Os números da fazenda e do manejo aparecem aqui depois que o script 24 for rodado no banco.</p>`;const a=o.manejo||{},s=o.mudas||{},e=c=>(Math.round((+c||0)*10)/10).toLocaleString("pt-BR",{maximumFractionDigits:1}),n=[],t={L:"litros",kg:"kg",tonelada:"t",d\u00FAzia:"d\xFAzias",unidade:"unidades",cacho:"cachos"},m=c=>t[c]||c,p={};(o.producao||[]).forEach(c=>(p[c.tipo]=p[c.tipo]||[]).push(c)),Object.keys(p).forEach(c=>{const v=p[c].sort((b,L)=>(+L.qtd||0)-(+b.qtd||0)),q=v.filter(b=>+b.refeitorio).map(b=>`${e(b.refeitorio)} ${m(b.unidade)}`),r=v.filter(b=>+b.doacao).map(b=>`${e(b.doacao)} ${m(b.unidade)}`);n.push([c==="Colheita"?"Frutas e colheita":c,`${e(v[0].qtd)} ${m(v[0].unidade)}`,[v.length>1?"tamb\xE9m "+v.slice(1).map(b=>`${e(b.qtd)} ${m(b.unidade)}`).join(" e "):"",q.length?`no refeit\xF3rio: ${q.join(" e ")}`:"",r.length?`doados: ${r.join(" e ")}`:"",v.some(b=>+b.descarte)?`descartado ou perdido: ${v.filter(b=>+b.descarte).map(b=>`${e(b.descarte)} ${m(b.unidade)}`).join(" e ")}`:""].filter(Boolean).join(" \xB7 ")])}),(+s.semeadas||+s.doadas)&&n.push(["Mudas do viveiro",`${e(s.doadas)} doadas`,`${e(s.semeadas)} semeadas${+s.municipios?` \xB7 ${e(s.municipios)} ${+s.municipios==1?"munic\xEDpio":"munic\xEDpios"}`:""}`]);const d=c=>c.especie==="Abelha"||/apicultura/i.test(String(c.setor||"")),l=(o.plantel||[]).filter(c=>!d(c)).reduce((c,v)=>c+(+v.qtd||0),0),h=(o.plantel||[]).filter(d).reduce((c,v)=>c+(+v.qtd||0),0);return(l||h)&&n.push(["Rebanho hoje",`${e(l)} ${l===1?"animal":"animais"}${h?` e ${e(h)} ${h===1?"caixa":"caixas"} de abelha`:""}`,(o.plantel||[]).map(c=>`${c.setor}: ${e(c.qtd)}`).join(" \xB7 ")]),(+a.aplicacoes||+a.famacha||+a.opg||+a.cmt)&&n.push(["Sanidade do rebanho",`${e(a.aplicacoes)} aplica\xE7\xF5es`,`${e(a.famacha)} avalia\xE7\xF5es FAMACHA \xB7 ${e(a.opg)} OPG \xB7 ${e(a.cmt)} CMT${+a.protocolos?` \xB7 ${e(a.protocolos)} protocolos aprovados`:""}`]),+a.atividades&&n.push(["Forma\xE7\xE3o e extens\xE3o",`${e(a.atividades)} atividades`,`${e(a.publico)} participa\xE7\xF5es${+a.estudantes?` \xB7 ${e(a.estudantes)} estudantes`:""}${+a.agricultores?` \xB7 ${e(a.agricultores)} agricultores`:""}${+a.mulheres?` \xB7 ${e(a.mulheres)} mulheres`:""}`]),n.length?u`<ul class="hj-l gs-cn">
          ${n.map(c=>u`<li>
                <span><b>${c[0]}</b><small>${c[2]}</small></span
                ><span class="gs-cn-v">${c[1]}</span>
              </li>`)}
        </ul>
        <p class="small">
          Desde ${f(Ca.GESTAO.CICLO.ini)}, como a Fazenda-escola e o projeto de manejo registraram: os mesmos números das abas Produção,
          Viveiro e do projeto, no mesmo período. Não é preciso lançar de novo.
        </p>`:u`<p class="small">Ainda não há produção nem manejo registrados no sistema.</p>`}function oo(){const o=C.resumoGestao(g.db,S(w())),a=g.gNumCampus;a===void 0&&na();const s=a?C.balancoCarbono(a,g.db.numeros_gestao||[],S(w())):null,e=o.feito+o.andamento+o.planejado,n=e?100*o.feito/e:0,t=o.eixos.filter(c=>c.feito+c.andamento+c.planejado>0).length,m=a&&a.mudas||{},p=e?n>=o.ciclo.pct?["ok","No ritmo do ciclo"]:["f","Abaixo do ritmo do ciclo"]:["","Nada aprovado ainda"],d=c=>{const v=c.feito+c.andamento+c.planejado,q=r=>v?Math.round(r/v*100):0;return u`<li class="gs-er">
      <span class="gs-er-n">${E(Ea[c.ic]||"")}<b>${c.nome}</b></span>
      <span class="gs-bar" role="img" aria-label="${`${c.feito} feitas, ${c.andamento} em andamento, ${c.planejado} planejadas`}"
        ><i class="gs-b1" style="width:${q(c.feito)}%"></i><i class="gs-b2" style="width:${q(c.andamento)}%"></i
        ><i class="gs-b3" style="width:${q(c.planejado)}%"></i
      ></span>
      <span class="gs-er-q"
        >${v?`${c.feito} de ${v} feitas`:"nenhuma ainda"}${c.atrasado>0?u` · <span class="chip bad">${c.atrasado} com prazo vencido</span>`:""}</span
      >
    </li>`},l=o.porMes.slice(-12),h=l.length?u`<div class="gs-tmw" role="region" aria-label="Custo e arrecadação por mês" tabindex="0">
          <table class="gs-tm" data-semcartao>
            <thead>
              <tr>
                <th>Mês</th>
                <th class="n">Custo</th>
                <th class="n">Arrecadação</th>
              </tr>
            </thead>
            <tbody>
              ${l.slice().reverse().map(c=>u`<tr>
                      <td>${aa(c.mes)}</td>
                      <td class="n">${B(c.custo)}</td>
                      <td class="n">${B(c.receita)}</td>
                    </tr>`)}
            </tbody>
          </table>
        </div>
        <p class="small">No ciclo: custo ${B(o.custoMeses)} · arrecadação ${B(o.receitaMeses)}</p>`:u`<p class="small">Nenhum número do mês aprovado ainda. Lance em “Números do mês”.</p>`;return String(u`${Ha(o)}
      ${g.api&&g.api.semGestao&&u`<div class="banner">
        <span><b>Falta o script 19 no banco.</b> Rode <code>19_gestao_do_campus.sql</code> no SQL Editor do Supabase.</span>
      </div>`}
      ${Xa(o,s)}
      <section class="dx-topo panel gs-dx gs-dx-p" aria-label="Indicadores da gestão">
        <div class="dx-exec">
          <span class="dx-rot">Ações do ciclo concluídas</span>
          <div class="dx-exec-num"><b>${Math.round(n)}%</b></div>
          <div><span class="chip ${p[0]}">${p[1]}</span></div>
          <div class="medidor" role="img" aria-label="${`Conclu\xEDdas ${Math.round(n)}%, tempo do ciclo ${o.ciclo.pct}%`}">
            <i class="${p[0]}" style="width:${Math.min(100,n)}%"></i><b style="left:${o.ciclo.pct}%"></b>
          </div>
          <p class="dx-exec-sub">
            <span><b>${o.feito}</b> de ${e} ações aprovadas</span><span>Tempo do ciclo: <b>${o.ciclo.pct}%</b></span>
          </p>
          <details class="dx-como">
            <summary>Como é calculado</summary>
            <p>
              Ações feitas sobre todas as aprovadas (feitas, em andamento e planejadas). O traço na barra é quanto do ciclo de quatro anos
              já passou: ficar à frente dele é estar no ritmo. Só conta o que a Direção-Geral aprovou.
            </p>
          </details>
        </div>
        <div class="dx-kpis">
          ${k(100*t/o.eixos.length,t,` / ${o.eixos.length}`,"eixos com a\xE7\xE3o lan\xE7ada",`${o.andamento} em andamento \xB7 ${o.planejado} planejadas`,"gacoes")}
          ${k(o.custoAcoes?Math.min(100,100*o.economia/o.custoAcoes):0,sa(o.economia),"","de economia por ano com as a\xE7\xF5es",`investidos ${sa(o.custoAcoes)}`,"gacoes")}
          ${k(o.custoMeses?100*o.receitaMeses/o.custoMeses:0,sa(o.receitaMeses),"","de arrecada\xE7\xE3o pr\xF3pria no ciclo",`custo de manuten\xE7\xE3o ${sa(o.custoMeses)}`,"gnumeros")}
          ${k(+m.semeadas?100*(+m.doadas||0)/+m.semeadas:0,(+m.doadas||0).toLocaleString("pt-BR"),"","mudas doadas pelo viveiro",`${(+m.municipios||0).toLocaleString("pt-BR")} munic\xEDpios \xB7 ${(+m.semeadas||0).toLocaleString("pt-BR")} semeadas`)}
        </div>
      </section>
      ${Ja(a)}
      <div class="two">${Ka(a)} ${Za(o)}</div>
      ${Ya(a)}
      <div class="two">
        <section class="panel box" aria-labelledby="gs-cn-t">
          <h3 class="sx c-azul" id="gs-cn-t">${E(x.casa)}O campus em números</h3>
          ${ao(a)}
        </section>
        ${so(a)}
      </div>
      <details class="dx-mais" id="gs-mais" ${g.gsMais?" open":""}>
        <summary>
          <span class="dx-mais-i" aria-hidden="true">${E(x.grafico)}</span
          ><span class="dx-mais-t"
            ><b>Eixos e custos em detalhe</b
            ><small>Quanto cada eixo da gestão já fez, ação por ação, e o custo e a arrecadação do campus mês a mês.</small></span
          ><span class="dx-mais-v" aria-hidden="true"
            ><span class="dx-mais-a">Ver os eixos e custos</span><span class="dx-mais-f">Esconder</span></span
          >
        </summary>
        <div class="two">
          <section class="panel box">
            <h3 class="sx c-mar">${E(x.alvo)}Por eixo</h3>
            <ul class="gs-ers">
              ${o.eixos.map(d)}
            </ul>
            <p class="gs-leg">
              <span><i class="gs-b1"></i> feitas</span><span><i class="gs-b2"></i> em andamento</span
              ><span><i class="gs-b3"></i> planejadas</span>
            </p>
          </section>
          <section class="panel box">
            <h3 class="sx c-terra2">${E(x.grafico)}Custo e arrecadação por mês</h3>
            ${h}
          </section>
        </div>
      </details> `)}var H=o=>(o>=100?Math.round(o):Math.round(o*10)/10).toLocaleString("pt-BR"),ea=(o,a,s)=>s(o)===s(a)?s(o):`${s(o)} a ${s(a)}`,ta=o=>Math.round(o).toLocaleString("pt-BR");function so(o){const a=u`<h3 class="sx c-verde" id="gs-co2-t">${E(x.nuvem)}Balanço de carbono (estimativa)</h3>`;if(o===void 0)return u`<section class="panel box gs-co2">
      ${a}
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;if(!o)return u`<section class="panel box gs-co2" aria-labelledby="gs-co2-t">
      ${a}
      <p class="small">Aparece aqui depois que o script 22 for rodado no banco.</p>
    </section>`;const s=C.balancoCarbono(o,g.db.numeros_gestao||[],S(w())),e=Ca.CARBONO,n=s.rebanho.filter(p=>p.t>0).map(p=>[`Rebanho: ${p.setor}`,`${ta(p.qtd)} ${p.qtd===1?"animal":"animais"} \xB7 metano da digest\xE3o`,p.t]).concat(s.consumos.filter(p=>p.meses>0).map(p=>[p.indicador.replace(/ \(.*\)$/,""),`${ta(p.quantidadeAno)} ${p.unidade} por ano${p.meses<12?` (m\xE9dia de ${p.meses} ${p.meses===1?"m\xEAs":"meses"})`:""}`,p.t])),t=`de ${Math.round(s.sob[0]*100)}% a ${Math.round(s.sob[s.sob.length-1]*100)}% vingando`,m=s.emite<=0?u`<p class="gs-co2-v">Ainda sem dados: o rebanho vem da Fazenda-escola e os consumos de “Números do mês”.</p>`:s.neutro?u`<p class="gs-co2-v">
            <span class="chip ok">Carbono neutro (estimativa)</span> As árvores plantadas no campus e as mudas de árvore distribuídas
            capturam mais do que ele emite.
          </p>`:u`<p class="gs-co2-v">
            <span class="chip f">${s.talvez?"Perto de neutro":"Ainda n\xE3o \xE9 carbono neutro"}</span> Faltam
            <b>${ea(s.faltaMin,s.faltaMax,H)} t de CO₂e por ano</b>: plantar no campus ou distribuir
            <b>${ea(s.mudasMin,s.mudasMax,ta)} mudas de árvore</b> fecharia a conta.
          </p>`;return u`<section class="panel box gs-co2" aria-labelledby="gs-co2-t">
    ${a} ${m}
    <ul class="hj-l gs-cn">
      ${n.map(p=>u`<li>
            <span><b>${p[0]}</b><small>${p[1]}</small></span
            ><span class="gs-cn-v">${H(p[2])} t</span>
          </li>`)}
      <li class="gs-co2-tot">
        <span><b>Emite por ano</b></span
        ><span class="gs-cn-v">${H(s.emite)} t</span>
      </li>
      <li>
        <span
          ><b>Captura das árvores plantadas no campus</b
          ><small>${ta(s.arvoresCampus)} ${s.arvoresCampus===1?"muda":"mudas"} · ${t}</small></span
        ><span class="gs-cn-v">${ea(s.capCampus[0],s.capCampus[1],H)} t</span>
      </li>
      <li>
        <span
          ><b>Captura das mudas de árvore distribuídas</b
          ><small>${ta(s.arvoresDoadas)} ${s.arvoresDoadas===1?"muda doada":"mudas doadas"} · ${t}</small></span
        ><span class="gs-cn-v">${ea(s.capDoadas[0],s.capDoadas[1],H)} t</span>
      </li>
      <li class="gs-co2-tot">
        <span><b>Captura por ano</b></span
        ><span class="gs-cn-v">${ea(s.capMin,s.capMax,H)} t</span>
      </li>
    </ul>
    <details class="dx-como gs-co2-d">
      <summary>Como a conta é feita</summary>
      <p>
        Em toneladas de CO₂ equivalente por ano. Rebanho: animais ativos × metano da digestão por cabeça (IPCC 2019: bovino de leite
        ${e.ENTERICA.Bovino} kg, caprino e ovino ${e.ENTERICA.Caprino} kg, suíno ${e.ENTERICA.Su\u00EDno} kg) × ${e.GWP_CH4}. Energia: kWh ×
        ${String(e.CONSUMO["Energia consumida (kWh)"]).replace(".",",")} kg (fator médio da rede, MCTI, 2023); diesel
        ${String(e.CONSUMO["Diesel consumido (litros)"]).replace(".",",")} kg e gasolina
        ${String(e.CONSUMO["Gasolina consumida (litros)"]).replace(".",",")} kg por litro (só a parte fóssil); gás
        ${String(e.CONSUMO["G\xE1s de cozinha (kg)"]).replace(".",",")} kg por kg. Captura: as mudas de árvore plantadas no campus e as doadas
        para plantio fora dele (como o CO₂ da aba Viveiro), com o CO₂ da espécie em 20 anos ÷ 20. As doadas são plantadas e cuidadas por
        quem recebeu: entram na conta como contribuição do viveiro, e quem recebeu pode contá-las também. Fora da conta: esterco, adubo,
        árvores que já existiam e o solo. É estimativa com fatores públicos, não inventário certificado nem crédito de carbono.
      </p>
    </details>
  </section>`}function na(){g.gBuscando||(g.gBuscando=!0,g.api.numerosCampus().catch(()=>null).then(o=>{g.gBuscando=!1,g.mudar({gNumCampus:o?C.ajustarNumerosCampus(o):null})}))}var eo=()=>g.eu&&g.eu.orgao?"setor:"+g.eu.orgao:"",to=()=>xa("acoes_gestao",null,eo()),no=()=>xa("numeros_gestao");function io(){const o=[].concat((g.db.acoes_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["acoes_gestao",n])).concat((g.db.numeros_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["numeros_gestao",n])),a=n=>(g.db.pessoas.find(t=>t.id===n)||{}).nome||"",s=g.gapMais||100,e=([n,t])=>{const m=n==="acoes_gestao",p=m?[t.setor,t.custo>0?`custo ${B(t.custo)}`:"",t.economia>0?`economia ${B(t.economia)} por ano`:"",+t.pessoas>0?`${t.pessoas} pessoas`:""]:[t.setor,t.fonte?`fonte: ${t.fonte}`:""];return u`<li class="at-item gs-ap" data-id="${t.id}">
      <div class="at-txt">
        <span class="at-tag">${m?`${C.eixosDe(t).join(", ")} \xB7 ${t.situacao}`:`N\xFAmero do m\xEAs \xB7 ${aa(t.mes)}`}</span>
        <b>${m?t.titulo:`${t.indicador}: ${B(t.valor)}`}</b>
        <span class="small"
          >Lançado por ${a(t.criado_por)||"um setor"}${p.filter(Boolean).length?" \xB7 "+p.filter(Boolean).join(" \xB7 "):""}</span
        >
        ${t.descricao&&u`<span class="small">${t.descricao}</span>`}
        ${t.evidencia&&E(wa(t.evidencia,"Ver a evid\xEAncia","small"))}
      </div>
      <div class="at-prazo">
        ${m&&t.fim?u`${f(t.fim)}<small>${t.situacao==="Feito"?"pronto em":"prazo"}</small>`:"\u2014"}
      </div>
      <div class="at-acao gs-apb">
        <label class="b gs-selb"><input type="checkbox" data-gsel="${n+":"+t.id}" />Selecionar</label
        ><button type="button" class="b" data-gdevolver="${n+":"+t.id}">Devolver</button
        ><button type="button" class="b p" data-gaprovar="${n+":"+t.id}">Aprovar</button>
      </div>
      <div class="gs-mot" hidden>
        <label for="${"gmot-"+t.id}">Motivo da devolução (o setor vê)</label
        ><textarea id="${"gmot-"+t.id}" rows="2" data-voz-ok placeholder="Ex.: falta a data em que ficou pronto"></textarea>
        <p class="small">Escreva o motivo e toque em “Devolver” de novo.</p>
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
                >${o.length} ${o.length===1?"lan\xE7amento esperando":"lan\xE7amentos esperando"}. Marque “Selecionar” nos que estão certos,
                ou aprove todos.</span
              >
              <button type="button" class="b" data-gselall>Selecionar todos</button
              ><button type="button" class="b" data-gaprovsel>Aprovar os selecionados</button
              ><button type="button" class="b p" data-gaprovtodos>Aprovar todos (${o.length})</button>
            </div>
            <div class="at-col" aria-hidden="true"><span>Lançamento</span><span>Data</span><span></span></div>
            <ul class="at-lista gs-aps">
              ${o.slice(0,s).map(e)}
            </ul>
            ${o.length>s&&u`<p class="ag-mais">
              <button type="button" class="b s" data-gapmais>
                Mostrar mais ${Math.min(100,o.length-s)}
                <span class="small">(faltam ${(o.length-s).toLocaleString("pt-BR")} de ${o.length.toLocaleString("pt-BR")})</span>
              </button>
            </p>`}
          </section>`:u`<div class="panel">
            <div class="vazio">
              ${E(x.passos)}<b>Nada esperando aprovação</b>
              <p>Quando um setor lançar uma ação ou um número do mês, ele aparece aqui.</p>
            </div>
          </div>`}`)}async function lo(o){if(!C.direcao(g.eu))return;if(!o.length)return F("Marque \u201CSelecionar\u201D nos lan\xE7amentos que quer aprovar.");let a=0,s=0,e="";for(const t of o){const[m,p]=String(t).split(":"),d=(g.db[m]||[]).find(v=>v.id===p);if(!d||d.aprovacao!=="Enviado"){s++;continue}F(`Aprovando ${a+1} de ${o.length}\u2026`);const l=Object.assign({},d,{aprovacao:"Aprovado",motivo:null}),h=C.validar(g.db,m,l,d,g.eu);if(h){e=e||h;continue}const c=await Oa(m,l,d);c.ok?a++:e=e||c.msg||"N\xE3o foi poss\xEDvel gravar."}const n=o.length-a-s;if(!a&&!n)return F("Os marcados j\xE1 tinham sido decididos: a lista foi atualizada."),oa(),qa(0);F((a?`${a} ${a===1?"aprovado":"aprovados"}: j\xE1 ${a===1?"conta":"contam"} no painel.`:"Nenhum aprovado.")+(n>0?` ${n} ${n===1?"ficou":"ficaram"} na lista: ${e||"o servidor n\xE3o respondeu; tente de novo."}`:"")),oa(),qa(0)}var ro=()=>[...document.querySelectorAll("#view [data-gsel]")].filter(o=>o.checked).map(o=>o.dataset.gsel),co=()=>["acoes_gestao","numeros_gestao"].flatMap(o=>(g.db[o]||[]).filter(a=>a.aprovacao==="Enviado").map(a=>o+":"+a.id));async function po(o,a){const[s,e]=String(o).split(":"),n=(g.db[s]||[]).find(q=>q.id===e);if(!n||!C.direcao(g.eu))return;const t=document.getElementById("gmot-"+e),m=t&&t.closest(".gs-mot"),p=t&&t.value||"";if(!a&&!p.trim()){if(m&&m.hidden){m.hidden=!1,t.focus();return}t&&(t.setAttribute("aria-invalid","true"),t.focus()),F("Para devolver, escreva o motivo (o setor v\xEA).");return}const d=Object.assign({},n,{aprovacao:a?"Aprovado":"Devolvido",motivo:a?null:p.trim()}),l=C.validar(g.db,s,d,n,g.eu);if(l)return F(l);const h=await Oa(s,d,n);if(!h.ok)return F(h.msg||"N\xE3o foi poss\xEDvel gravar.");F(a?"Aprovado: j\xE1 conta no painel.":"Devolvido ao setor, com o motivo.");const c=[...document.querySelectorAll("#view .gs-ap")],v=c.findIndex(q=>q.dataset.id===e);oa(),qa(v)}function qa(o){const a=[...document.querySelectorAll("#view .gs-ap")],s=a[Math.min(Math.max(o,0),a.length-1)],e=s&&s.querySelector("button"),n=document.querySelector("#view h1, #view h2"),t=e||n;t&&(e||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!1}))}var mo=()=>{const o=(g.db.pessoas||[]).filter(s=>C.DO_PROJETO.includes(s.perfil)&&C.CAMPUS.includes(s.campus)&&s.ativo!==!1),a=o.length>0&&u`<section class="panel box g-pr" aria-labelledby="g-pr-t">
      <h3 id="g-pr-t">Do projeto, com acesso à gestão pelo botão “Espaço”</h3>
      <p class="muted">
        Usam o mesmo e-mail e a mesma senha do projeto e trocam de espaço pelo botão “Espaço”, no alto. Para dar ou tirar esse acesso, peça
        a quem cuida do banco do sistema.
      </p>
      <ul class="g-prl">
        ${o.map(s=>u`<li>
              <b>${s.nome}</b><span class="muted">${s.email}</span
              ><span class="chip ${s.campus==="Dire\xE7\xE3o-Geral"?"ok":""}"
                >${s.campus==="Dire\xE7\xE3o-Geral"?"Dire\xE7\xE3o-Geral: aprova":"Gest\xE3o: lan\xE7a, a Dire\xE7\xE3o aprova"}</span
              >
            </li>`)}
      </ul>
    </section>`;return xa("pessoas",s=>C.CAMPUS.includes(s.perfil))+String(a||"")+(C.direcao(g.eu)?Va():"")},ca=window.SQC=window.SQC||{},_a=ca.dados,pa=ca.regras,X=ca.estado,{html:M,cru:Y}=ca.html,R=o=>Math.round(+o||0).toLocaleString("pt-BR"),ma=(o,a,s)=>`${R(o)} ${Math.round(o)===1?a:s}`,Ra=o=>o.un==="R$"?`R$\xA0${R(o.v)}`:R(o.v);function ua(o,a,s){const e=pa.MARCOS.find(m=>m[0]===a),n=o.num[a]||0,t=e[3].find(m=>n<m);return k(t?100*n/t:100,R(n),t?` / ${R(t)}`:"",s,t?`pr\xF3ximo marco: ${R(t)}`:"todos os marcos alcan\xE7ados","gacoes")}function Aa(o,a){const s=o.filter(Boolean);return s.length?M`<ul class="hj-l gs-cn">
        ${s.map(e=>M`<li>
              <span><b>${e[0]}</b>${e[2]&&M`<small>${e[2]}</small>`}</span><span class="gs-cn-v">${e[1]}</span>
            </li>`)}
      </ul>`:M`<p class="small">${a}</p>`}function uo(){const o=X.gNumCampus;o===void 0&&na();const a=pa.conquistasGestao(X.db,o||{},S(w())),s=Object.fromEntries(a.destaques.map(l=>[l.k,l])),e=(l,h)=>s[l]&&[h||s[l].rot,Ra(s[l]),s[l].sub],n=a.marcos.filter(l=>l.feito).reduce((l,h)=>l+(h.de||1),0),t=M`<div class="head dx-cab gs-cab">
    <div>
      <h2>Conquistas</h2>
      <p>O que a gestão do campus já entregou desde ${f(_a.GESTAO.CICLO.ini)}</p>
    </div>
    <div class="acts">
      ${a.texto&&M`<button type="button" class="b" data-gcopiar>Copiar o resumo para divulgar</button>`}
      <button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button>
    </div>
  </div>`;if(!a.destaques.length&&!a.linha.length)return String(M`${t}
        <section class="panel box">
          <h2 class="sx c-ouro">${Y(x.bandeira)}Ainda não há conquistas</h2>
          <p>
            Quando uma ação for marcada como feita em Ações e aprovada pela Direção-Geral, ela aparece aqui — e também as entregas, os
            eventos, as capacitações e os números da fazenda.
          </p>
        </section>`);const m=(X.agAb||{}).gq||{},p=l=>M`<li>
      <span
        ><b>${l.titulo}</b
        ><small
          >${pa.eixosDe(l).join(", ")} · pronto em
          ${f(l.fim)}${l.setor?` \xB7 ${l.setor}`:""}${+l.pessoas>0?` \xB7 ${ma(l.pessoas,"pessoa","pessoas")}`:""}${+l.economia>0?` \xB7 economia de R$\xA0${R(l.economia)} por ano`:""}</small
        ></span
      ><span class="gq-a"
        >${l.evidencia&&Y(wa(l.evidencia,'Evid\xEAncia<span class="so"> de '+O(l.titulo)+" (abre em outra aba)</span>","b"))}${(X.db.fotos_gestao||[]).some(h=>h.acao===l.id)&&M`<button type="button" class="b" data-gfotos="${l.id}">Fotos<span class="so"> de ${l.titulo}</span></button>`}<button
          type="button"
          class="b"
          data-edit="acoes_gestao:${l.id}"
        >
          Abrir<span class="so"> ${l.titulo}</span>
        </button></span
      >
    </li>`,d=(l,h)=>{const c=l.mes in m?m[l.mes]:h===0,v=l.itens.reduce((q,r)=>q+(+r.pessoas>0?+r.pessoas:0),0);return M`<details class="ag-g" data-agm="gq" data-agk="${l.mes}" ${Y(c?"open":"")}>
      <summary>
        <span class="ag-n"
          ><b>${aa(l.mes+"-01")}</b><span class="ag-q">${ma(l.itens.length,"conquista","conquistas")}</span></span
        ><span class="ag-v">${v?ma(v,"pessoa","pessoas"):""}</span>
      </summary>
      ${c&&M`<ul class="hj-l gq-l">
        ${l.itens.map(p)}
      </ul>`}
    </details>`};return String(M`${t}
      <section class="dx-topo panel gs-dx gs-dx-c" aria-label="Conquistas em números">
        <div class="dx-exec">
          <span class="dx-rot">Ações concluídas</span>
          <div class="dx-exec-num"><b>${R(a.num.acoes)}</b></div>
          <div><span class="chip ${n?"ok":""}">${ma(n,"marco alcan\xE7ado","marcos alcan\xE7ados")}</span></div>
          <p class="small gq-txt">${a.texto}</p>
        </div>
        <div class="dx-kpis">
          ${ua(a,"entregas","entregas")} ${ua(a,"parcerias","parcerias firmadas")}
          ${ua(a,"eventos","eventos e feiras")} ${ua(a,"capacitados","pessoas capacitadas")}
        </div>
      </section>
      <div class="two">
        <section class="panel box" aria-labelledby="gq-p-t">
          <h2 class="sx c-roxo" id="gq-p-t">${Y(x.gente)}Pessoas</h2>
          ${Aa([e("servidores"),e("capacitados"),s.terceirizados&&["A\xE7\xF5es com os terceirizados",R(s.terceirizados.v),s.terceirizados.sub],e("eventos","Eventos e feiras"),e("publico")],"Servidores novos, capacita\xE7\xF5es, a\xE7\xF5es com os terceirizados e eventos aparecem aqui quando forem feitos e aprovados.")}
        </section>
        <section class="panel box" aria-labelledby="gq-c-t">
          <h2 class="sx c-azul" id="gq-c-t">${Y(x.casa)}Campus, fazenda e comunidade</h2>
          ${Aa([e("entregas"),e("parcerias"),e("mudas"),e("refeitorio"),e("economia")],"Entregas, parcerias e os n\xFAmeros da fazenda aparecem aqui quando houver.")}
          <p class="small">
            Os números da fazenda, do viveiro e do projeto de manejo são os mesmos das abas deles, desde ${f(_a.GESTAO.CICLO.ini)}.
          </p>
        </section>
      </div>
      <section class="panel box" aria-labelledby="gq-l-t">
        <h2 class="sx c-mar" id="gq-l-t">${Y(x.cal)}Linha do tempo</h2>
        ${a.linha.length?M`<div class="ag-l gq-lt">${a.linha.map(d)}</div>`:M`<p class="small">Nenhuma ação da gestão marcada como feita e aprovada ainda.</p>`}
      </section>
      <details class="panel dx-mais gq-mais">
        <summary>Todos os marcos</summary>
        <p class="small">De cada assunto, o maior marco alcançado e o próximo a alcançar.</p>
        ${Aa(a.marcos.map(l=>[l.titulo,l.feito?"alcan\xE7ado":`${l.meta-l.atual===1?"falta":"faltam"} ${R(l.meta-l.atual)}`,l.feito?l.de>1?`${l.de} marcos neste assunto`:"":`${R(l.atual)} de ${R(l.meta)}`]),"")}
      </details>`)}async function go(){const o=pa.conquistasGestao(X.db,X.gNumCampus||{},S(w())),a=[o.texto,"",...o.destaques.map(s=>`\u2022 ${Ra(s)} ${s.rot.toLowerCase()}${s.sub?` (${s.sub})`:""}`)].join(`
`);try{await navigator.clipboard.writeText(a),F("Resumo copiado. Cole onde quiser divulgar.")}catch{F("N\xE3o foi poss\xEDvel copiar neste navegador. Selecione o texto do resumo e copie.")}}var ga=window.SQC=window.SQC||{},$o=ga.dados,La=ga.regras,V=ga.estado,{html:y,cru:J}=ga.html,Ga={EN:"c-azul",PE:"c-roxo",EX:"c-verde",GE:"c-mar",AE:"c-terra",CI:"c-ouro",IN:"c-terra2",RH:"c-oliva"},vo={feito:["ok","Contemplada"],andamento:["f","Em andamento"],planejado:["","Planejada"],"":["sem-reg","Ainda sem registro"]},P=o=>Math.round(+o||0).toLocaleString("pt-BR"),$a=(o,a,s)=>`${P(o)} ${Math.round(o)===1?a:s}`,Na=o=>String(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();function bo(o){const a=[];return o.acoes.slice().sort((s,e)=>String(e.fim||e.inicio||"").localeCompare(String(s.fim||s.inicio||""))).forEach(s=>a.push(y`<li>
          <span
            ><b>${s.titulo}</b
            ><small
              >Ação da gestão · ${s.situacao}${s.fim?` \xB7 ${s.situacao==="Feito"?"pronta em":"prazo"} ${f(s.fim)}`:""}</small
            ></span
          ><button type="button" class="b" data-edit="acoes_gestao:${s.id}">Abrir<span class="so"> ${s.titulo}</span></button>
        </li>`)),o.outros.forEach(s=>a.push(y`<li>
        <span
          ><b>${s.un?s.un.join(" \xB7 "):s.n?$a(s.n,"registro","registros"):P(s.q)}</b
          ><small>${s.rot}${!s.un&&s.n&&s.q?` \xB7 ${P(s.q)} no total`:""}</small></span
        >
      </li>`)),o.numeros&&a.push(y`<li>
        <span><b>${$a(o.numeros,"lan\xE7amento","lan\xE7amentos")}</b><small>Números do mês</small></span>
      </li>`),a}function fo(){const o=V.gNumCampus;o===void 0&&na();const a=La.planoAndamento(V.db,o||null,S(w())),s=a.total?Math.round(100*a.feito/a.total):0,e=(V.db.acoes_gestao||[]).filter(r=>r.aprovacao==="Aprovado"),n=e.filter(r=>La.planoDe("acoes_gestao",r).length).length,t=(V.agF||{}).gpl||"",m=Na((V.agQ||{}).gpl||"").trim(),p=(V.agAb||{}).gpl||{},d=r=>(!t||(t==="sem"?!r.estado:t==="feito"?r.estado==="feito":r.estado==="andamento"||r.estado==="planejado"))&&(!m||Na(r.cod+" "+r.texto+" "+r.acoes.map(b=>b.titulo).join(" ")).includes(m)),l=y`<div class="head dx-cab gs-cab">
    <div>
      <h2>Plano de ação</h2>
      <p>
        As ${P(a.total)} ações do plano de ação da gestão 2024–2028, por dimensão, com o que já foi feito para cada uma desde
        ${f($o.GESTAO.CICLO.ini)}
      </p>
    </div>
    <div class="acts"><button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button></div>
  </div>`,h=r=>y`<li class="pl-d ${Ga[r.pre]||""}">
      <span class="pl-dn">${J(x[r.ic]||"")}<b>${r.nome}</b></span>
      <span
        class="pl-db"
        role="img"
        aria-label="${`${r.feito} de ${r.total} contempladas, ${r.andamento+r.planejado} em andamento ou planejadas`}"
        ><i class="pl-b1" style="width:${(100*r.feito/r.total).toFixed(1)}%"></i
        ><i class="pl-b2" style="width:${(100*(r.andamento+r.planejado)/r.total).toFixed(1)}%"></i
      ></span>
      <span class="pl-dq"
        >${r.feito} de ${r.total}${r.andamento+r.planejado>0&&y`<small> · ${r.andamento+r.planejado} em andamento</small>`}</span
      >
    </li>`,c=r=>{const b=vo[r.estado],L=bo(r);return y`<li class="pl-i">
      <div class="pl-it">
        <span class="pl-c">${r.cod}</span>
        <p>${r.texto}</p>
        <span class="chip ${b[0]}">${b[1]}</span>
      </div>
      ${L.length>0&&y`<ul class="hj-l gs-cn pl-o">
        ${L}
      </ul>`}
    </li>`},v=(r,b)=>{const L=r.itens.filter(d);if(!L.length)return"";const K=m||t?!0:r.pre in p?p[r.pre]:b===0;return y`<details class="ag-g pl-g ${Ga[r.pre]||""}" data-agm="gpl" data-agk="${r.pre}" ${J(K?"open":"")}>
      <summary>
        <span class="ag-n">${J(x[r.ic]||"")}<b>${r.nome}</b><span class="ag-q">${$a(r.total,"a\xE7\xE3o","a\xE7\xF5es")}</span></span
        ><span class="ag-v"
          ><span class="chip ${r.feito?"ok":""}">${r.feito} ${r.feito===1?"contemplada":"contempladas"}</span></span
        >
      </summary>
      ${K&&y`<ul class="pl-l">
        ${L.map(c)}
      </ul>`}
    </details>`},q=a.dims.map(v).filter(Boolean);return String(y`${l}
      <section class="dx-topo panel gs-dx gs-dx-p pl-topo" aria-label="Plano de ação em números">
        <div class="dx-exec">
          <span class="dx-rot">Ações do plano contempladas</span>
          <div class="dx-exec-num"><b>${s}%</b></div>
          <div><span class="chip ${a.feito?"ok":""}">${a.feito} de ${a.total}</span></div>
          <p class="small gq-txt">
            Contemplada: tem ação da gestão feita e aprovada, ou algo registrado pelo projeto de manejo, pela fazenda ou nos números do mês.
            ${a.andamento+a.planejado>0&&y`${$a(a.andamento+a.planejado,"outra est\xE1","outras est\xE3o")} em andamento ou
            planejada${a.andamento+a.planejado===1?"":"s"}.`}
          </p>
        </div>
        <div class="dx-kpis">
          ${k(s,P(a.feito),` / ${P(a.total)}`,"itens do plano contemplados",`por a\xE7\xE3o feita e aprovada \xB7 ${P(a.total-a.feito-a.andamento-a.planejado)} itens ainda sem a\xE7\xE3o`)}
          ${k(a.total?100*(a.andamento+a.planejado)/a.total:0,P(a.andamento+a.planejado),"","em andamento ou planejadas","nas a\xE7\xF5es da gest\xE3o aprovadas","gacoes")}
          ${k(a.dims.length?100*a.dims.filter(r=>r.feito).length/a.dims.length:0,P(a.dims.filter(r=>r.feito).length),` / ${a.dims.length}`,"dimens\xF5es com a\xE7\xE3o contemplada",a.dims.some(r=>!r.feito)?"faltam: "+a.dims.filter(r=>!r.feito).map(r=>r.nome).join(", "):"todas as dimens\xF5es t\xEAm a\xE7\xE3o")}
          ${k(e.length?100*n/e.length:0,P(n),` / ${P(e.length)}`,"a\xE7\xF5es da gest\xE3o ligadas ao plano",e.length?"das aprovadas em A\xE7\xF5es":"nenhuma a\xE7\xE3o aprovada ainda","gacoes")}
        </div>
      </section>
      <section class="panel box" aria-labelledby="pl-d-t">
        <h2 class="sx c-mar" id="pl-d-t">${J(x.alvo)}Por dimensão</h2>
        <ul class="pl-ds">
          ${a.dims.map(h)}
        </ul>
        <p class="small pl-leg">
          <span class="pl-lg1" aria-hidden="true"></span> contemplada <span class="pl-lg2" aria-hidden="true"></span> em andamento ou
          planejada
        </p>
      </section>
      <section class="panel box" aria-labelledby="pl-l-t">
        <h2 class="sx c-azul" id="pl-l-t">${J(x.lupa)}Ações do plano</h2>
        <div class="ag-f pl-f">
          <div class="fld">
            <label for="pl-sit">Situação</label>
            <select id="pl-sit" data-agf="gpl">
              ${[["","Todas"],["feito","Contempladas"],["and","Em andamento ou planejadas"],["sem","Ainda sem registro"]].map(([r,b])=>y`<option value="${r}" ${J(r===t?"selected":"")}>${b}</option>`)}
            </select>
          </div>
          <div class="fld">
            <label for="pl-q">Procurar</label>
            <input id="pl-q" type="search" data-agq="gpl" value="${(V.agQ||{}).gpl||""}" placeholder="código, texto ou ação" />
          </div>
        </div>
        ${q.length?y`<div class="ag-l pl-gs">${q}</div>`:y`<p class="small">Nenhuma ação do plano com este filtro.</p>`}
        ${!a.registroDb&&y`<p class="small">
          Do projeto de manejo e da fazenda entra o que o tipo da atividade e o destino da produção dizem; o detalhe, registro a registro,
          aparece para quem também é do projeto.
        </p>`}
      </section>`)}var ja=window.SQC=window.SQC||{},ia=ja.regras,A=ja.estado,Q={},la={},va=o=>(A.db.fotos_gestao||[]).filter(a=>a.acao===o).sort((a,s)=>(a.criado_em||"")<(s.criado_em||"")?-1:1);function Fa(o){return!o||!ia.doCampus(A.eu)?!1:ia.direcao(A.eu)||o.criado_por===A.eu.id&&o.aprovacao!=="Aprovado"}var ho=o=>va(o).length;function Sa(o,a){const s=Ma("acoes_gestao",o);if(!s)return;A.ed=null;const e=va(o),n=Fa(s);N("#frm").className="fm",N("#frm").innerHTML=`<div class="fm-cab"><div><span class="fm-eye">Fotos da a\xE7\xE3o</span><h2>${O(s.titulo)}</h2></div><button type="button" class="fm-x" data-fechar aria-label="Fechar">\xD7</button></div>
   <div class="fm-corpo"><p class="fm-sub">${O(ia.eixosDe(s).join(", "))} \xB7 ${O(s.situacao)}</p>
    <div class="fm-oque"><span>Evid\xEAncia</span><p>Fotos de antes, durante e depois servem de evid\xEAncia no relat\xF3rio da gest\xE3o. S\xF3 a gest\xE3o do campus v\xEA. A foto sobe reduzida e sem a localiza\xE7\xE3o gravada pelo celular. At\xE9 10 por a\xE7\xE3o.${n?"":" Depois que a Dire\xE7\xE3o-Geral aprova a a\xE7\xE3o, s\xF3 ela muda as fotos."}</p></div>
    ${e.length?`<ul class="ft-g">${e.map(t=>`<li><div class="ft-i" data-gfimg="${O(t.id)}" role="img" aria-label="${O(t.legenda||"Foto da a\xE7\xE3o")}"><span class="small">carregando\u2026</span></div>
      <div class="ft-d">${t.legenda?`<small>${O(t.legenda)}</small>`:"<small>sem legenda</small>"}
      ${n?`<button type="button" class="ab d" title="Excluir foto" data-gfotodel="${O(t.id)}">${Qa}<span class="so">Excluir foto</span></button>`:""}</div></li>`).join("")}</ul>`:'<p class="small">Nenhuma foto ainda.</p>'}
    ${n&&e.length<10?`<h3 class="fm-sec">Anexar foto</h3><div class="fields"><div class="fld w"><label for="gf_leg">Legenda (opcional)</label><input id="gf_leg" maxlength="300" placeholder="Ex.: antes da reforma; rampa pronta"></div></div>
      <div class="acts"><label class="b p imp-b">Tirar foto<input type="file" id="gf_cam" data-gfacao="${O(o)}" accept="image/*" capture="environment" class="imp-f"></label><label class="b imp-b">Escolher foto<input type="file" id="gf_arq" data-gfacao="${O(o)}" accept="image/jpeg,image/png,image/webp,image/heic" class="imp-f"></label></div>`:""}</div>
   <div class="fm-pe"><div class="err" id="ferr" role="alert"></div><div class="ok-msg" id="fok" role="status">${O(a||"")}</div><div class="frow"><button type="button" class="b" data-fechar>Fechar</button></div></div>`,N("#dlg").open?N("#frm .fm-x").focus():N("#dlg").showModal(),e.forEach(async t=>{const m=document.querySelector(`[data-gfimg="${CSS.escape(t.id)}"]`);if(m)try{Q[t.id]||(Q[t.id]=URL.createObjectURL(await A.api.arquivoFotoGestao(t))),m.innerHTML=`<img src="${Q[t.id]}" alt="${O(t.legenda||"Foto da a\xE7\xE3o")}" loading="lazy">`}catch(p){m.innerHTML=`<span class="small">${O(p.semRede?"Sem internet: a foto aparece quando o sinal voltar.":p.message)}</span>`}})}async function xo(o,a){if(!Ma("acoes_gestao",o)||!a)return;const e=t=>{N("#ferr").textContent=t,N("#fok").textContent=""};if(!Ua()&&navigator.onLine===!1)return e("A foto precisa de internet para subir. Guarde a foto no celular e anexe quando o sinal voltar.");let n;try{N("#fok").textContent="Preparando a foto\u2026",n=await ja.fotodia.reduzir(a)}catch(t){return e(t.message)}N("#fok").textContent="Enviando\u2026";try{const t=await A.api.enviarFotoGestao(o,n,((N("#gf_leg")||{}).value||"").trim());if(!A.eu||!A.db)return;(A.db.fotos_gestao||[]).some(m=>m.id===t.id)||(A.db.fotos_gestao=(A.db.fotos_gestao||[]).concat([t])),Q[t.id]=URL.createObjectURL(n),la[t.id]=n,oa(),Sa(o,"Foto anexada.")}catch(t){e(t.semRede?"Sem internet agora: a foto n\xE3o subiu. Tente de novo quando o sinal voltar.":t.message)}}async function Co(o){const a=(A.db.fotos_gestao||[]).find(s=>s.id===o);if(a)try{await A.api.excluirFotoGestao(a),A.db.fotos_gestao=(A.db.fotos_gestao||[]).filter(s=>s.id!==o),delete Q[o],oa(),Sa(a.acao,"Foto exclu\xEDda.")}catch(s){const e=N("#ferr");e?e.textContent=ia.mensagemErro?ia.mensagemErro(s):s.message:F(s.message)}}async function Pa(o){try{const a=la[o.id]||(la[o.id]=await A.api.arquivoFotoGestao(o));return await new Promise((s,e)=>{const n=new FileReader;n.onload=()=>s(n.result),n.onerror=e,n.readAsDataURL(a)})}catch{return""}}function qo(){Object.keys(Q).forEach(o=>{URL.revokeObjectURL(Q[o]),delete Q[o]}),Object.keys(la).forEach(o=>delete la[o])}var ba=window.SQC=window.SQC||{},ra=ba.dados,T=ba.regras,z=ba.estado,{html:j}=ba.html,I=o=>Math.round(+o||0).toLocaleString("pt-BR"),fa=(o,a,s)=>`${I(o)} ${Math.round(o)===1?a:s}`;function ka(o){const a=ra.GESTAO.CICLO.ini,s=[["ciclo","Desde o in\xEDcio do ciclo",a,o]];for(let n=+a.slice(0,4)+1;n<=+o.slice(0,4);n++)s.push([String(n),String(n),`${n}-01-01`<a?a:`${n}-01-01`,`${n}-12-31`>o?o:`${n}-12-31`]);const e=new Date(o+"T12:00");return e.setFullYear(e.getFullYear()-1),s.push(["12m","\xDAltimos 12 meses",S(e)<a?a:S(e),o]),s}function za(o){const a=ka(S(w())).find(s=>s[0]===o);a&&(z.grel={k:a[0],de:a[2],ate:a[3]})}function Ao(o,a){const s=z.db,e=t=>String(t||"")>=o&&String(t||"")<=a,n=t=>String(t||"").slice(0,7)>=o.slice(0,7)&&String(t||"").slice(0,7)<=a.slice(0,7);return Object.assign({},s,{acoes_gestao:(s.acoes_gestao||[]).filter(t=>t.situacao==="Feito"?e(t.fim):!0),numeros_gestao:(s.numeros_gestao||[]).filter(t=>n(t.mes)),eventos:Array.isArray(s.eventos)?s.eventos.filter(t=>e(t.data)):s.eventos,producao:Array.isArray(s.producao)?s.producao.filter(t=>e(t.data)):s.producao})}function jo(){const o=S(w());z.grel||za("ciclo");const{de:a,ate:s,k:e}=z.grel,n=z.gNumCampus;n===void 0&&na();const t=Ao(a,s),m=(t.acoes_gestao||[]).filter(i=>i.aprovacao==="Aprovado"),p=m.filter(i=>i.situacao==="Feito").sort((i,$)=>String(i.fim).localeCompare(String($.fim))),d=m.filter(i=>i.situacao!=="Feito").sort((i,$)=>String(i.fim||"9").localeCompare(String($.fim||"9"))),l=e==="ciclo",h=l?n||{}:{},c=T.conquistasGestao(t,h,s),v=T.planoAndamento(t,l&&n||null,s),q={};(t.numeros_gestao||[]).filter(i=>i.aprovacao==="Aprovado").forEach(i=>{const $=T.tipoIndicador(i.indicador);if($!=="custo"&&$!=="receita"&&$!=="execucao")return;const G=q[i.mes]=q[i.mes]||{mes:i.mes,custo:0,receita:0,execucao:0};G[$]+=+i.valor||0});const r=Object.values(q).sort((i,$)=>i.mes<$.mes?-1:1),b=i=>r.reduce(($,G)=>$+G[i],0),L=[];for(let i=+a.slice(0,4);i<=+s.slice(0,4);i++){const $=(z.db.numeros_gestao||[]).filter(D=>D.aprovacao==="Aprovado"&&String(D.mes||"").slice(0,4)===String(i)),G=$.filter(D=>T.tipoIndicador(D.indicador)==="orcamento").sort((D,ha)=>D.mes<ha.mes?1:-1)[0];if(!G)continue;const Z=$.filter(D=>T.tipoIndicador(D.indicador)==="execucao").reduce((D,ha)=>D+(+ha.valor||0),0);L.push([i,+G.valor||0,Z])}const K=p.map(i=>[i,va(i.id)[0]]).filter(i=>i[1]).slice(-12),ya=i=>T.planoDe("acoes_gestao",i).join(", ")||"\u2014",Ia=ka(o),Ta=j`<div class="rel-topo noprint">
    <div class="rel-per" role="group" aria-label="Período do relatório">
      ${Ia.map(([i,$])=>j`<button type="button" class="b s${i===e?" on":""}" data-grp="${i}" aria-pressed="${i===e}">${$}</button>`)}
    </div>
    <div class="rel-bts acts">
      <button type="button" class="b" data-print>Imprimir</button><button type="button" class="b" data-relpdf>Compartilhar PDF</button
      ><button type="button" class="b p" data-relword>Baixar para o Word</button>
    </div>
  </div>`,W=(i,$,G)=>$.length?j`<div class="scroll" role="region" aria-label="${i.join(", ")}" tabindex="0">
          <table data-semcartao>
            <thead>
              <tr>
                ${i.map(Z=>j`<th>${Z}</th>`)}
              </tr>
            </thead>
            <tbody>
              ${$.map(Z=>j`<tr>
                    ${Z.map(D=>j`<td>${D}</td>`)}
                  </tr>`)}
            </tbody>
          </table>
        </div>`:j`<p>${G}</p>`,Ba=j`<div class="rel gr-rel">
    <header class="panel rel-doc rd-cab">
      <div class="rdc-top">
        <span class="rdc-tag"
          ><img src="assets/icone.svg" alt="" width="40" height="40" /><span class="rel-sup">Relatório da gestão</span></span
        ><span class="rdc-per"><span class="so">Período: </span>${f(a)} a ${f(s)}</span>
      </div>
      <div class="rdc-tit">
        <h2>Gestão do IFRN Campus Apodi</h2>
        <p class="rdc-sub">Ciclo de gestão de ${f(ra.GESTAO.CICLO.ini)} a ${f(ra.GESTAO.CICLO.fim)}</p>
      </div>
      <dl class="rdc-meta">
        <div>
          <dt>Período</dt>
          <dd>${f(a)} a ${f(s)}</dd>
        </div>
        <div>
          <dt>O que entra</dt>
          <dd>Só o que a Direção-Geral aprovou no sistema</dd>
        </div>
      </dl>
      <p class="rdc-ger">Gerado em ${f(o)}, com base nos registros do sistema.</p>
    </header>
    <section class="panel rel-doc rs gr-s">
      <h3>1. Resumo</h3>
      <p>
        ${c.texto?e==="ciclo"?c.texto:c.texto.replace(/^Desde [0-9/]+,/,`De ${f(a)} a ${f(s)},`):"Nenhuma a\xE7\xE3o da gest\xE3o foi conclu\xEDda e aprovada neste per\xEDodo."}
      </p>
      <p>
        ${fa(p.length,"a\xE7\xE3o conclu\xEDda","a\xE7\xF5es conclu\xEDdas")} no período e ${fa(d.length,"a\xE7\xE3o","a\xE7\xF5es")} em andamento ou
        planejadas. ${v.feito} das ${v.total} ações do plano de ação da gestão foram contempladas.
      </p>
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>2. Plano de ação da gestão</h3>
      <p>
        Ação do plano contemplada: tem ação da gestão concluída e aprovada no período, ou algo registrado pelo projeto de manejo, pela
        fazenda ou nos números do mês.
      </p>
      ${W(["Dimens\xE3o","Contempladas","Em andamento ou planejadas","Total"],v.dims.map(i=>[i.nome,I(i.feito),I(i.andamento+i.planejado),I(i.total)]).concat([["Total",I(v.feito),I(v.andamento+v.planejado),I(v.total)]]),"")}
      <h4>Ações do plano contempladas</h4>
      ${W(["C\xF3digo","A\xE7\xE3o do plano","O que contemplou"],v.dims.flatMap(i=>i.itens).filter(i=>i.estado==="feito").map(i=>[i.cod,i.texto,i.acoes.map($=>$.titulo).concat(i.outros.map($=>$.un?$.un.join(", "):$.n?`${fa($.n,"registro","registros")} (${$.rot})`:`${I($.q)} ${$.rot}`)).concat(i.numeros?[fa(i.numeros,"lan\xE7amento dos n\xFAmeros do m\xEAs","lan\xE7amentos dos n\xFAmeros do m\xEAs")]:[]).join("; ")]),"Nenhuma a\xE7\xE3o do plano contemplada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>3. O que ficou pronto</h3>
      ${W(["Eixo","A\xE7\xE3o","Pronta em","Custo","Plano"],p.map(i=>[T.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:""),f(i.fim),i.custo?_(i.custo):"\u2014",ya(i)]),"Nenhuma a\xE7\xE3o conclu\xEDda e aprovada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>4. Em andamento e planejado</h3>
      ${W(["Eixo","A\xE7\xE3o","Situa\xE7\xE3o","Prazo","Plano"],d.map(i=>[T.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:""),i.situacao,i.fim?f(i.fim):"\u2014",ya(i)]),"Nenhuma a\xE7\xE3o em andamento ou planejada aprovada.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>5. Custo, arrecadação e orçamento</h3>
      ${W(["M\xEAs","Custo de manuten\xE7\xE3o","Arrecada\xE7\xE3o pr\xF3pria","Despesa executada"],r.map(i=>[aa(i.mes),_(i.custo),_(i.receita),_(i.execucao)]).concat(r.length?[["Total",_(b("custo")),_(b("receita")),_(b("execucao"))]]:[]),"Nenhum n\xFAmero do m\xEAs aprovado no per\xEDodo.")}
      ${L.length>0&&j`<h4>Execução do orçamento</h4>
        ${W(["Ano","Or\xE7amento (LOA)","Executado","%"],L.map(([i,$,G])=>[String(i),_($),_(G),$?Math.round(100*G/$)+"%":"\u2014"]),"")}`}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>6. O campus em números</h3>
      ${n&&!l?j`<ul>
              ${c.destaques.map(i=>j`<li>${i.un==="R$"?_(i.v):I(i.v)} ${i.rot.toLowerCase()}${i.sub?` (${i.sub})`:""}</li>`)}
            </ul>
            <p>
              Os números da fazenda, do viveiro e do projeto de manejo saem só no relatório desde o início do ciclo: o servidor entrega o
              total desde ${f(ra.GESTAO.CICLO.ini)}, não por período.
            </p>`:n?j`<ul>
                ${c.destaques.map(i=>j`<li>${i.un==="R$"?_(i.v):I(i.v)} ${i.rot.toLowerCase()}${i.sub?` (${i.sub})`:""}</li>`)}
              </ul>
              <p>Os números da fazenda, do viveiro e do projeto de manejo valem desde ${f(ra.GESTAO.CICLO.ini)}, como nas abas deles.</p>`:j`<p>Os números da fazenda e do projeto de manejo aparecem depois que o banco os entregar (script 24 ou mais novo).</p>`}
    </section>
    ${K.length>0&&j`<section class="panel rel-doc rs gr-s">
      <h3>7. Fotos das ações concluídas</h3>
      <ul class="gr-fotos">
        ${K.map(([i,$])=>j`<li>
              <figure data-relfoto="${$.id}" data-grfoto="${$.id}">
                <span class="small">carregando a foto…</span>
                <figcaption>${i.titulo} · pronta em ${f(i.fim)}${$.legenda?` \xB7 ${$.legenda}`:""}</figcaption>
              </figure>
            </li>`)}
      </ul>
    </section>`}
    <div class="panel rel-doc rd-ass" role="group" aria-label="Assinatura">
      <p class="rd-ass-d">Apodi/RN, ${f(o)}.</p>
      <div class="rd-ass-g">
        <div class="rd-ass-b">
          <span class="rd-ass-l" aria-hidden="true"></span><b>${T.direcao(z.eu)&&z.eu.nome?z.eu.nome:""}</b
          ><span>Direção-Geral do IFRN Campus Apodi</span>
        </div>
      </div>
    </div>
  </div>`;return setTimeout(So,0),String(j`<div class="head dx-cab gs-cab">
        <div>
          <h2>Relatório da gestão</h2>
          <p>Para o Conselho Escolar, a prestação de contas e a reitoria: monte por período, confira e baixe em PDF ou Word.</p>
        </div>
      </div>
      ${Ta} ${Ba}`)}async function So(){for(const o of document.querySelectorAll("#view .gr-rel [data-grfoto]")){if(o.querySelector("img")||o.dataset.erro)continue;const a=(z.db.fotos_gestao||[]).find(t=>t.id===o.dataset.grfoto),s=a?await Pa(a):"",e=o.querySelector("span.small");if(!s){o.dataset.erro="1",e&&(e.textContent="A foto n\xE3o carregou.");continue}const n=document.createElement("img");n.src=s,n.alt=(o.querySelector("figcaption")||{}).textContent||"Foto da a\xE7\xE3o",e&&e.replaceWith(n)}}export{Ea as IC_EIXO,Sa as abrirFotosGestao,k as anel,xo as anexarFotoGestao,lo as aprovarVarios,na as carregarNumerosCampus,go as copiarConquistas,po as decidir,za as escolherPeriodo,qo as esquecerFotosGestao,Co as excluirFotoGestao,Pa as fotoParaRelatorio,va as fotosDe,ro as marcados,ho as nFotos,Fa as podeFoto,sa as rsCurto,mo as telaGAcessos,to as telaGAcoes,io as telaGAprovar,uo as telaGConquistas,no as telaGNumeros,oo as telaGPainel,fo as telaGPlano,jo as telaGRelatorio,co as todos};
