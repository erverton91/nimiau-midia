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

 /* ---- quantidade / remover no resumo ---- */
 var norm=function(t){return (t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[×x]\s*\d+\s*$/,'').replace(/[^a-z0-9]/g,'')};
 var cartMap=null,busy=false;
 function loadCart(){return fetch('/',{credentials:'include'}).then(function(r){return r.text()}).then(function(h){var d=new DOMParser().parseFromString(h,'text/html');cartMap=[].slice.call(d.querySelectorAll('#modal-cart .js-cart-item')).map(function(i){var n=i.querySelector('[data-component="name.short-name"]')||i.querySelector('.cart-item-name')||i;var q=i.querySelector('.js-cart-quantity-input');return {id:i.getAttribute('data-item-id'),name:norm(n.textContent),q:q?parseInt(q.value,10)||1:1}})})}
 function setQty(id,q){if(busy)return;busy=true;document.documentElement.classList.add('nm-upd');var b=new URLSearchParams();b.append('quantity['+id+']',String(q));fetch('/cart/update/',{method:'POST',credentials:'include',headers:{'X-Requested-With':'XMLHttpRequest','Content-Type':'application/x-www-form-urlencoded'},body:b.toString()}).then(function(r){return r.json()}).then(function(j){if(j&&j.success===false&&j.error_code){alertBox(j.error_code==='out_of_stock'?'Não temos mais unidades desse item.':'Não deu para atualizar agora. Tente de novo.');busy=false;document.documentElement.classList.remove('nm-upd');return}location.reload()}).catch(function(){busy=false;document.documentElement.classList.remove('nm-upd')})}
 function alertBox(t){var x=document.getElementById('nm-msg');if(!x){x=document.createElement('div');x.id='nm-msg';document.body.appendChild(x)}x.textContent=t;x.className='on';setTimeout(function(){x.className=''},3000)}
 function qtyUI(){
  if(!cartMap)return;
  [].slice.call(document.querySelectorAll('.summary .table-product-name')).forEach(function(td){
   var tr=td.closest('tr');if(!tr||(tr.nextElementSibling&&tr.nextElementSibling.className==='nm-qrow'))return;
   var raw=td.textContent;var m=raw.match(/[×x]\s*(\d+)\s*$/);var n=norm(raw);
   var it=null;cartMap.forEach(function(c){if(!it&&c.name&&(n.indexOf(c.name)===0||c.name.indexOf(n)===0))it=c});
   if(!it)return;var q=m?parseInt(m[1],10):it.q;
   var w=document.createElement('div');w.className='nm-q';
   w.innerHTML='<div class="nm-step"><button type="button" class="nm-m" aria-label="Diminuir">−</button><span>'+q+'</span><button type="button" class="nm-p" aria-label="Aumentar">+</button></div><button type="button" class="nm-rm">Remover</button>';
   w.querySelector('.nm-m').onclick=function(e){e.preventDefault();setQty(it.id,Math.max(0,q-1))};
   w.querySelector('.nm-p').onclick=function(e){e.preventDefault();setQty(it.id,q+1)};
   w.querySelector('.nm-rm').onclick=function(e){e.preventDefault();setQty(it.id,0)};
   var row=document.createElement('tr');row.className='nm-qrow';var cell=document.createElement('td');cell.colSpan=tr.children.length||3;cell.appendChild(w);row.appendChild(cell);tr.parentNode.insertBefore(row,tr.nextSibling);
  });
 }
 loadCart().then(qtyUI);new MutationObserver(function(){qtyUI()}).observe(document.body,{childList:true,subtree:true});

 add();new MutationObserver(add).observe(document.body,{childList:true,subtree:true});
})();
