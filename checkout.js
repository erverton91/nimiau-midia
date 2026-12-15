(function(){
 if(!/\/checkout\//.test(location.pathname)||window.__nmco)return;window.__nmco=1;
 var me=document.currentScript&&document.currentScript.src||'';var CSS_URL=me?me.replace(/checkout\.js.*$/,'checkout.css'):'https://cdn.jsdelivr.net/gh/erverton91/nimiau-midia@main/checkout.css';
 var l=document.createElement('link');l.rel='stylesheet';l.href=CSS_URL;document.head.appendChild(l);
 var wa='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>';
 var chat='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><circle cx="8.5" cy="12" r=".6" fill="currentColor"/><circle cx="12" cy="12" r=".6" fill="currentColor"/><circle cx="15.5" cy="12" r=".6" fill="currentColor"/></svg>';
 function add(){
  if(document.getElementById('nm-side'))return;
  var mob=window.matchMedia('(max-width:767px)').matches;
  var anchor=mob?document.querySelector('#main-column'):document.querySelector('#secondary-column .summary.d-md-block, #secondary-column .summary.d-none');
  if(!anchor)return;
  var wrap=document.createElement('div');wrap.id='nm-side';
  wrap.innerHTML='<div id="nm-cupom">Use o cupom <b>NATAL10</b> em "Adicionar cupom de desconto" e ganhe +10%.</div>'
   +'<div id="nm-help"><i>'+chat+'</i><b>Ficou alguma dúvida?</b><p>Nosso time responde rapidinho.</p><a href="https://wa.me/5531998004289" target="_blank" rel="noopener">'+wa+'Chamar no WhatsApp</a></div>'
   +'<div id="nm-trust"><div><b>Frete grátis</b>para todo o Brasil</div><div><b>Troca em 7 dias</b>sem burocracia</div><div><b>Pagamento seguro</b>Pix, cartão ou boleto</div><div><b>Rastreio</b>em todos os pedidos</div></div>';
  if(mob)anchor.appendChild(wrap);else anchor.parentNode.insertBefore(wrap,anchor.nextSibling);
 }
 add();new MutationObserver(add).observe(document.body,{childList:true,subtree:true});
})();
