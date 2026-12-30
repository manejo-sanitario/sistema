import{$ as F,IC_EIXO as Fa,IC_LIXO as eo,IC_SX as j,brl as G,by as za,demo as so,dt as h,gravarRegistro as ka,hoje as R,iso as E,link as Ia,mesExtenso as W,render as da,secoesDaDirecao as to,tabela as wa,toast as z}from"./chunk-P44CYTHD.js";var fa=window.SQC=window.SQC||{},{html:c,cru:x}=fa.html,ca=fa.dados,q=fa.regras,$=fa.estado,U=o=>G(o).replace("R$ ","R$\xA0"),aa=(o,a,e)=>`${o.toLocaleString("pt-BR")} ${o===1?a:e}`,Ta={acao:["A\xE7\xE3o","bandeira"],divulgacao:["Divulga\xE7\xE3o","olho"],parceria:["Parceria","gente"]},no={gconquistas:"Ver as conquistas",gacoes:"Ir para A\xE7\xF5es",gnumeros:"Ir para N\xFAmeros do m\xEAs"},ea=o=>q.rsCurto(o),I=(o,a,e,t,n,s)=>{const p=2*Math.PI*18,g=Math.max(0,Math.min(100,Math.round(o||0))),m=c`<span class="dx-kpi-topo"
      ><span class="dx-anel" aria-hidden="true"
        ><svg viewBox="0 0 44 44" width="52" height="52" focusable="false">
          <circle cx="22" cy="22" r="18" class="tr" />
          ${g>0&&c`<circle
            cx="22"
            cy="22"
            r="18"
            class="pg"
            stroke-dasharray="${(p*g/100).toFixed(2)} ${p.toFixed(2)}"
            transform="rotate(-90 22 22)"
          />`}</svg
        ><b>${g}%</b></span
      ><span class="dx-kpi-n"><b class="${String(a).length>6?"dx-lg":""}">${a}</b><small>${e}</small></span></span
    ><span class="dx-kpi-r">${t}</span><span class="medidor fino" aria-hidden="true"><i style="width:${g}%"></i></span
    ><span class="dx-kpi-s">${n}</span>`;return s?c`<button type="button" class="dx-kpi" data-tab="${s}">${m}</button>`:c`<div class="dx-kpi">${m}</div>`};function io(o){const a=o.ciclo,e=[];for(let n=+a.ini.slice(0,4);n<=+a.fim.slice(0,4);n++)e.push(n);const t=+E(R()).slice(0,4);return c`<div class="head dx-cab gs-cab">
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
      aria-label="${c`Ano ${Math.max(1,Math.min(e.length,t-e[0]+1))} de ${e.length} do ciclo`}"
      style="--n:${e.length}"
    >
      ${e.map(n=>c`<span class="${n<t?"passou":n===t?"agora":""}" title="${n}"></span>`)}
    </div>
  </div>`}function ro(o,a){const e=q.direcao($.eu),t=E(R()),n=[];e&&o.esperando>0&&n.push(["pend","Aprovar",`${aa(o.esperando,"lan\xE7amento espera","lan\xE7amentos esperam")} a sua aprova\xE7\xE3o`,"S\xF3 entra no painel o que a Dire\xE7\xE3o-Geral aprova.","","gaprovar"]);const s=e?0:($.db.acoes_gestao||[]).concat($.db.numeros_gestao||[]).filter(m=>m.aprovacao==="Enviado"&&m.criado_por===$.eu.id).length;s&&n.push(["pend","Aprova\xE7\xE3o",`${aa(s,"lan\xE7amento seu","lan\xE7amentos seus")} esperando aprova\xE7\xE3o da Dire\xE7\xE3o-Geral`,"Entra no painel assim que for aprovado.","","gacoes","ver"]),[["acoes_gestao","gacoes",m=>m.titulo],["numeros_gestao","gnumeros",m=>`${m.indicador} \xB7 ${W(m.mes)}`]].forEach(([m,r,b])=>($.db[m]||[]).filter(l=>l.aprovacao==="Devolvido"&&(e||l.criado_por===$.eu.id)).forEach(l=>n.push(["pend","Devolvido",b(l),l.motivo||"Corrija e envie de novo.","",r]))),($.db.acoes_gestao||[]).filter(m=>m.aprovacao==="Aprovado"&&m.situacao!=="Feito"&&m.fim&&m.fim<t).sort((m,r)=>m.fim<r.fim?-1:1).forEach(m=>n.push(["bad","Prazo vencido",m.titulo,`${q.eixosDe(m).join(", ")}${m.setor?" \xB7 "+m.setor:""}`,m.fim,"gacoes"]));const p=(()=>{const m=new Date(t+"T12:00");return m.setDate(1),m.setMonth(m.getMonth()-1),E(m).slice(0,8)+"01"})();p>=ca.GESTAO.CICLO.ini.slice(0,8)+"01"&&!($.db.numeros_gestao||[]).some(m=>m.mes===p&&q.tipoIndicador(m.indicador)==="custo")&&n.push(["pend","N\xFAmeros do m\xEAs",`Nenhum custo lan\xE7ado em ${W(p)}`,"Energia, \xE1gua e contratos do m\xEAs passado: a fatura chega no come\xE7o do m\xEAs.","","gnumeros"]),a&&a.semConsumo&&n.push(["pend","Carbono",`Nenhum consumo lan\xE7ado nos 12 meses at\xE9 ${W(p)}`,"O balan\xE7o de carbono usa s\xF3 os meses j\xE1 fechados (o m\xEAs corrente entra quando fechar). Sem os kWh e os litros de combust\xEDvel, conta s\xF3 o rebanho.","","gnumeros"]);const g=m=>{const r=Math.round((new Date(m+"T12:00")-new Date(t+"T12:00"))/864e5);return r<0?`venceu h\xE1 ${aa(-r,"dia","dias")}`:r===0?"hoje":`em ${aa(r,"dia","dias")}`};return c`<section class="at panel ${n.some(m=>m[0]==="bad")?"crit":n.length?"pend":""}" aria-label="O que pede atenção">
    <div class="at-cab">
      <h2 class="sx c-terra">${x(j.atencao)}O que pede atenção</h2>
      <span class="chip">${n.length?aa(n.length,"aviso","avisos"):"nada pendente"}</span>
    </div>
    ${n.length?c`<div class="at-col" aria-hidden="true"><span>Problema</span><span>Prazo</span><span></span></div>
          ${(()=>{const m=u=>c`<li class="at-item ${u[0]}">
                  <div class="at-txt">
                    <span class="at-tag">${u[0]==="bad"?"Urgente":"Aten\xE7\xE3o"} · ${u[1]}</span><b>${u[2]}</b
                    ><span class="small">${u[3]}</span>
                  </div>
                  <div class="at-prazo">
                    ${u[4]?c`${h(u[4])}<small>${g(u[4])}</small>`:c`<span class="at-sem">sem prazo</span>`}
                  </div>
                  <div class="at-acao">${u[6]==="ver"?c`<button class="b" data-tab="${u[5]}">Ver</button>`:c`<button class="b res" data-tab="${u[5]}">Resolver</button>`}</div>
                </li>`,r=Math.max(10,n.filter(u=>u[0]==="bad").length),b=n.filter(u=>u[0]==="bad").concat(n.filter(u=>u[0]!=="bad")),l=n.length-r;return c`<ul class="at-lista">${(l>0?b:n).slice(0,r).map(m)}</ul>${l>0&&c`<details class="at-mais" id="at-mais"${$.atMais?x(" open"):""}><summary>Ver mais ${l} ${l===1?"aviso":"avisos"}</summary><ul class="at-lista">${b.slice(r).map(m)}</ul></details>`}`})()}`:c`<p class="small">Nada esperando aprovação, nenhum prazo vencido, números do mês passado lançados.</p>`}
  </section>`}function lo(o){if(o===void 0)return c`<section class="panel box gs-sug">
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;const a=q.sugestoesGestao($.db,o||{},E(R())),e=t=>c`<li class="gs-sg ${t.tipo}">
      <span class="gs-sg-i" aria-hidden="true">${x(j[Ta[t.tipo][1]])}</span>
      <div>
        <span class="gs-sg-t">${Ta[t.tipo][0]}</span><b>${t.titulo}</b>
        <p>${t.porque}</p>
        ${t.aba&&c`<button type="button" class="b gs-sg-b" data-tab="${t.aba}">${no[t.aba]}</button>`}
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
  </section>`}function co(o){if(o===void 0)return"";const a=q.conquistasGestao($.db,o||{},E(R())),e=a.marcos.filter(n=>n.feito).reduce((n,s)=>n+(s.de||1),0),t=a.linha[0]&&a.linha[0].itens[0];return c`<section class="panel box gs-cq" aria-labelledby="gs-cq-t">
    <div class="at-cab">
      <h2 class="sx c-ouro" id="gs-cq-t">${x(j.bandeira)}Conquistas do ciclo</h2>
      <span class="chip ${e?"ok":""}">${aa(e,"marco alcan\xE7ado","marcos alcan\xE7ados")}</span>
    </div>
    <p>${a.texto||"Quando uma a\xE7\xE3o for marcada como feita e aprovada, ela vira conquista."}</p>
    ${t&&c`<p class="small">A mais recente: ${t.titulo} (${h(t.fim)}).</p>`}
    <div class="acts gs-cq-a"><button type="button" class="b p" data-tab="gconquistas">Ver as conquistas</button></div>
  </section>`}function po(o){const a=q.planoAndamento($.db,o||null,E(R())),e=a.total?Math.round(100*a.feito/a.total):0,t=a.dims.slice().sort((n,s)=>n.feito/n.total-s.feito/s.total)[0];return c`<section class="panel box gs-pl" aria-labelledby="gs-pl-t">
    <h3 class="sx c-mar" id="gs-pl-t">${x(j.alvo)}Plano de ação da gestão</h3>
    <p class="gs-pl-n"><b>${a.feito}</b> de ${a.total} ações do plano contempladas (${e}%)</p>
    <span class="medidor" role="img" aria-label="${c`${e}% das ações do plano contempladas`}"><i style="width:${e}%"></i></span>
    <p class="small">
      ${a.andamento+a.planejado>0&&c`${a.andamento+a.planejado} em andamento ou planejadas. `}${t&&c`Dimensão com menos: ${t.nome} (${t.feito} de ${t.total}).`}
    </p>
    <div class="acts gs-cq-a"><button type="button" class="b" data-tab="gplano">Ver o plano</button></div>
  </section>`}function mo(o){const a=o.orcamento,e=t=>U(t);return c`<section class="panel box gs-orc" aria-labelledby="gs-orc-t">
    <h3 class="sx c-ouro" id="gs-orc-t">${x(j.moeda)}Orçamento de ${a.ano}</h3>
    ${a.previsto>0?c`<p class="gs-pl-n"><b>${a.pct}%</b> executado · ${a.tempo}% do ano até o mês passado</p>
          <div class="medidor gs-orc-m" role="img" aria-label="${c`Executado ${a.pct}% do orçamento; ${a.tempo}% do ano até o mês passado`}">
            <i style="width:${Math.min(100,a.pct)}%"></i><span class="gs-orc-t" style="left:${a.tempo}%"></span>
          </div>
          <p class="small">
            ${e(a.executado)} de
            ${e(a.previsto)}${a.meses?c` · despesa de ${a.meses} ${a.meses===1?"m\xEAs":"meses"} lançada`:""}.
            ${a.pct+10<a.tempo?"A execu\xE7\xE3o est\xE1 atr\xE1s do tempo do ano: vale conferir o que falta empenhar.":a.pct>a.tempo+10?"A execu\xE7\xE3o est\xE1 \xE0 frente do tempo do ano. Contratos continuados costumam ser empenhados por estimativa no come\xE7o do ano; confira se o resto chega ao fim do ano.":"A execu\xE7\xE3o acompanha o tempo do ano."}
          </p>`:c`<p class="small">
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
  </section>`}function uo(o){if(o===void 0)return c`<div class="esq-l" aria-busy="true"><span></span><span></span><span></span></div>`;if(!o)return c`<p class="small">Os números da fazenda e do manejo aparecem aqui depois que o script 24 for rodado no banco.</p>`;const a=o.manejo||{},e=o.mudas||{},t=l=>(Math.round((+l||0)*10)/10).toLocaleString("pt-BR",{maximumFractionDigits:1}),n=[],s={L:"litros",kg:"kg",tonelada:"t",d\u00FAzia:"d\xFAzias",unidade:"unidades",cacho:"cachos"},p=l=>s[l]||l,g={};(o.producao||[]).forEach(l=>(g[l.tipo]=g[l.tipo]||[]).push(l)),Object.keys(g).forEach(l=>{const u=g[l].sort((C,K)=>(+K.qtd||0)-(+C.qtd||0)),f=u.filter(C=>+C.refeitorio).map(C=>`${t(C.refeitorio)} ${p(C.unidade)}`),_=u.filter(C=>+C.doacao).map(C=>`${t(C.doacao)} ${p(C.unidade)}`);n.push([l==="Colheita"?"Frutas e colheita":l,`${t(u[0].qtd)} ${p(u[0].unidade)}`,[u.length>1?"tamb\xE9m "+u.slice(1).map(C=>`${t(C.qtd)} ${p(C.unidade)}`).join(" e "):"",f.length?`no refeit\xF3rio: ${f.join(" e ")}`:"",_.length?`doados: ${_.join(" e ")}`:"",u.some(C=>+C.descarte)?`descartado ou perdido: ${u.filter(C=>+C.descarte).map(C=>`${t(C.descarte)} ${p(C.unidade)}`).join(" e ")}`:""].filter(Boolean).join(" \xB7 ")])}),(+e.semeadas||+e.doadas)&&n.push(["Mudas do viveiro",`${t(e.doadas)} doadas`,`${t(e.semeadas)} produzidas${+e.municipios?` \xB7 ${t(e.municipios)} ${+e.municipios==1?"munic\xEDpio":"munic\xEDpios"}`:""}`]);const m=l=>l.especie==="Abelha"||/apicultura/i.test(String(l.setor||"")),r=(o.plantel||[]).filter(l=>!m(l)).reduce((l,u)=>l+(+u.qtd||0),0),b=(o.plantel||[]).filter(m).reduce((l,u)=>l+(+u.qtd||0),0);return(r||b)&&n.push(["Rebanho hoje",`${t(r)} ${r===1?"animal":"animais"}${b?` e ${t(b)} ${b===1?"caixa":"caixas"} de abelha`:""}`,(o.plantel||[]).map(l=>`${l.setor}: ${t(l.qtd)}`).join(" \xB7 ")]),(+a.aplicacoes||+a.famacha||+a.opg||+a.cmt)&&n.push(["Sanidade do rebanho",`${t(a.aplicacoes)} ${+a.aplicacoes==1?"aplica\xE7\xE3o":"aplica\xE7\xF5es"}`,`${t(a.famacha)} ${+a.famacha==1?"avalia\xE7\xE3o":"avalia\xE7\xF5es"} FAMACHA \xB7 ${t(a.opg)} OPG \xB7 ${t(a.cmt)} CMT${+a.protocolos?` \xB7 ${t(a.protocolos)} ${+a.protocolos==1?"protocolo aprovado":"protocolos aprovados"}`:""}`]),+a.atividades&&n.push(["Forma\xE7\xE3o e extens\xE3o",`${t(a.atividades)} ${+a.atividades==1?"atividade":"atividades"}`,`${t(a.publico)} ${+a.publico==1?"participa\xE7\xE3o":"participa\xE7\xF5es"}${+a.estudantes?` \xB7 ${t(a.estudantes)} ${+a.estudantes==1?"estudante":"estudantes"}`:""}${+a.agricultores?` \xB7 ${t(a.agricultores)} ${+a.agricultores==1?"agricultor":"agricultores"}`:""}${+a.mulheres?` \xB7 ${t(a.mulheres)} ${+a.mulheres==1?"mulher":"mulheres"}`:""}`]),n.length?c`<ul class="hj-l gs-cn">
          ${n.map(l=>c`<li>
                <span><b>${l[0]}</b><small>${l[2]}</small></span
                ><span class="gs-cn-v">${l[1]}</span>
              </li>`)}
        </ul>
        <p class="small">
          Desde ${h(ca.GESTAO.CICLO.ini)}, como a Fazenda-escola e o projeto de manejo registraram: os mesmos números das abas Produção,
          Viveiro e do projeto, no mesmo período. Não é preciso lançar de novo.
        </p>`:c`<p class="small">Ainda não há produção nem manejo registrados no sistema.</p>`}function go(){const o=q.resumoGestao($.db,E(R())),a=$.gNumCampus;a===void 0&&na();const e=a?q.balancoCarbono(a,$.db.numeros_gestao||[],E(R())):null,t=o.feito+o.andamento+o.planejado,n=t?100*o.feito/t:0,s=o.eixos.filter(l=>l.feito+l.andamento+l.planejado>0).length,p=a&&a.mudas||{},g=t?["",`${o.feito} de ${t} lan\xE7adas`]:["","Nada aprovado ainda"],m=l=>{const u=l.feito+l.andamento+l.planejado,f=_=>u?Math.round(_/u*100):0;return c`<li class="gs-er">
      <span class="gs-er-n">${x(Fa[l.ic]||"")}<b>${l.nome}</b></span>
      <span class="gs-bar" role="img" aria-label="${c`${l.feito} feitas, ${l.andamento} em andamento, ${l.planejado} planejadas`}"
        ><i class="gs-b1" style="width:${f(l.feito)}%"></i><i class="gs-b2" style="width:${f(l.andamento)}%"></i
        ><i class="gs-b3" style="width:${f(l.planejado)}%"></i
      ></span>
      <span class="gs-er-q"
        >${u?c`${l.feito} de ${u} ${u===1?"feita":"feitas"}`:"nenhuma ainda"}${l.atrasado>0?c` · <span class="chip bad">${l.atrasado} com prazo vencido</span>`:""}</span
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
        <p class="small">No ciclo: custo ${U(o.custoMeses)} · arrecadação ${U(o.receitaMeses)}</p>`:c`<p class="small">Nenhum número do mês aprovado ainda. Lance em “Números do mês”.</p>`;return c`${io(o)}
      ${$.api&&$.api.semGestao&&c`<div class="banner">
        <span><b>Falta o script 19 no banco.</b> Rode <code>19_gestao_do_campus.sql</code> no SQL Editor do Supabase.</span>
      </div>`}
      ${ro(o,e)}
      <section class="dx-topo panel gs-dx gs-dx-p" aria-label="Indicadores da gestão">
        <div class="dx-exec">
          <span class="dx-rot">Ações lançadas já concluídas</span>
          <div class="dx-exec-num"><b>${Math.round(n)}%</b></div>
          <div><span class="chip ${g[0]}">${g[1]}</span></div>
          <div class="medidor" role="img" aria-label="${c`Concluídas ${Math.round(n)}%, tempo do ciclo ${o.ciclo.pct}%`}">
            <i class="${g[0]}" style="width:${Math.min(100,n)}%"></i><b style="left:${o.ciclo.pct}%"></b>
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
          ${I(100*s/o.eixos.length,s,` / ${o.eixos.length}`,"eixos com a\xE7\xE3o lan\xE7ada",`${o.andamento} em andamento \xB7 ${o.planejado} ${o.planejado===1?"planejada":"planejadas"}`,"gacoes")}
          ${I(o.custoAcoes?Math.min(100,100*o.economia/o.custoAcoes):0,ea(o.economia),"","de economia por ano estimada (informada pelos setores) nas a\xE7\xF5es aprovadas",`${ea(o.economiaFeita)} com as j\xE1 conclu\xEDdas \xB7 custo informado ${ea(o.custoAcoes)}`,"gacoes")}
          ${I(o.custoMeses?100*o.receitaMeses/o.custoMeses:0,ea(o.receitaMeses),"","de arrecada\xE7\xE3o pr\xF3pria no ciclo",`custo de manuten\xE7\xE3o ${ea(o.custoMeses)}`,"gnumeros")}
          ${I(+p.semeadas?100*(+p.doadas||0)/+p.semeadas:0,(+p.doadas||0).toLocaleString("pt-BR"),"","mudas doadas pelo viveiro",`${+p.municipios?`${(+p.municipios).toLocaleString("pt-BR")} ${+p.municipios==1?"munic\xEDpio":"munic\xEDpios"} \xB7 `:""}${(+p.semeadas||0).toLocaleString("pt-BR")} produzidas`)}
        </div>
      </section>
      ${co(a)}
      <div class="two">${po(a)} ${mo(o)}</div>
      ${lo(a)}
      <div class="two">
        <section class="panel box" aria-labelledby="gs-cn-t">
          <h3 class="sx c-azul" id="gs-cn-t">${x(j.casa)}O campus em números</h3>
          ${uo(a)}
        </section>
        ${vo(a)}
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
              ${o.eixos.map(m)}
            </ul>
          </section>
          <section class="panel box">
            <h3 class="sx c-terra2">${x(j.grafico)}Custo e arrecadação por mês</h3>
            ${b}
          </section>
        </div>
      </details> `}var oa=o=>(o>=100?Math.round(o):Math.round(o*10)/10).toLocaleString("pt-BR"),sa=(o,a,e)=>e(o)===e(a)?e(o):`${e(o)} a ${e(a)}`,ta=o=>Math.round(o).toLocaleString("pt-BR"),$o=o=>(o.length>1?o.slice(0,-1).join(", ")+" e ":"")+o[o.length-1];function vo(o){const a=c`<h3 class="sx c-verde" id="gs-co2-t">${x(j.nuvem)}Balanço de carbono (estimativa)</h3>`;if(o===void 0)return c`<section class="panel box gs-co2">
      ${a}
      <div class="esq-l" aria-busy="true"><span></span><span></span></div>
    </section>`;if(!o)return c`<section class="panel box gs-co2" aria-labelledby="gs-co2-t">
      ${a}
      <p class="small">Aparece aqui depois que o script 22 for rodado no banco.</p>
    </section>`;const e=q.balancoCarbono(o,$.db.numeros_gestao||[],E(R())),t=ca.CARBONO,n=e.rebanho.filter(g=>g.t>0).map(g=>[`Rebanho: ${g.setor}`,`${ta(g.qtd)} ${g.qtd===1?"animal":"animais"} \xB7 metano da digest\xE3o`,g.t]).concat(e.consumos.filter(g=>g.meses>0).map(g=>[g.indicador.replace(/ \(.*\)$/,""),`${ta(g.quantidadeAno)} ${g.unidade} por ano${g.meses<12?` (m\xE9dia de ${g.meses} ${g.meses===1?"m\xEAs":"meses"})`:""}`,g.t])),s=`de ${Math.round(e.sob[0]*100)}% a ${Math.round(e.sob[e.sob.length-1]*100)}% vingando`,p=e.emite<=0?c`<p class="gs-co2-v">Ainda sem dados: o rebanho vem da Fazenda-escola e os consumos de “Números do mês”.</p>`:e.falta.length?c`<p class="gs-co2-v">
            <span class="chip f">Conta incompleta</span> ${e.falta.length>1?"Faltam":"Falta"} <b>${$o(e.falta)}</b>. Sem
            ${e.falta.length>1?"esses dados":"esse dado"}, ainda não dá para dizer se o campus é carbono neutro.
          </p>`:e.neutro&&!e.neutroCampus?c`<p class="gs-co2-v">
              <span class="chip ok">Neutro contando as mudas doadas (estimativa)</span> Só com as árvores plantadas no próprio campus a
              conta ainda não fecha; as mudas doadas para plantio contam se vingarem onde foram plantadas.
            </p>`:e.neutro?c`<p class="gs-co2-v">
                <span class="chip ok">Carbono neutro (estimativa)</span> Só as árvores plantadas no campus já capturam mais do que ele
                emite.
              </p>`:c`<p class="gs-co2-v">
                <span class="chip f">${e.talvez?"Perto de neutro":"Ainda n\xE3o \xE9 carbono neutro"}</span> Faltam
                <b>${sa(e.faltaMin,e.faltaMax,oa)} t de CO₂e por ano</b>: plantar no campus
                <b>${sa(e.mudasMin,e.mudasMax,ta)} mudas de árvore</b> fecharia a conta.
              </p>`;return c`<section class="panel box gs-co2" aria-labelledby="gs-co2-t">
    ${a} ${p}
    <ul class="hj-l gs-cn">
      ${n.map(g=>c`<li>
            <span><b>${g[0]}</b><small>${g[1]}</small></span
            ><span class="gs-cn-v">${oa(g[2])} t</span>
          </li>`)}
      <li class="gs-co2-tot">
        <span><b>Emite por ano</b></span
        ><span class="gs-cn-v">${oa(e.emite)} t</span>
      </li>
      <li>
        <span
          ><b>Captura das árvores plantadas no campus</b
          ><small>${ta(e.arvoresCampus)} ${e.arvoresCampus===1?"muda":"mudas"} · ${s}</small></span
        ><span class="gs-cn-v">${sa(e.capCampus[0],e.capCampus[1],oa)} t</span>
      </li>
      <li>
        <span
          ><b>Captura das mudas de árvore doadas para plantio</b
          ><small>${ta(e.arvoresDoadas)} ${e.arvoresDoadas===1?"muda doada":"mudas doadas"} · ${s}</small></span
        ><span class="gs-cn-v">${sa(e.capDoadas[0],e.capDoadas[1],oa)} t</span>
      </li>
      <li class="gs-co2-tot">
        <span><b>Captura por ano</b></span
        ><span class="gs-cn-v">${sa(e.capMin,e.capMax,oa)} t</span>
      </li>
      ${e.arvoresAntes>0&&c`<li class="gs-co2-antes">
          <span
            ><b>Mudas doadas antes do sistema (fora da conta)</b
            ><small
              >${ta(e.arvoresAntes)} ${e.arvoresAntes===1?"\xE1rvore":"\xE1rvores"} · ${s} · doadas antes do registro por município</small
            ></span
          ><span class="gs-cn-v">${sa(e.capAntes[0],e.capAntes[1],oa)} t</span>
        </li>`}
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
  </section>`}function na(){$.gBuscando||($.gBuscando=!0,$.api.numerosCampus().catch(()=>null).then(o=>{$.gBuscando=!1,o&&o.ciclo&&o.ciclo.ini&&o.ciclo.fim&&Object.assign(ca.GESTAO.CICLO,o.ciclo),$.mudar({gNumCampus:o?q.ajustarNumerosCampus(o):null})}))}function bo(){const o=ca.GESTAO.CICLO,a=$.gNumCampus===void 0;return a&&na(),c`<div class="hs-sec" id="hs-ciclo">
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
  </div>`}var fo=()=>$.eu&&$.eu.orgao?"setor:"+$.eu.orgao:"",ho=()=>wa("acoes_gestao",null,fo()),Co=()=>wa("numeros_gestao");function qo(){const o=[].concat(($.db.acoes_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["acoes_gestao",n])).concat(($.db.numeros_gestao||[]).filter(n=>n.aprovacao==="Enviado").map(n=>["numeros_gestao",n])),a=n=>($.db.pessoas.find(s=>s.id===n)||{}).nome||"",e=$.gapMais||100,t=([n,s])=>{const p=n==="acoes_gestao",g=p?[s.setor,s.custo>0?`custo ${U(s.custo)}`:"",s.economia>0?`economia ${U(s.economia)} por ano`:"",+s.pessoas>0?`${s.pessoas} pessoas`:""]:[s.setor,s.fonte?`fonte: ${s.fonte}`:""],m=q.tipoIndicador(s.indicador)==="consumo"?`${(+s.valor||0).toLocaleString("pt-BR",{maximumFractionDigits:2})} ${q.unidadeIndicador(s.indicador)}`:U(s.valor),r=p?s.titulo:`${s.indicador}: ${m}`,b=p?[]:($.db.numeros_gestao||[]).filter(l=>l.id!==s.id&&l.mes===s.mes&&l.indicador===s.indicador&&(l.setor||"")!==(s.setor||""));return c`<li class="at-item gs-ap" data-id="${s.id}">
      <div class="at-txt">
        <span class="at-tag">${p?c`${q.eixosDe(s).join(", ")} · ${s.situacao}`:c`Número do mês · ${W(s.mes)}`}</span>
        <b>${p?s.titulo:c`${s.indicador}: ${m}`}</b>
        <span class="small"
          >Lançado por ${a(s.criado_por)||"um setor"}${g.filter(Boolean).length?" \xB7 "+g.filter(Boolean).join(" \xB7 "):""}</span
        >
        ${s.descricao&&c`<span class="small">${s.descricao}</span>`}
        ${s.motivo&&c`<span class="small">Corrigido depois de devolvido. Motivo da devolução: ${s.motivo}</span>`}
        ${b.length>0&&c`<span class="small"
          >Também lançado neste mês: ${b.map(l=>(l.setor||"Campus")+" ("+(q.tipoIndicador(l.indicador)==="consumo"?(+l.valor||0).toLocaleString("pt-BR")+" "+q.unidadeIndicador(l.indicador):U(l.valor))+")").join(", ")}. O painel soma os setores: confira que não é a mesma conta.</span
        >`}
        ${s.evidencia&&x(Ia(s.evidencia,"Ver a evid\xEAncia","small"))}
      </div>
      <div class="at-prazo">
        ${p&&s.fim?c`${h(s.fim)}<small>${s.situacao==="Feito"?"pronto em":"prazo"}</small>`:p?c`<span class="at-sem">sem prazo</span>`:""}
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
            ${($.gsel||new Set).has(n+":"+s.id)?x("checked"):""}
          />Selecionar</label
        ><button type="button" class="b" data-gdevolver="${n+":"+s.id}" aria-label="${"Devolver: "+r}">Devolver</button
        ><button type="button" class="b p" data-gaprovar="${n+":"+s.id}" aria-label="${"Aprovar: "+r}">Aprovar</button>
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
              ${o.slice(0,e).map(t)}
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
          </div>`}`}async function So(o){if(!q.direcao($.eu))return;if(!o.length)return z("Marque \u201CSelecionar\u201D nos lan\xE7amentos que quer aprovar.");let a=0,e=0,t="";for(const p of o){const[g,m]=String(p).split(":"),r=($.db[g]||[]).find(f=>f.id===m);if(!r||r.aprovacao!=="Enviado"){e++;continue}z(`Aprovando ${a+1} de ${o.length}\u2026`);const b=Object.assign({},r,{aprovacao:"Aprovado",motivo:null}),l=q.validar($.db,g,b,r,$.eu);if(l){t=t||l;continue}const u=await ka(g,b,r);u.ok?a++:t=t||u.msg||"N\xE3o foi poss\xEDvel gravar."}$.gsel&&o.forEach(p=>$.gsel.delete(p));const n=o.length-a-e;if(!a&&!n)return z("Os marcados j\xE1 tinham sido decididos: a lista foi atualizada."),da(),_a(0);const s=pa().length-n;z((a?`${a} ${a===1?"aprovado":"aprovados"}: j\xE1 ${a===1?"conta":"contam"} no painel.`:"Nenhum aprovado.")+(n>0?` ${n} ${n===1?"ficou":"ficaram"} na lista: ${t||"o servidor n\xE3o respondeu; tente de novo."}`:"")+(s>0?` ${s.toLocaleString("pt-BR")} ${s===1?"continua esperando":"continuam esperando"} (n\xE3o ${s===1?"estava marcado":"estavam marcados"}).`:"")),da(),_a(0)}var Ba=()=>{const o=new Set($.gsel||[]);return document.querySelectorAll("#view [data-gsel]").forEach(a=>a.checked?o.add(a.dataset.gsel):o.delete(a.dataset.gsel)),[...o]},Ao=()=>{const o=new Set(pa());return Ba().filter(a=>o.has(a))};function jo(){const o=pa(),a=$.gsel||new Set,e=o.length>0&&o.every(t=>a.has(t));$.gsel=e?new Set:new Set(o),document.querySelectorAll("#view [data-gsel]").forEach(t=>t.checked=$.gsel.has(t.dataset.gsel)),Qa()}function Qa(){const o=Ao().length,a=pa().length,e=document.querySelector("#gs-marcados"),t=document.querySelector("#view [data-gselall] .gs-t");e&&(e.textContent=o?`${o.toLocaleString("pt-BR")} de ${a.toLocaleString("pt-BR")} marcados.`:""),t&&(t.textContent=a&&o===a?"Desmarcar todos":`Selecionar todos (${a.toLocaleString("pt-BR")})`)}document.addEventListener("change",o=>{const a=o.target&&o.target.closest&&o.target.closest("#view [data-gsel]");a&&($.gsel=$.gsel||new Set,a.checked?$.gsel.add(a.dataset.gsel):$.gsel.delete(a.dataset.gsel),Qa())});var pa=()=>["acoes_gestao","numeros_gestao"].flatMap(o=>($.db[o]||[]).filter(a=>a.aprovacao==="Enviado").map(a=>o+":"+a.id)),Ra=new Set;async function xo(o,a){if(!Ra.has(o)){Ra.add(o);try{return await yo(o,a)}finally{Ra.delete(o)}}}async function yo(o,a){const[e,t]=String(o).split(":"),n=($.db[e]||[]).find(f=>f.id===t);if(!n||!q.direcao($.eu))return;const s=document.getElementById("gmot-"+t),p=s&&s.closest(".gs-mot"),g=s&&s.value||"";if(!a&&!g.trim()){if(p&&p.hidden){p.hidden=!1,s.focus();return}if(s){let f=p&&p.querySelector(".gs-mot-err");p&&!f&&(f=document.createElement("p"),f.className="err gs-mot-err",f.id="gmot-err-"+t,p.appendChild(f)),f&&(f.textContent="Escreva o motivo para devolver: o setor l\xEA e corrige.",s.setAttribute("aria-describedby",f.id)),s.setAttribute("aria-invalid","true"),s.focus()}z("Para devolver, escreva o motivo (o setor v\xEA).");return}const m=Object.assign({},n,{aprovacao:a?"Aprovado":"Devolvido",motivo:a?null:g.trim()}),r=q.validar($.db,e,m,n,$.eu);if(r)return z(r);const b=await ka(e,m,n);if(!b.ok)return z(b.msg||"N\xE3o foi poss\xEDvel gravar.");z(a?"Aprovado: j\xE1 conta no painel.":"Devolvido ao setor, com o motivo.");const l=[...document.querySelectorAll("#view .gs-ap")],u=l.findIndex(f=>f.dataset.id===t);da(),_a(u)}function _a(o){const a=[...document.querySelectorAll("#view .gs-ap")],e=a[Math.min(Math.max(o,0),a.length-1)],t=e&&e.querySelector("button"),n=document.querySelector("#view h1, #view h2"),s=t||n;s&&(t||s.setAttribute("tabindex","-1"),s.focus({preventScroll:!1}))}var Eo=()=>{const o=($.db.pessoas||[]).filter(e=>q.DO_PROJETO.includes(e.perfil)&&q.CAMPUS.includes(e.campus)&&e.ativo!==!1),a=o.length>0&&c`<section class="panel box g-pr" aria-labelledby="g-pr-t">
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
    </section>`;return c`${wa("pessoas",e=>q.CAMPUS.includes(e.perfil))}${a}${q.direcao($.eu)?c`${bo()}${to()}`:""}`},ha=window.SQC=window.SQC||{},{html:M,cru:H}=ha.html,Ua=ha.dados,Ca=ha.regras,ia=ha.estado,N=o=>Math.round(+o||0).toLocaleString("pt-BR"),qa=(o,a,e)=>`${N(o)} ${Math.round(o)===1?a:e}`,La=o=>o.un==="R$"?`R$\xA0${N(o.v)}`:N(o.v);function Sa(o,a,e){const t=Ca.MARCOS.find(p=>p[0]===a),n=o.num[a]||0,s=t[3].find(p=>n<p);return I(s?100*n/s:100,N(n),s?` / ${N(s)}`:"",e,s?`pr\xF3ximo marco: ${N(s)}`:"todos os marcos alcan\xE7ados","gacoes")}function Ga(o,a){const e=o.filter(Boolean);return e.length?M`<ul class="hj-l gs-cn">
        ${e.map(t=>M`<li>
              <span><b>${t[0]}</b>${t[2]&&M`<small>${t[2]}</small>`}</span><span class="gs-cn-v">${t[1]}</span>
            </li>`)}
      </ul>`:M`<p class="small">${a}</p>`}function Mo(){const o=ia.gNumCampus;o===void 0&&na();const a=Ca.conquistasGestao(ia.db,o||{},E(R())),e=Object.fromEntries(a.destaques.map(r=>[r.k,r])),t=(r,b)=>e[r]&&[b||e[r].rot,La(e[r]),e[r].sub],n=a.marcos.filter(r=>r.feito).reduce((r,b)=>r+(b.de||1),0),s=M`<div class="head dx-cab gs-cab">
    <div>
      <h2>Conquistas</h2>
      <p>O que a gestão do campus já entregou desde ${h(Ua.GESTAO.CICLO.ini)}</p>
    </div>
    <div class="acts">
      ${a.texto&&M`<button type="button" class="b" data-gcopiar>Copiar o resumo para divulgar</button>`}
      <button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button>
    </div>
  </div>`;if(!a.destaques.length&&!a.linha.length)return M`${s}
        <section class="panel box">
          <h2 class="sx c-ouro">${H(j.bandeira)}Ainda não há conquistas</h2>
          <p>
            Quando uma ação for marcada como feita em Ações e aprovada pela Direção-Geral, ela aparece aqui — e também as entregas, os
            eventos, as capacitações e os números da fazenda.
          </p>
        </section>`;const p=(ia.agAb||{}).gq||{},g=r=>M`<li>
      <span
        ><b>${r.titulo}</b
        ><small
          >${Ca.eixosDe(r).join(", ")} · pronto em
          ${h(r.fim)}${r.setor?M` · ${r.setor}`:""}${+r.pessoas>0?M` · ${qa(r.pessoas,"pessoa","pessoas")}`:""}${+r.economia>0?M` · economia de R$\u00a0${N(r.economia)} por ano`:""}</small
        ></span
      ><span class="gq-a"
        >${r.evidencia&&H(Ia(r.evidencia,M`${H('Evid\xEAncia<span class="so"> de ')}${r.titulo}${H(" (abre em outra aba)</span>")}`,"b"))}${(ia.db.fotos_gestao||[]).some(b=>b.acao===r.id)&&M`<button type="button" class="b" data-gfotos="${r.id}">Fotos<span class="so"> de ${r.titulo}</span></button>`}<button
          type="button"
          class="b"
          data-edit="acoes_gestao:${r.id}"
        >
          Abrir<span class="so"> ${r.titulo}</span>
        </button></span
      >
    </li>`,m=(r,b)=>{const l=r.mes in p?p[r.mes]:!1,u=r.itens.reduce((f,_)=>f+(+_.pessoas>0?+_.pessoas:0),0);return M`<details class="ag-g" data-agm="gq" data-agk="${r.mes}" ${H(l?"open":"")}>
      <summary>
        <span class="ag-n"
          ><b>${W(r.mes+"-01")}</b><span class="ag-q">${qa(r.itens.length,"conquista","conquistas")}</span></span
        ><span class="ag-v">${u?qa(u,"pessoa","pessoas"):""}</span>
      </summary>
      ${l&&M`<ul class="hj-l gq-l">
        ${r.itens.map(g)}
      </ul>`}
    </details>`};return M`${s}
      <section class="dx-topo panel gs-dx gs-dx-c" aria-label="Conquistas em números">
        <div class="dx-exec">
          <span class="dx-rot">Ações concluídas</span>
          <div class="dx-exec-num"><b>${N(a.num.acoes)}</b></div>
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
          ${Ga([t("servidores"),t("capacitados"),e.terceirizados&&["A\xE7\xF5es com os terceirizados",N(e.terceirizados.v),e.terceirizados.sub],t("eventos","Eventos e feiras"),t("publico")],"Servidores novos, capacita\xE7\xF5es, a\xE7\xF5es com os terceirizados e eventos aparecem aqui quando forem feitos e aprovados.")}
        </section>
        <section class="panel box" aria-labelledby="gq-c-t">
          <h2 class="sx c-azul" id="gq-c-t">${H(j.casa)}Campus, fazenda e comunidade</h2>
          ${Ga([t("entregas"),t("parcerias"),t("mudas"),t("refeitorio"),t("economia")],"Entregas, parcerias e os n\xFAmeros da fazenda aparecem aqui quando houver.")}
          <p class="small">
            Os números da fazenda, do viveiro e do projeto de manejo são os mesmos das abas deles, desde ${h(Ua.GESTAO.CICLO.ini)}.
          </p>
        </section>
      </div>
      <section class="panel box" aria-labelledby="gq-l-t">
        <h2 class="sx c-mar" id="gq-l-t">${H(j.cal)}Linha do tempo</h2>
        ${a.linha.length?M`<div class="ag-l gq-lt">${a.linha.map(m)}</div>`:M`<p class="small">Nenhuma ação da gestão marcada como feita e aprovada ainda.</p>`}
      </section>
      <details class="panel dx-mais gq-mais">
        <summary><span class="dx-mais-t"><b>Todos os marcos</b><small>alcançados e o próximo de cada assunto</small></span></summary>
        <p class="small">De cada assunto, o maior marco alcançado e o próximo a alcançar.</p>
        ${Ga(a.marcos.map(r=>[r.titulo,r.feito?"alcan\xE7ado":`${r.meta-r.atual===1?"falta":"faltam"} ${N(r.meta-r.atual)}`,r.feito?r.de>1?`${r.de} marcos neste assunto`:"":`${N(r.atual)} de ${N(r.meta)}`]),"")}
      </details>`}async function Oo(){const o=Ca.conquistasGestao(ia.db,ia.gNumCampus||{},E(R())),a={"A\xE7\xF5es conclu\xEDdas":"a\xE7\xE3o conclu\xEDda",Entregas:"entrega","Parcerias firmadas":"parceria firmada","Eventos e feiras":"evento ou feira","Pessoas capacitadas":"pessoa capacitada","A\xE7\xF5es com os terceirizados":"a\xE7\xE3o com os terceirizados","Servidores novos":"servidor novo","Participa\xE7\xF5es em eventos e forma\xE7\xF5es":"participa\xE7\xE3o em eventos e forma\xE7\xF5es","Mudas doadas":"muda doada","Litros de leite no refeit\xF3rio":"litro de leite no refeit\xF3rio"},e=n=>n.un==="R$"?`\u2022 ${n.rot}: ${La(n)}`:`\u2022 ${La(n)} ${+n.v==1&&a[n.rot]?a[n.rot]:n.rot.toLowerCase()}${n.un?" "+n.un:""}`,t=[o.texto,"",...o.destaques.map(n=>e(n)+(n.sub?` (${n.sub})`:""))].join(`
`);try{await navigator.clipboard.writeText(t),z("Resumo copiado. Cole onde quiser divulgar.")}catch{z("N\xE3o foi poss\xEDvel copiar neste navegador. Selecione o texto do resumo e copie.")}}var Aa=window.SQC=window.SQC||{},{html:S,cru:ra}=Aa.html,Do=Aa.dados,ja=Aa.regras,V=Aa.estado,Va={EN:"c-azul",PE:"c-roxo",EX:"c-verde",GE:"c-mar",AE:"c-terra",CI:"c-ouro",IN:"c-terra2",RH:"c-oliva"},wo={feito:["ok","Contemplada"],andamento:["f","Em andamento"],planejado:["","Planejada"],relacionado:["info","S\xF3 registro relacionado"],"":["f","Ainda sem registro"]},L=o=>Math.round(+o||0).toLocaleString("pt-BR"),xa=(o,a,e)=>`${L(o)} ${Math.round(o)===1?a:e}`,Wa=o=>String(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();function Ro(o){const a=[];return o.acoes.slice().sort((e,t)=>String(t.fim||t.inicio||"").localeCompare(String(e.fim||e.inicio||""))).forEach(e=>a.push(S`<li>
          <span
            ><b>${e.titulo}</b
            ><small
              >Ação da gestão · ${e.situacao}${e.fim?S` · ${e.situacao==="Feito"?"pronta em":"prazo"} ${h(e.fim)}`:""}</small
            ></span
          ><button type="button" class="b" data-edit="acoes_gestao:${e.id}">Abrir<span class="so"> ${e.titulo}</span></button>
        </li>`)),o.outros.forEach(e=>a.push(S`<li>
        <span
          ><b>${e.un?e.un.join(" \xB7 "):e.n?xa(e.n,"registro","registros"):L(e.q)}</b
          ><small>${e.rot}${!e.un&&e.n&&e.q?S` · ${L(e.q)} no total`:""}</small></span
        >
      </li>`)),o.numeros&&a.push(S`<li>
        <span><b>${xa(o.numeros,"lan\xE7amento","lan\xE7amentos")}</b><small>Números do mês</small></span>
      </li>`),a}function _o(){const o=V.gNumCampus;o===void 0&&na();const a=ja.planoAndamento(V.db,o||null,E(R())),e=a.total?Math.round(100*a.feito/a.total):0,t=(V.db.acoes_gestao||[]).filter(d=>d.aprovacao==="Aprovado"),n=t.filter(d=>ja.planoDe("acoes_gestao",d).length).length,s=(V.agF||{}).gpl||"",p=Wa((V.agQ||{}).gpl||"").trim(),g=(V.agAb||{}).gpl||{},m=d=>(!s||(s==="sem"?!d.estado:s==="feito"?d.estado==="feito":s==="rel"?d.estado==="relacionado":d.estado==="andamento"||d.estado==="planejado"))&&(!p||Wa(d.cod+" "+d.texto+" "+d.acoes.map(y=>y.titulo).join(" ")).includes(p)),r=d=>!d.estado,b=d=>d.itens.filter(r).length,l=a.dims.reduce((d,y)=>d+b(y),0),u=a.dims.filter(b).sort((d,y)=>b(y)-b(d)),f=ja.podeGravar(V.eu,"acoes_gestao"),_=d=>new Set((V.db.acoes_gestao||[]).filter(y=>y.aprovacao===d).flatMap(y=>ja.planoDe("acoes_gestao",y))),C=_("Enviado"),K=_("Devolvido"),$a=l>0&&S`<section class="panel pl-foco" aria-labelledby="pl-f-t">
      <div>
        <h2 id="pl-f-t">${l===1?"1 a\xE7\xE3o do plano ainda sem registro":`${L(l)} a\xE7\xF5es do plano ainda sem registro`}</h2>
        <p>${u.length>1?"Onde faltam mais: ":""}${u.slice(0,3).map(d=>`${d.nome} (${b(d)})`).join(", ")}</p>
      </div>
      <button type="button" class="b" data-plfalta>Ver só essas</button>
    </section>`,va=S`<div class="head dx-cab gs-cab">
    <div>
      <h2>Plano de ação</h2>
      <p>
        As ${L(a.total)} ações do plano de ação da gestão 2024–2028, por dimensão, com o que já foi feito para cada uma desde
        ${h(Do.GESTAO.CICLO.ini)}
      </p>
    </div>
    <div class="acts"><button type="button" class="b p" data-tab="gacoes">Registrar em Ações</button></div>
  </div>`,Oa=d=>S`<li class="pl-d ${Va[d.pre]||""}">
      <span class="pl-dn">${ra(j[d.ic]||"")}<b>${d.nome}</b></span>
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
    </li>`,Da=d=>{const y=wo[d.estado],Z=Ro(d);return S`<li class="pl-i ${r(d)?"pl-falta":""}">
      <div class="pl-it">
        <span class="pl-c">${d.cod}</span>
        <p>${d.texto}</p>
        <span class="chip ${y[0]}">${y[1]}</span>
      </div>
      ${Z.length>0&&S`<ul class="hj-l gs-cn pl-o">
        ${Z}
      </ul>`}
      ${r(d)&&(C.has(d.cod)?S`<p class="small pl-esp">Já há uma ação enviada, esperando a aprovação.</p>`:K.has(d.cod)?S`<p class="small pl-esp">Já há uma ação devolvida para corrigir, na aba Ações.</p>`:f&&S`<button type="button" class="b" data-new="acoes_gestao" data-pre="plano:${d.cod}">Registrar ação<span class="so"> para ${d.cod}: ${d.texto}</span></button>`)}
    </li>`},B=(d,y)=>{const Z=d.itens.filter(m).sort((v,D)=>r(D)-r(v));if(!Z.length)return"";const i=p||s?!0:d.pre in g?g[d.pre]:!1;return S`<details class="ag-g pl-g ${Va[d.pre]||""}" data-agm="gpl" data-agk="${d.pre}" ${ra(i?"open":"")}>
      <summary>
        <span class="ag-n">${ra(j[d.ic]||"")}<b>${d.nome}</b><span class="ag-q">${xa(d.total,"a\xE7\xE3o","a\xE7\xF5es")}</span></span
        ><span class="ag-v"
          >${b(d)>0&&S`<span class="chip f">${b(d)} sem registro</span>`}<span class="chip ${d.feito?"ok":""}">${d.feito} ${d.feito===1?"contemplada":"contempladas"}</span></span
        >
      </summary>
      ${i&&S`<ul class="pl-l">
        ${Z.map(Da)}
      </ul>`}
    </details>`},Y=a.dims.map(B).filter(Boolean);return S`${va}
      ${$a}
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
          ${I(e,L(a.feito),` / ${L(a.total)}`,"itens do plano contemplados",`por a\xE7\xE3o da gest\xE3o feita e aprovada \xB7 ${L(a.relacionado)} s\xF3 com registro relacionado \xB7 ${L(a.total-a.feito-a.andamento-a.planejado-a.relacionado)} sem nada`)}
          ${I(a.total?100*(a.andamento+a.planejado)/a.total:0,L(a.andamento+a.planejado),"","em andamento ou planejadas","nas a\xE7\xF5es da gest\xE3o aprovadas","gacoes")}
          ${I(a.dims.length?100*a.dims.filter(d=>d.feito).length/a.dims.length:0,L(a.dims.filter(d=>d.feito).length),` / ${a.dims.length}`,"dimens\xF5es com a\xE7\xE3o contemplada",a.dims.some(d=>!d.feito)?"faltam: "+a.dims.filter(d=>!d.feito).map(d=>d.nome).join(", "):"todas as dimens\xF5es t\xEAm a\xE7\xE3o")}
          ${I(t.length?100*n/t.length:0,L(n),` / ${L(t.length)}`,"a\xE7\xF5es da gest\xE3o ligadas ao plano",t.length?"das aprovadas em A\xE7\xF5es":"nenhuma a\xE7\xE3o aprovada ainda","gacoes")}
        </div>
      </section>
      <section class="panel box" aria-labelledby="pl-d-t">
        <h2 class="sx c-mar" id="pl-d-t">${ra(j.alvo)}Por dimensão</h2>
        <ul class="pl-ds">
          ${a.dims.map(Oa)}
        </ul>
        <p class="small pl-leg">
          Na cor de cada dimensão: <span class="pl-lg1" aria-hidden="true"></span> parte cheia, contemplada;
          <span class="pl-lg2" aria-hidden="true"></span> parte clara, em andamento ou planejada
        </p>
      </section>
      <section class="panel box" aria-labelledby="pl-l-t">
        <h2 class="sx c-azul" id="pl-l-t">${ra(j.lupa)}Ações do plano</h2>
        <div class="ag-f pl-f">
          <div class="fld">
            <label for="pl-sit">Situação</label>
            <select id="pl-sit" data-agf="gpl">
              ${[["","Todas"],["feito","Contempladas"],["and","Em andamento ou planejadas"],["rel","S\xF3 com registro relacionado"],["sem","Ainda sem registro"]].map(([d,y])=>S`<option value="${d}" ${ra(d===s?"selected":"")}>${y}</option>`)}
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
      </section>`}var ya=window.SQC=window.SQC||{},{html:X,cru:Na}=ya.html,ma=ya.regras,O=ya.estado,J={},ua={},Ea=o=>(O.db.fotos_gestao||[]).filter(a=>a.acao===o).sort((a,e)=>(a.criado_em||"")<(e.criado_em||"")?-1:1);function Ha(o){return!o||!ma.doCampus(O.eu)?!1:ma.direcao(O.eu)||o.criado_por===O.eu.id&&o.aprovacao!=="Aprovado"}var Lo=o=>Ea(o).length;function Pa(o,a){const e=za("acoes_gestao",o);if(!e)return;O.ed=null;const t=Ea(o),n=Ha(e);F("#frm").className="fm",F("#frm").innerHTML=X`<div class="fm-cab"><div><span class="fm-eye">Fotos da ação</span><h2>${e.titulo}</h2></div><button type="button" class="fm-x" data-fechar aria-label="Fechar">×</button></div>
   <div class="fm-corpo"><p class="fm-sub">${ma.eixosDe(e).join(", ")} · ${e.situacao}</p>
    <div class="fm-oque"><span>Evidência</span><p>Fotos de antes, durante e depois servem de evidência no relatório da gestão. Só a gestão do campus vê. A foto sobe reduzida e sem a localização gravada pelo celular. Até 10 por ação.${n?"":" Depois que a Dire\xE7\xE3o-Geral aprova a a\xE7\xE3o, s\xF3 ela muda as fotos."}</p></div>
    ${t.length?X`<ul class="ft-g">${t.map(s=>X`<li><div class="ft-i" data-gfimg="${s.id}" role="img" aria-label="${s.legenda||"Foto da a\xE7\xE3o"}"><span class="small">carregando…</span></div>
      <div class="ft-d">${s.legenda?X`<small>${s.legenda}</small>`:Na("<small>sem legenda</small>")}
      ${n?X`<button type="button" class="ab d" title="Excluir foto" data-gfotodel="${s.id}">${Na(eo)}<span class="so">Excluir foto</span></button>`:""}</div></li>`)}</ul>`:Na('<p class="small">Nenhuma foto ainda.</p>')}
    ${n&&t.length<10?X`<h3 class="fm-sec">Anexar foto</h3><div class="fields"><div class="fld w"><label for="gf_leg">Legenda (opcional)</label><input id="gf_leg" maxlength="300" placeholder="Ex.: antes da reforma; rampa pronta"></div></div>
      <div class="acts"><label class="b p imp-b">Tirar foto<input type="file" id="gf_cam" data-gfacao="${o}" accept="image/*" capture="environment" class="imp-f"></label><label class="b imp-b">Escolher foto<input type="file" id="gf_arq" data-gfacao="${o}" accept="image/jpeg,image/png,image/webp,image/heic" class="imp-f"></label></div>`:""}</div>
   <div class="fm-pe"><div class="err" id="ferr" role="alert"></div><div class="ok-msg" id="fok" role="status">${a||""}</div><div class="frow"><button type="button" class="b" data-fechar>Fechar</button></div></div>`,F("#dlg").open?F("#frm .fm-x").focus():F("#dlg").showModal(),t.forEach(async s=>{const p=document.querySelector(`[data-gfimg="${CSS.escape(s.id)}"]`);if(p)try{J[s.id]||(J[s.id]=URL.createObjectURL(await O.api.arquivoFotoGestao(s))),p.innerHTML=X`<img src="${J[s.id]}" alt="${s.legenda||"Foto da a\xE7\xE3o"}" loading="lazy">`}catch(g){p.innerHTML=X`<span class="small">${g.semRede?"Sem internet: a foto aparece quando o sinal voltar.":g.message}</span>`}})}async function Go(o,a){if(!za("acoes_gestao",o)||!a)return;const t=s=>{F("#ferr").textContent=s,F("#fok").textContent=""};if(!so()&&navigator.onLine===!1)return t("A foto precisa de internet para subir. Guarde a foto no celular e anexe quando o sinal voltar.");let n;try{F("#fok").textContent="Preparando a foto\u2026",n=await ya.fotodia.reduzir(a)}catch(s){return t(s.message)}F("#fok").textContent="Enviando\u2026";try{const s=await O.api.enviarFotoGestao(o,n,((F("#gf_leg")||{}).value||"").trim());if(!O.eu||!O.db)return;(O.db.fotos_gestao||[]).some(p=>p.id===s.id)||(O.db.fotos_gestao=(O.db.fotos_gestao||[]).concat([s])),J[s.id]=URL.createObjectURL(n),ua[s.id]=n,da(),Pa(o,"Foto anexada.")}catch(s){t(s.semRede?"Sem internet agora: a foto n\xE3o subiu. Tente de novo quando o sinal voltar.":s.message)}}async function No(o){const a=(O.db.fotos_gestao||[]).find(e=>e.id===o);if(a)try{await O.api.excluirFotoGestao(a),O.db.fotos_gestao=(O.db.fotos_gestao||[]).filter(e=>e.id!==o),delete J[o],da(),Pa(a.acao,"Foto exclu\xEDda.")}catch(e){const t=F("#ferr");t?t.textContent=ma.mensagemErro?ma.mensagemErro(e):e.message:z(e.message)}}async function Xa(o){try{const a=ua[o.id]||(ua[o.id]=await O.api.arquivoFotoGestao(o));return await new Promise((e,t)=>{const n=new FileReader;n.onload=()=>e(n.result),n.onerror=t,n.readAsDataURL(a)})}catch{return""}}function Po(){Object.keys(J).forEach(o=>{URL.revokeObjectURL(J[o]),delete J[o]}),Object.keys(ua).forEach(o=>delete ua[o])}var Ma=window.SQC=window.SQC||{},{html:A}=Ma.html,ga=Ma.dados,P=Ma.regras,T=Ma.estado,k=o=>Math.round(+o||0).toLocaleString("pt-BR"),Ja=(o,a,e)=>`${k(o)} ${Math.round(o)===1?a:e}`,Ka={acoes:"a\xE7\xE3o conclu\xEDda",entregas:"entrega",parcerias:"parceria firmada",eventos:"evento ou feira",capacitados:"pessoa capacitada",servidores:"servidor novo",mudas:"muda doada",terceirizados:"a\xE7\xE3o com os terceirizados",publico:"participa\xE7\xE3o em evento ou forma\xE7\xE3o",refeitorio:"litro de leite no refeit\xF3rio"},Ya=o=>Number(o.v)===1&&Ka[o.k]?Ka[o.k]:String(o.rot).toLowerCase();function Za(o){const a=ga.GESTAO.CICLO.ini,e=[["ciclo","Desde o in\xEDcio do ciclo",a,o]];for(let n=+a.slice(0,4)+1;n<=+o.slice(0,4);n++)e.push([String(n),String(n),`${n}-01-01`<a?a:`${n}-01-01`,`${n}-12-31`>o?o:`${n}-12-31`]);const t=new Date(o+"T12:00");return t.setDate(1),t.setMonth(t.getMonth()-11),e.push(["12m","\xDAltimos 12 meses",E(t)<a?a:E(t),o]),e}function ao(o){const a=Za(E(R())).find(e=>e[0]===o);a&&(T.grel={k:a[0],de:a[2],ate:a[3]})}function Fo(o,a){const e=T.db,t=s=>String(s||"")>=o&&String(s||"")<=a,n=s=>String(s||"").slice(0,7)>=o.slice(0,7)&&String(s||"").slice(0,7)<=a.slice(0,7);return Object.assign({},e,{acoes_gestao:(e.acoes_gestao||[]).filter(s=>s.situacao==="Feito"&&String(s.fim||"")<=a?t(s.fim):(s.inicio?String(s.inicio)<=a:a>=E(R()))||s.situacao==="Planejado"&&a>=E(R())).map(s=>s.situacao==="Feito"&&String(s.fim||"")>a?Object.assign({},s,{situacao:"Em andamento"}):s),numeros_gestao:(e.numeros_gestao||[]).filter(s=>n(s.mes)),eventos:Array.isArray(e.eventos)?e.eventos.filter(s=>t(s.data)):e.eventos,producao:Array.isArray(e.producao)?e.producao.filter(s=>t(s.data)):e.producao})}function zo(){const o=E(R());T.grel||ao("ciclo");const{de:a,ate:e,k:t}=T.grel,n=T.gNumCampus;n===void 0&&na();const s=Fo(a,e),p=(s.acoes_gestao||[]).filter(i=>i.aprovacao==="Aprovado"),g=p.filter(i=>i.situacao==="Feito").sort((i,v)=>String(i.fim).localeCompare(String(v.fim))),m=p.filter(i=>i.situacao!=="Feito").sort((i,v)=>String(i.fim||"9").localeCompare(String(v.fim||"9"))),r=t==="ciclo",b=r?n||{}:{},l=P.conquistasGestao(s,b,e),u=P.planoAndamento(s,r&&n||null,e),f={};(s.numeros_gestao||[]).filter(i=>i.aprovacao==="Aprovado").forEach(i=>{const v=P.tipoIndicador(i.indicador);if(v!=="custo"&&v!=="receita"&&v!=="execucao"&&v!=="anulacao")return;const D=f[i.mes]=f[i.mes]||{mes:i.mes,custo:0,receita:0,execucao:0};v==="anulacao"?D.execucao-=+i.valor||0:D[v]+=+i.valor||0});const _=Object.values(f).sort((i,v)=>i.mes<v.mes?-1:1),C=i=>_.reduce((v,D)=>v+D[i],0),K=[];for(let i=+a.slice(0,4);i<=+e.slice(0,4);i++){const v=(T.db.numeros_gestao||[]).filter(w=>w.aprovacao==="Aprovado"&&String(w.mes||"").slice(0,4)===String(i)),D=v.filter(w=>P.tipoIndicador(w.indicador)==="orcamento").sort((w,Q)=>w.mes<Q.mes?1:-1)[0];if(!D)continue;const la=v.filter(w=>P.tipoIndicador(w.indicador)==="execucao").reduce((w,Q)=>w+(+Q.valor||0),0)-v.filter(w=>P.tipoIndicador(w.indicador)==="anulacao").reduce((w,Q)=>w+(+Q.valor||0),0),ba=w=>v.filter(Q=>P.tipoIndicador(Q.indicador)===w).reduce((Q,oo)=>Q+(+oo.valor||0),0);K.push([i,(+D.valor||0)+ba("credito")-ba("corte"),la])}const $a=g.map(i=>[i,Ea(i.id)[0]]).filter(i=>i[1]).slice(-12),va=i=>P.planoDe("acoes_gestao",i).join(", ")||"\u2014",Oa=Za(o),Da=A`<div class="rel-topo noprint">
    <div class="rel-per" role="group" aria-label="Período do relatório">
      ${Oa.map(([i,v])=>A`<button type="button" class="b s${i===t?" on":""}" data-grp="${i}" aria-pressed="${String(i===t)}">${v}</button>`)}
    </div>
    <div class="rel-bts acts">
      <button type="button" class="b" data-print>Imprimir</button><button type="button" class="b" data-relpdf>Compartilhar PDF</button
      ><button type="button" class="b p" data-relword>Baixar para o Word</button>
    </div>
  </div>`,B=(i,v,D)=>v.length?A`<div class="scroll" role="region" aria-label="${i.join(", ")}" tabindex="0">
          <table>
            <thead>
              <tr>
                ${i.map(la=>A`<th>${la}</th>`)}
              </tr>
            </thead>
            <tbody>
              ${v.map(la=>A`<tr>
                    ${la.map(ba=>A`<td>${ba}</td>`)}
                  </tr>`)}
            </tbody>
          </table>
        </div>`:A`<p>${D}</p>`,Y=i=>P.aprovadoPelaMesmaPessoa(i)?"lan\xE7ado e aprovado pela Dire\xE7\xE3o-Geral":i.alterado_dg?"alterado pela Dire\xE7\xE3o-Geral":"",d=[].concat(p.map(i=>["A\xE7\xE3o",i.titulo+(i.setor?` (${i.setor})`:""),i])).concat((s.numeros_gestao||[]).filter(i=>i.aprovacao==="Aprovado").map(i=>["N\xFAmero do m\xEAs",`${i.indicador}, ${W(i.mes)}${i.setor?` (${i.setor})`:""}`,i])).filter(([,,i])=>Y(i)),y=i=>Y(i)?` [${Y(i)}]`:"",Z=A`<div class="rel gr-rel">
    <header class="panel rel-doc rd-cab">
      <div class="rdc-top">
        <span class="rdc-tag"
          ><img src="assets/icone.svg" alt="" width="40" height="40" /><span class="rel-sup">Relatório da gestão</span></span
        ><span class="rdc-per"><span class="so">Período: </span>${h(a)} a ${h(e)}</span>
      </div>
      <div class="rdc-tit">
        <h2>Gestão do IFRN Campus Apodi</h2>
        <p class="rdc-sub">Ciclo de gestão de ${h(ga.GESTAO.CICLO.ini)} a ${h(ga.GESTAO.CICLO.fim)}</p>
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
        ${Ja(g.length,"a\xE7\xE3o conclu\xEDda","a\xE7\xF5es conclu\xEDdas")} no período e ${Ja(m.length,"a\xE7\xE3o","a\xE7\xF5es")} em andamento ou
        ${m.length===1?"planejada":"planejadas"}. ${u.feito} das ${u.total} ações do plano de ação da gestão
        ${u.feito===1?"foi contemplada":"foram contempladas"} por ações da gestão concluídas e aprovadas${u.relacionado>0&&A`; ${u.relacionado===1?"outra tem":`outras ${u.relacionado} t\xEAm`} só registro relacionado (números do mês, projeto de
        manejo ou fazenda), que não é conferido contra o plano`}.
      </p>
      <h4>Aprovação</h4>
      <p>
        ${d.length?`Dos itens aprovados no per\xEDodo, ${d.length===1?"um n\xE3o passou":d.length+" n\xE3o passaram"} pela aprova\xE7\xE3o de outra pessoa: foram lan\xE7ados e aprovados pela pr\xF3pria Dire\xE7\xE3o-Geral, ou alterados por ela depois de o setor enviar.`:p.length+(s.numeros_gestao||[]).filter(i=>i.aprovacao==="Aprovado").length?"Todos os itens aprovados no per\xEDodo foram lan\xE7ados por um setor e aprovados pela Dire\xE7\xE3o-Geral, sem altera\xE7\xE3o dela.":"Nenhum item aprovado no per\xEDodo."}
      </p>
      ${d.length>0&&B(["Tipo","Item","Aprova\xE7\xE3o"],d.map(([i,v,D])=>[i,v,Y(D)]),"")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>2. Plano de ação da gestão</h3>
      <p>
        Ação do plano contemplada: tem ação da gestão concluída e aprovada no período, ligada a ela por quem lançou e conferida pela
        Direção-Geral. Registro relacionado: algo do projeto de manejo, da fazenda ou dos números do mês que as palavras ou o tipo ligam a
        ela; mostra atividade, mas não comprova o cumprimento.
      </p>
      ${B(["Dimens\xE3o","Contempladas","Em andamento ou planejadas","S\xF3 registro relacionado","Total"],u.dims.map(i=>[i.nome,k(i.feito),k(i.andamento+i.planejado),k(i.relacionado),k(i.total)]).concat([["Total",k(u.feito),k(u.andamento+u.planejado),k(u.relacionado),k(u.total)]]),"")}
      <h4>Ações do plano contempladas</h4>
      ${B(["C\xF3digo","A\xE7\xE3o do plano","O que contemplou"],u.dims.flatMap(i=>i.itens).filter(i=>i.estado==="feito").map(i=>[i.cod,i.texto,i.acoes.filter(v=>v.situacao==="Feito").map(v=>v.titulo).join("; ")]),"Nenhuma a\xE7\xE3o do plano contemplada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>3. O que ficou pronto</h3>
      ${B(["Eixo","A\xE7\xE3o","Pronta em","Custo","Plano"],g.map(i=>[P.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:"")+y(i),h(i.fim),i.custo?G(i.custo):"\u2014",va(i)]),"Nenhuma a\xE7\xE3o conclu\xEDda e aprovada no per\xEDodo.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>4. Em andamento e planejado</h3>
      ${B(["Eixo","A\xE7\xE3o","Situa\xE7\xE3o","Prazo","Plano"],m.map(i=>[P.eixosDe(i).join(", "),i.titulo+(i.setor?` (${i.setor})`:"")+y(i),i.situacao,i.fim?h(i.fim):"\u2014",va(i)]),"Nenhuma a\xE7\xE3o em andamento ou planejada aprovada.")}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>5. Custo, arrecadação e orçamento</h3>
      ${B(["M\xEAs","Custo de manuten\xE7\xE3o","Arrecada\xE7\xE3o pr\xF3pria","Despesa executada"],_.map(i=>[W(i.mes),G(i.custo),G(i.receita),G(i.execucao)]).concat(_.length?[["Total",G(C("custo")),G(C("receita")),G(C("execucao"))]]:[]),"Nenhum n\xFAmero do m\xEAs aprovado no per\xEDodo.")}
      ${K.length>0&&A`<h4>Execução do orçamento</h4>
        ${B(["Ano","Or\xE7amento (LOA)","Executado","%"],K.map(([i,v,D])=>[String(i),G(v),G(D),v?Math.round(100*D/v)+"%":"\u2014"]),"")}`}
    </section>
    <section class="panel rel-doc rs gr-s">
      <h3>6. O campus em números</h3>
      ${n&&!r?A`<ul>
              ${l.destaques.map(i=>A`<li>${i.un==="R$"?G(i.v):k(i.v)} ${Ya(i)}${i.sub?A` (${i.sub})`:""}</li>`)}
            </ul>
            <p>
              Os números da fazenda, do viveiro e do projeto de manejo saem só no relatório desde o início do ciclo: o servidor entrega o
              total desde ${h(ga.GESTAO.CICLO.ini)}, não por período.
            </p>`:n?A`<ul>
                ${l.destaques.map(i=>A`<li>${i.un==="R$"?G(i.v):k(i.v)} ${Ya(i)}${i.sub?A` (${i.sub})`:""}</li>`)}
              </ul>
              <p>Os números da fazenda, do viveiro e do projeto de manejo valem desde ${h(ga.GESTAO.CICLO.ini)}, como nas abas deles.</p>`:A`<p>Os números da fazenda e do projeto de manejo aparecem depois que o banco os entregar (script 24 ou mais novo).</p>`}
    </section>
    ${$a.length>0&&A`<section class="panel rel-doc rs gr-s">
      <h3>7. Fotos das ações concluídas</h3>
      <ul class="gr-fotos">
        ${$a.map(([i,v])=>A`<li>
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
          <span class="rd-ass-l" aria-hidden="true"></span><b>${P.direcao(T.eu)&&T.eu.nome?T.eu.nome:""}</b
          ><span>Direção-Geral do IFRN Campus Apodi</span>
        </div>
      </div>
    </div>
  </div>`;return setTimeout(ko,0),A`<div class="head dx-cab gs-cab noprint">
        <div>
          <h2>Relatório da gestão</h2>
          <p>Para o Conselho Escolar, a prestação de contas e a reitoria: monte por período, confira e baixe em PDF ou Word.</p>
        </div>
      </div>
      ${Da} ${Z}`}async function ko(){for(const o of document.querySelectorAll("#view .gr-rel [data-grfoto]")){if(o.querySelector("img")||o.dataset.erro)continue;const a=(T.db.fotos_gestao||[]).find(s=>s.id===o.dataset.grfoto),e=a?await Xa(a):"",t=o.querySelector("span.small");if(!e){o.dataset.erro="1",t&&(t.textContent="A foto n\xE3o carregou.");continue}const n=document.createElement("img");n.src=e,n.alt=(o.querySelector("figcaption")||{}).textContent||"Foto da a\xE7\xE3o",t&&t.replaceWith(n)}}export{Fa as IC_EIXO,Pa as abrirFotosGestao,I as anel,Go as anexarFotoGestao,So as aprovarVarios,na as carregarNumerosCampus,Oo as copiarConquistas,xo as decidir,ao as escolherPeriodo,Po as esquecerFotosGestao,No as excluirFotoGestao,Xa as fotoParaRelatorio,Ea as fotosDe,Ba as marcados,jo as marcarTodos,Lo as nFotos,Ha as podeFoto,ea as rsCurto,Eo as telaGAcessos,ho as telaGAcoes,qo as telaGAprovar,Mo as telaGConquistas,Co as telaGNumeros,go as telaGPainel,_o as telaGPlano,zo as telaGRelatorio,pa as todos};
