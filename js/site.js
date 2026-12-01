// Edições (exemplos)
const ISSUES=[
 {n:"Nº 12",t:"Heine",g:"H",c:"c1",k:"filosofia",h:"O poeta que anunciou o século",m:"Maio 2026 · Encarte especial"},
 {n:"Nº 11",t:"Sócrates",g:"Σ",c:"c2",k:"filosofia",h:"A pergunta como método",m:"Abril 2026"},
 {n:"Nº 10",t:"Canudos",g:"C",c:"c3",k:"historia",h:"O sertão contra a República",m:"Março 2026"},
 {n:"Nº 9",t:"Spinoza",g:"S",c:"c5",k:"filosofia",h:"Deus, natureza e liberdade",m:"Fevereiro 2026"},
 {n:"Nº 8",t:"1789",g:"R",c:"c4",k:"historia",h:"A revolução que não terminou",m:"Janeiro 2026"},
 {n:"Nº 7",t:"Estoicos",g:"Ε",c:"c6",k:"filosofia",h:"Viver bem quando tudo falha",m:"Dezembro 2025"},
 {n:"Nº 6",t:"Império",g:"I",c:"c7",k:"historia",h:"O Brasil de Pedro II",m:"Novembro 2025"},
 {n:"Nº 5",t:"Hannah Arendt",g:"A",c:"c2",k:"filosofia",h:"Pensar depois da catástrofe",m:"Outubro 2025"}
];
const box=document.getElementById('issues');
function draw(f){
  box.innerHTML=ISSUES.filter(i=>f==='todas'||i.k===f).map(i=>`
   <article class="issue">
     <div class="mini ${i.c}"><span class="n">${i.n}</span><div class="band"><span>DESTAQUE</span><b>IN</b></div><div class="glyph" aria-hidden="true">${i.g}</div><div class="t">${i.t}</div></div>
     <h3>${i.h}</h3><span class="meta">${i.m} · ${i.k==='filosofia'?'Filosofia':'História'}</span>
     <a href="#assinar">Ler edição</a>
   </article>`).join('');
}
document.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));
  draw(b.dataset.f);
}));
draw('todas');

// Podcast (exemplos)
const EPS=[["Heine e o fim da era romântica","Ep. 12 · com a edição de maio","41:20"],["Sócrates precisava morrer?","Ep. 11","38:05"],["Canudos pelas cartas dos soldados","Ep. 10","46:12"],["Spinoza em 40 minutos","Ep. 9","40:33"]];
const eps=document.getElementById('eps');
eps.innerHTML=EPS.map((e,i)=>`<li><button class="play" id="play-${i}" aria-pressed="false" aria-label="Tocar ${e[0]}">▶</button><div class="info"><b>${e[0]}</b><span>${e[1]}</span></div><span class="dur">${e[2]}</span></li>`).join('');
eps.addEventListener('click',ev=>{
  const b=ev.target.closest('.play'); if(!b) return;
  const on=b.getAttribute('aria-pressed')==='true';
  eps.querySelectorAll('.play').forEach(x=>{x.setAttribute('aria-pressed','false');x.textContent='▶'});
  if(!on){b.setAttribute('aria-pressed','true');b.textContent='❚❚'}
});

// Dimas (simulação)
const FLOW={
 "Quero assinar":"Ótimo. Temos o digital mensal, o digital anual e o impresso com digital. O anual é o mais escolhido porque já libera o acervo e as edições especiais. Quer que eu envie o link de pagamento?",
 "Por onde começo?":"Depende do que mais lhe interessa. Para filosofia, comece pela edição sobre Sócrates e depois a dos estoicos. Para história do Brasil, Canudos e Império. Posso montar um roteiro de quatro leituras?",
 "O que é dialética?":"É um modo de pensar pelo confronto: uma ideia encontra sua contradição e desse choque sai uma compreensão nova. A edição sobre Heine mostra como isso saiu das salas de aula e chegou à política. Quer o trecho?",
 "Quero ser afiliado":"Perfeito. Preciso só do seu nome e da chave Pix. Em seguida envio seu link, seu cupom e o acesso ao painel de comissões."
};
const msgs=document.getElementById('msgs'),quick=document.getElementById('quick');
function say(t,me){const d=document.createElement('div');d.className='msg'+(me?' me':'');d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
say("Olá, eu sou o Dimas, da Destaque IN. Posso indicar uma leitura, tirar uma dúvida ou cuidar da sua assinatura. Como posso ajudar?");
const FALLBACK="Boa pergunta. Nesta demonstração eu respondo só às sugestões acima; no WhatsApp da revista eu consulto o acervo inteiro para responder.";
function reply(q){
  say(q,true);
  const t=document.createElement('div');t.className='msg typing';t.textContent='digitando…';msgs.appendChild(t);msgs.scrollTop=msgs.scrollHeight;
  setTimeout(()=>{t.remove();say(FLOW[q]||FALLBACK)},700);
}
Object.keys(FLOW).forEach(q=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.addEventListener('click',()=>reply(q));quick.appendChild(b)});
document.getElementById('compose').addEventListener('submit',e=>{
  e.preventDefault();
  const i=document.getElementById('compose-in'),v=i.value.trim();
  if(v){reply(v);i.value=''}
});

// Afiliados (simulador com valores de exemplo)
const PLAN=199, PCT=0.30;
const ind=document.getElementById('ind');
const brl=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
function calc(){
  const n=+ind.value;
  document.getElementById('ind-o').textContent=n;
  document.getElementById('com').textContent=brl(n*PLAN*PCT);
  document.getElementById('com-note').textContent=`Exemplo: ${Math.round(PCT*100)}% sobre o plano anual de ${brl(PLAN)}`;
  const cl=n*25;
  document.getElementById('p-cl').textContent=cl.toLocaleString('pt-BR');
  document.getElementById('p-as').textContent=n;
  document.getElementById('p-cv').textContent='4%';
}
ind.addEventListener('input',calc);calc();

// Menu no celular
const burger=document.getElementById('burger'),menu=document.getElementById('menu');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
menu.addEventListener('click',e=>{if(e.target.tagName==='A'){menu.classList.remove('open');burger.setAttribute('aria-expanded','false')}});

// Login (assinante / afiliado)
const dlg=document.getElementById('login');
const AREAS={
  assinante:["Área do assinante","Leia as edições, ouça os episódios e gerencie sua assinatura."],
  afiliado:["Painel do afiliado","Acompanhe cliques, assinaturas e comissões, e solicite o saque por Pix."]
};
function area(k){
  dlg.querySelectorAll('[role=tab]').forEach(t=>t.setAttribute('aria-selected',t.dataset.tab===k));
  document.getElementById('login-t').textContent=AREAS[k][0];
  document.getElementById('login-d').textContent=AREAS[k][1];
  document.getElementById('login-msg').textContent='';
}
document.querySelectorAll('[data-login]').forEach(b=>b.addEventListener('click',()=>{area(b.dataset.login);dlg.showModal()}));
dlg.querySelectorAll('[role=tab]').forEach(t=>t.addEventListener('click',()=>area(t.dataset.tab)));
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
document.getElementById('login-form').addEventListener('submit',e=>{
  e.preventDefault();
  document.getElementById('login-msg').textContent='Esta é a versão de apresentação: o acesso será ativado no site final.';
});

// Carta da redação
document.getElementById('news-form').addEventListener('submit',e=>{
  e.preventDefault();
  document.getElementById('news-msg').textContent='Versão de apresentação: nenhum e-mail foi cadastrado. No site final você receberá a confirmação.';
});
