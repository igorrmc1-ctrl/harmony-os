/* Harmony OS · Cotizador: combos automáticos, paquetes arriba y cita directo a cotizar (sin pantalla de atención). Se carga después de citas.js. */
const CB={sculptra:'c1',radiesse:'c2',pdrn:'c3',relleno:'c4'},CORD=['Tratamientos combinados','Protocolos Harmony','Toxina Botulínica','Rellenos faciales','Skinbooster PDRN','Bioestimuladores de colágeno','Rejuran','Armonización facial'];
/* Full Face + otro tratamiento = precio del combo; con el combo de relleno, cada jeringa de más va a precio de jeringa extra. Solo si nadie cambió el precio a mano. */
function comboFix(){let saved=0;const ln=id=>cart.find(x=>x.id===id),std=l=>l&&l.qty>0&&l.price===ALL_ITEMS[l.id].price,take=l=>{l.qty--;if(l.qty<=0)cart=cart.filter(x=>x!==l);},put=(id,n)=>{const l=ln(id);if(l)l.qty+=n;else{const it=ALL_ITEMS[id];cart.push({id,name:it.name,price:it.price,qty:n});}};
  for(let g=0;g<20;g++){const t=ln('tox-full');if(!std(t))break;const best=Object.keys(CB).filter(k=>std(ln(k))).map(k=>({k,s:t.price+ln(k).price-ALL_ITEMS[CB[k]].price})).filter(o=>o.s>0).sort((a,b)=>b.s-a.s)[0];if(!best)break;take(t);take(ln(best.k));put(CB[best.k],1);saved+=best.s;}
  const r=ln('relleno'),e=ALL_ITEMS['relleno-extra'];if(ln('c4')&&std(r)&&e&&e.price<r.price){saved+=(r.price-e.price)*r.qty;put('relleno-extra',r.qty);cart=cart.filter(x=>x!==r);}
  return saved;}
document.addEventListener('DOMContentLoaded',()=>{
  const fix=()=>{const s=comboFix();if(s>0){renderCart();renderCatalog();toast(L('Combo aplicado: ahorra ','Combo aplicado: economiza ')+money(s));}};
  const a0=addToCart,q0=chQty;addToCart=function(id){a0(id);fix();};chQty=function(id,d){q0(id,d);fix();};
  CATALOG.sort((a,b)=>(CORD.indexOf(a.cat)+1||99)-(CORD.indexOf(b.cat)+1||99));renderCatalog();
  /* la cita lleva directo a cotizar */
  startAtt=function(id){const a=appts.find(x=>x.id===id);if(!a||!pById(a.patient_id)){toast(L('Esta cita no tiene paciente. Edítala primero.','Esta consulta não tem paciente. Edite primeiro.'));return;}closeModal('ovApptAct');startQuoteFor(a.patient_id);window.scrollTo(0,0);};
  walkIn=function(pid){startQuoteFor(pid);window.scrollTo(0,0);};
  apptFlowBtn=function(a,inRow){return ['cancelada','no_show','completada'].includes(a.status)||!pById(a.patient_id)?'':`<button class="btn full" style="${inRow?'flex:1 0 100%;min-height:44px':'margin-bottom:8px'}" onclick="event.stopPropagation();startAtt('${a.id}')">${L('Cotizar','Cotizar')}</button>`;};
  const s0=setFlow;setFlow=function(t){s0(t==='att'?'cot':t);};
  const r0=renderFlow;renderFlow=function(){if(flowTab==='att')flowTab='cot';r0();const st=document.getElementById('flowSteps');if(!st)return;[...st.querySelectorAll('.fstep')].forEach(b=>{if((b.getAttribute('onclick')||'').includes("'att'"))b.remove();});st.querySelectorAll('.fstep i').forEach((i,n)=>i.textContent=n+1);};
});
