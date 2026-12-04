// Página de marca (Alfaparf, Truss...). Precisa de dados.js, comum.js e o arquivo de dados da marca (const MARCA = {...}).
// Produto: [grupo, nome, tamanhos, foto (opcional), tons (opcional: lista de tonalidades)]
(function(){
const K = MARCA;
const TIPOS = ["Shampoo","Condicionador","Máscara","Sérum","Óleo","Leave-in","Protetor térmico","Finalizador","Tratamento","Coloração","Oxidante","Descolorante","Kit"];
function tipoDe(n){ const s=n.toLowerCase();
  if(/^(kit|dupla|ritual|duo|combo)|collection/.test(s)) return "Kit";
  if(/coloração|corretor|color cream|gloss toner|pigment|harmonizer|tonalizante/.test(s)) return "Coloração";
  if(/oxid|água oxigenada|emulsão|emulsion|peroxide/.test(s)) return "Oxidante";
  if(/lift|descolorante|blondera/.test(s)) return "Descolorante";
  if(/shampoo|co-wash|shower/.test(s)) return "Shampoo";
  if(/condicionador|conditioner|condmask/.test(s)) return "Condicionador";
  if(/máscara|mask|mud|balm(?!.*beard)/.test(s)) return "Máscara";
  if(/protetor|heat guard|thermal|protector/.test(s)) return "Protetor térmico";
  if(/sérum|serum|cristalli|booster|multiplier|shot|tonic|lotion|loção/.test(s)) return "Sérum";
  if(/óleo|oil|elixir/.test(s)) return "Óleo";
  if(/leave-in|leave in|fluid|cream|creme|primer/.test(s)) return "Leave-in";
  if(/spray|mousse|gel|fix|wax|pomade|clay|paste|powder|hairspray|brilho|shine|bruma|mist|water|seco/.test(s)) return "Finalizador";
  return "Tratamento"; }
const lista = K.produtos.map(([g,n,t,img,tons])=>({g,n,t:t||'',img,tons,tipo:tipoDe(n)}));

document.title = K.nome + ' - Renovece Distribuidora';
document.getElementById('k-hero').innerHTML = `
  <span class="k-selo">DISTRIBUIDOR CREDENCIADO</span>
  <h1 style="font-family:${K.fonte||'inherit'}">${esc(K.titulo||K.nome.toUpperCase())}</h1>
  <p>${esc(K.intro)}</p>
  <a class="btn" href="cadastro.html">Cadastre seu salão</a>`;
document.getElementById('migalha-nome').textContent = K.nome;
document.getElementById('aviso').textContent = K.aviso;

let fCol="", fTipo="", fBusca="";
chipsCol.innerHTML = `<button class="on" data-c="">Todas as linhas</button>` +
  Object.entries(K.grupos).map(([id,c])=>`<button data-c="${id}">${esc(c.nome)}</button>`).join('');
chipsTipo.innerHTML = `<button class="on" data-t="">Todos os tipos</button>` +
  TIPOS.filter(t=>lista.some(p=>p.tipo===t)).map(t=>`<button data-t="${t}">${t}</button>`).join('');
chipsCol.onclick = e => { const b=e.target.closest('button'); if(!b) return; fCol=b.dataset.c;
  chipsCol.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); desenhar(); };
chipsTipo.onclick = e => { const b=e.target.closest('button'); if(!b) return; fTipo=b.dataset.t;
  chipsTipo.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); desenhar(); };
window.filtrar = q => { fBusca=q.toLowerCase().trim(); desenhar(); };

function card(p, i){ const col=K.grupos[p.g];
  const foto = p.img ? `<img src="${esc(p.img)}" alt="${esc(p.n)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`
    : `<div class="frasco ${p.tipo==='Kit'?'kit':''}" style="background:${col.cor}"><span>${esc((col.curto||col.nome).toUpperCase())}</span></div>`;
  const tons = p.tons ? `<select class="tom" data-i="${i}"><option value="">${p.tons.length} tons — escolha</option>${p.tons.map(t=>`<option>${esc(t)}</option>`).join('')}</select>` : '';
  return `<article class="card">
    <div class="k-foto">${foto}<span class="etq">${p.tipo}</span></div>
    <div class="info">
      <h3>${esc(p.n)}</h3>
      <div class="tam">${esc(p.t)}</div>${tons}
      <div class="preco">Consulte</div>
      <a class="btn roxo pedir" data-i="${i}" href="#">Solicitar</a>
    </div></article>`; }
function msg(p, tom){ return pedido(`${K.nome}: ${p.n}${p.t?' ('+p.t+')':''}${tom?' — tom '+tom:''}`); }

function desenhar(){
  const vis = lista.map((p,i)=>({...p,i})).filter(p=>(!fCol||p.g===fCol)&&(!fTipo||p.tipo===fTipo)&&(!fBusca||(p.n+' '+K.grupos[p.g].nome+' '+(p.tons||[]).join(' ')).toLowerCase().includes(fBusca)));
  contagem.textContent = `${vis.length} produto${vis.length===1?'':'s'}`;
  colecoes.innerHTML = Object.entries(K.grupos).map(([id,c])=>{
    const ps = vis.filter(p=>p.g===id); if(!ps.length) return '';
    return `<section class="linha" id="${id}">
      <div class="col-topo"><span class="bola" style="background:${c.cor}">${esc(c.nome[0])}</span>
        <div><h2>${esc(c.nome)}<small>${esc(c.para)}</small></h2><p>${esc(c.texto)}</p></div></div>
      <div class="grade">${ps.map(p=>card(p,p.i)).join('')}</div></section>`; }).join('') ||
    '<p class="contagem">Nenhum produto encontrado. <a href="cadastro.html" style="color:var(--roxo);font-weight:700">Fale com a nossa equipe</a>.</p>';
  colecoes.querySelectorAll('a.pedir').forEach(a=>{ const p=lista[a.dataset.i]; a.href=msg(p,''); });
  colecoes.querySelectorAll('select.tom').forEach(s=>s.onchange=()=>{ const p=lista[s.dataset.i];
    s.closest('.info').querySelector('a.pedir').href=msg(p,s.value); });
}
const h = location.hash.slice(1); if(K.grupos[h]){ fCol=h; chipsCol.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.c===h)); }
desenhar();
})();
