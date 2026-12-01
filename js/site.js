// Brilho do vidro acompanha o ponteiro
document.addEventListener('pointermove',e=>{
  const g=e.target.closest&&e.target.closest('.glass');
  if(!g) return;
  const r=g.getBoundingClientRect();
  g.style.setProperty('--mx',(e.clientX-r.left)+'px');
  g.style.setProperty('--my',(e.clientY-r.top)+'px');
},{passive:true});

// Podcast (exemplos)
const EPS=[["Heine e o fim da era romântica","Ep. 12 · com a edição de maio","41:20"],["Sócrates precisava morrer?","Ep. 11","38:05"],["Canudos pelas cartas dos soldados","Ep. 10","46:12"],["Spinoza em 40 minutos","Ep. 9","40:33"]];
const eps=document.getElementById('eps');
eps.innerHTML=EPS.map(e=>`<li><button class="play" aria-pressed="false" aria-label="Tocar ${e[0]}">▶</button><div class="info"><b>${e[0]}</b><span>${e[1]}</span></div><span class="dur">${e[2]}</span></li>`).join('');
eps.addEventListener('click',ev=>{
  const b=ev.target.closest('.play'); if(!b) return;
  const on=b.getAttribute('aria-pressed')==='true';
  eps.querySelectorAll('.play').forEach(x=>{x.setAttribute('aria-pressed','false');x.textContent='▶'});
  if(!on){b.setAttribute('aria-pressed','true');b.textContent='❚❚'}
});

// Dimas (demonstração)
const FLOW={
 "Quero me afiliar":"Ótimo. A afiliação anual libera a revista, o acervo, o podcast, as aulas e o seu link de indicação. Quer que eu envie o link de pagamento?",
 "Como ganho indicando?":"Depois de se afiliar você recebe um link e um cupom. Cada pessoa que entra por eles gera comissão, que aparece no seu painel e é paga por Pix todo mês.",
 "Por onde começo a ler?":"Para filosofia, comece pela edição sobre Sócrates e depois a dos estoicos. Para história do Brasil, Canudos e Império. Posso montar um roteiro de quatro leituras?",
 "O que é dialética?":"É um modo de pensar pelo confronto: uma ideia encontra sua contradição e desse choque sai uma compreensão nova. O encarte de maio mostra como isso chegou à política. Quer o trecho?"
};
const FALLBACK="Boa pergunta. Nesta demonstração eu respondo só às sugestões; no WhatsApp da revista eu consulto o acervo inteiro para responder.";
const msgs=document.getElementById('msgs'),quick=document.getElementById('quick');
function say(t,me){const d=document.createElement('div');d.className='msg'+(me?' me':'');d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
function reply(q){
  say(q,true);
  const t=document.createElement('div');t.className='msg typing';t.textContent='digitando…';msgs.appendChild(t);msgs.scrollTop=msgs.scrollHeight;
  setTimeout(()=>{t.remove();say(FLOW[q]||FALLBACK)},700);
}
say("Olá, eu sou o Dimas, da Destaque IN. Posso cuidar da sua afiliação, explicar o programa de indicação ou sugerir uma leitura. Como posso ajudar?");
Object.keys(FLOW).forEach(q=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.addEventListener('click',()=>reply(q));quick.appendChild(b)});
document.getElementById('compose').addEventListener('submit',e=>{
  e.preventDefault();
  const i=document.getElementById('compose-in'),v=i.value.trim();
  if(v){reply(v);i.value=''}
});

// Simulador de comissão (valores de exemplo)
const PLAN=197, PCT=0.30;
const ind=document.getElementById('ind');
const brl=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
function calc(){
  const n=+ind.value;
  document.getElementById('ind-o').textContent=n;
  document.getElementById('com').textContent=brl(n*PLAN*PCT);
  document.getElementById('com-note').textContent=`Exemplo: ${Math.round(PCT*100)}% sobre a afiliação anual de ${brl(PLAN)}`;
  document.getElementById('p-cl').textContent=(n*25).toLocaleString('pt-BR');
  document.getElementById('p-as').textContent=n;
  document.getElementById('p-cv').textContent='4%';
}
ind.addEventListener('input',calc);calc();

// Menu no celular
const burger=document.getElementById('burger'),menu=document.getElementById('menu');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
menu.addEventListener('click',e=>{if(e.target.tagName==='A'){menu.classList.remove('open');burger.setAttribute('aria-expanded','false')}});

// Login
const dlg=document.getElementById('login');
const AREAS={
  assinante:["Área do afiliado","Leia as edições, ouça os episódios e gerencie sua afiliação."],
  afiliado:["Painel de indicação","Acompanhe cliques, afiliações e comissões, e solicite o saque por Pix."]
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
