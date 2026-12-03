// Topo, menu e rodapé iguais em todas as páginas (carregar depois do dados.js)
const D = RENOVECE;
const zap = (msg="Olá! Vim pelo site da Renovece.") => `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(msg)}`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const limpa = s => s.replace(/\[EDITAR\]\s*/g,'');

const ICO_ZAP = '<path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.4 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/>';

const MENU = `
  <a href="index.html#marcas-home">Produtos</a>
  <span class="sub"><a href="marcas.html">Nossas marcas ▾</a>
    <span class="drop"><a href="kerastase.html">Kérastase</a><a href="alfaparf.html">Alfaparf Milano</a><a href="truss.html">Truss</a></span></span>
  <a href="sobre.html">Sobre</a>
  <a href="#contato">Contato</a>`;

document.getElementById('topo-site').outerHTML = `
<div class="faixa">ATENDIMENTO PARA SALÕES E PROFISSIONAIS DA BELEZA · PEÇA PELO WHATSAPP</div>
<header>
  <div class="topo">
    <div class="esq">
      <button class="so-mobile" aria-label="Menu" onclick="gaveta.classList.add('on')"><svg class="ico" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
      <button aria-label="Buscar" onclick="busca.classList.toggle('on');busca.querySelector('input').focus()"><svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>
    </div>
    <a href="index.html"><img src="img/logo.png" alt="Renovece Distribuidora"></a>
    <div class="dir">
      <a href="#contato" aria-label="Minha conta"><svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/></svg></a>
      <a href="#" class="sacola zap" aria-label="Sacola"><svg class="ico" viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg><b>0</b></a>
    </div>
  </div>
  <div class="busca" id="busca"><input type="search" placeholder="O que você procura?" oninput="typeof filtrar==='function'&&filtrar(this.value)"></div>
  <nav class="menu">${MENU}</nav>
</header>
<div class="gaveta" id="gaveta" onclick="if(event.target===this||event.target.tagName==='A')this.classList.remove('on')"><div>${MENU}</div></div>`;

document.getElementById('rodape-site').outerHTML = `
<div class="confianca-rod"><div><b>Desde 2012</b>Mais de uma década de dedicação à beleza e ao cuidado capilar.</div><div><b>Qualidade profissional</b>Fórmulas desenvolvidas para entregar resultados reais.</div><div><b>Parceria e atendimento</b>Relacionamento próximo com profissionais e clientes em todo o país.</div></div>
<footer id="contato">
  <div class="whats-faixa">
    <a class="zap" href="#"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">${ICO_ZAP}</svg>Fale no WhatsApp</a>
    <p>Central de atendimento</p>
  </div>
  <div class="cols">
    <div>
      <img class="logo-b" src="img/logo.png" alt="Renovece">
      ${/\[EDITAR\]/.test(D.cidade+D.cnpj)?'':`<p style="margin-top:14px;color:#aaa;line-height:1.6">${esc(D.cidade)}<br>CNPJ ${esc(D.cnpj)}</p>`}
    </div>
    <div><h4>Institucional</h4><a href="sobre.html#historia">Nossa história</a><a href="sobre.html#missao">Missão, visão e valores</a><a href="sobre.html#socioambiental">Responsabilidade socioambiental</a><a href="sobre.html#politica">Política comercial</a><a href="marcas.html">Nossas marcas</a></div>
    <div><h4>Atendimento</h4><a href="#" class="zap">WhatsApp</a><a href="mailto:${esc(D.email)}">${esc(D.email)}</a><a href="sobre.html#para-voce">Profissional de beleza</a><a href="sobre.html#para-voce">Uso em casa</a><a href="sobre.html#onde">Onde estamos</a></div>
    <div><h4>Siga a Renovece</h4>
      <div class="redes" ${/instagram\.com\/?$/.test(D.instagram)?'style="display:none"':''}><a href="${esc(D.instagram)}" target="_blank" rel="noopener" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#fff"/></svg></a></div>
    </div>
  </div>
  <div class="copy"><b>RENOVECE</b><br>Direitos autorais © Renovece Cosméticos ${new Date().getFullYear()} · renovecedistribuidora.com.br</div>
</footer>
<a class="flutua zap" href="#" aria-label="WhatsApp"><svg width="30" height="30" viewBox="0 0 24 24" fill="#fff">${ICO_ZAP}</svg></a>`;

function ligarZap(){ document.querySelectorAll('a.zap').forEach(a=>{a.href=zap();a.target='_blank';a.rel='noopener'}); }
ligarZap();
