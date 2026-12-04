// Topo, menu e rodapé iguais em todas as páginas (carregar depois do dados.js)
const D = RENOVECE;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const limpa = s => s.replace(/\[EDITAR\]\s*/g,'');
// Link do botão "Solicitar" de um produto: abre o cadastro já com o produto preenchido
const pedido = prod => 'cadastro.html' + (prod ? '?produto=' + encodeURIComponent(prod) : '') + '#form';
const SETA = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const MENU = `
  <a href="index.html">Quem Somos</a>
  <span class="sub"><a href="marcas.html">Nossas marcas ▾</a>
    <span class="drop"><a href="kerastase.html">Kérastase</a><a href="alfaparf.html">Alfaparf Milano</a><a href="truss.html">Truss</a></span></span>

  <a href="cadastro.html">Contato</a>`;

document.getElementById('topo-site').outerHTML = `
<div class="faixa">Atendimento exclusivo para salões e profissionais da beleza<a href="cadastro.html">Cadastre seu salão</a></div>
<header>
  <div class="topo">
    <button class="so-mobile ico-btn" aria-label="Menu" onclick="gaveta.classList.add('on')"><svg class="ico" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
    <a class="logo" href="index.html"><img src="img/logo.png" alt="Renovece Distribuidora"></a>
    <nav class="menu">${MENU}</nav>
    <div class="acoes">
      <button class="ico-btn" aria-label="Buscar" onclick="busca.classList.toggle('on');busca.querySelector('input').focus()"><svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>
      <a class="btn roxo peq" href="cadastro.html">Seja cliente ${SETA}</a>
    </div>
  </div>
  <div class="busca" id="busca"><input type="search" placeholder="Busque por produto, linha ou marca" oninput="typeof filtrar==='function'&&filtrar(this.value)"></div>
</header>
<div class="gaveta" id="gaveta" onclick="if(event.target===this||event.target.tagName==='A')this.classList.remove('on')"><div>${MENU}<a class="btn roxo" href="cadastro.html">Cadastre seu salão</a></div></div>`;

const ICO = {
  ano:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/></svg>',
  qual:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  parc:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.8c2 .7 3.2 2.5 3.5 5.2"/></svg>'
};

document.getElementById('rodape-site').outerHTML = `
<div class="confianca-rod"><div>
  <div class="it"><span class="num">${ICO.ano}</span><span><b>Desde 2012</b>Mais de uma década de dedicação à beleza e ao cuidado capilar.</span></div>
  <div class="it"><span class="num">${ICO.qual}</span><span><b>Qualidade profissional</b>Fórmulas desenvolvidas para entregar resultados reais.</span></div>
  <div class="it"><span class="num">${ICO.parc}</span><span><b>Parceria e atendimento</b>Relacionamento próximo com profissionais e clientes em todo o país.</span></div>
</div></div>
<section class="cta-rod" id="contato"><div>
  <div><h3>Quer ser cliente Renovece?</h3><p>Cadastre seu salão e nossa equipe comercial entra em contato com você.</p></div>
  <a class="btn roxo" href="cadastro.html">Cadastrar meu salão ${SETA}</a>
</div></section>
<footer>
  <div class="cols">
    <div>
      <img class="logo-b" src="img/logo.png" alt="Renovece">
      <p class="desc">Distribuidora de cosméticos profissionais para salões e profissionais da beleza.</p>
      ${/\[EDITAR\]/.test(D.cidade+D.cnpj)?'':`<p class="desc">${esc(D.cidade)}<br>CNPJ ${esc(D.cnpj)}</p>`}
    </div>
    <div><h4>Institucional</h4><a href="index.html#historia">Nossa história</a><a href="index.html#missao">Missão, visão e valores</a><a href="index.html#socioambiental">Responsabilidade socioambiental</a><a href="index.html#politica">Política comercial</a></div>
    <div><h4>Marcas</h4><a href="kerastase.html">Kérastase</a><a href="alfaparf.html">Alfaparf Milano</a><a href="truss.html">Truss</a><a href="marcas.html">Todas as marcas</a></div>
    <div><h4>Atendimento</h4><a href="cadastro.html">Cadastre seu salão</a><a href="mailto:${esc(D.email)}">${esc(D.email)}</a><a href="index.html#onde">Onde estamos</a>
      <div class="redes" ${/instagram\.com\/?$/.test(D.instagram)?'style="display:none"':''}><a href="${esc(D.instagram)}" target="_blank" rel="noopener" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#fff"/></svg></a></div>
    </div>
  </div>
  <div class="copy">© ${new Date().getFullYear()} Renovece Cosméticos · renovecedistribuidora.com.br</div>
</footer>`;

// Entrada suave dos blocos marcados com class="surge"
function animar(){
  const els = document.querySelectorAll('.surge:not(.vis)');
  if(!('IntersectionObserver' in window)) return els.forEach(e=>e.classList.add('vis'));
  const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('vis'); io.unobserve(e.target); } }),{rootMargin:'0px 0px -40px 0px'});
  els.forEach(e=>io.observe(e));
}
document.addEventListener('DOMContentLoaded', animar); setTimeout(animar, 50);
