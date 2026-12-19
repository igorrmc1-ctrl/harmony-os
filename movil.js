/* Harmony OS · Celular: letra legible, botones cómodos, panel corto y búsqueda desde cualquier pantalla. Se carga después de base.js. */
(()=>{const s=document.createElement('style');s.textContent=`@media(max-width:820px){
.topbar{padding-top:calc(12px + env(safe-area-inset-top))}#loadBar.show{padding-top:calc(11px + env(safe-area-inset-top))}.wz-head{padding-top:calc(14px + env(safe-area-inset-top))}
input:not([type=checkbox]):not([type=radio]),select,textarea{font-size:16px!important}
.btn,.wa,.fopt,.bab,.fieldset select,.fieldset input{min-height:44px}.btn.sm{min-height:40px;font-size:13.5px}.quote-row .btn.sm{padding:8px 12px!important}.disc-quick button{min-height:40px;font-size:14px}.ptabs button,.agmode button{min-height:40px;font-size:14px}.wknav button,.addbtn,.navarr button{width:42px;height:42px}.lang button{min-height:38px;min-width:38px}.topbar .passkey{min-height:40px;padding:8px 10px}
[style*="font-size:9"],[style*="font-size:10"],[style*="font-size:11"],[style*="font-size: 11"]{font-size:12px!important}
small,.tt,.cd,.cs,.em,.ed,.qd,.stag,.st.stag,.stbadge,.tag2,.achip,.vip,.wkcount,.slabel,.slot,.fact small,.chip small,.cp small,.day small,.at small,.ib small,.cat-head small,.fstep small,.fieldset label,.fi small,.aline div{font-size:12.5px}.vip,.stag,.stbadge,.slabel,.day small,.ib small,.fstep small{font-size:12px}.aline div,.fi div{font-size:13.5px}.aline b,.fi b{font-size:15px}
.today-row .tt,.today-row .tt span,.clock .cs,.clock .tag2,.cd,.ev .ed,.ev-r .ed,.cp small,.at small,.appt2 .at small,.slot .slabel,.slot,.card small{font-size:12px!important}.mobilenav a{font-size:12px}.mobilenav a .ic{font-size:21px}.ib b{font-size:12.5px}
#dashBody .today-row:nth-of-type(n+5){display:none}#dash .card.kpi{padding:13px 14px}#dash .k-val{font-size:21px}#dash .k-top{margin-bottom:4px}#dash .itr{height:58px}
.achip{display:inline-block;margin:2px 0}.more{width:100%;margin-top:10px}}`;document.head.appendChild(s);})();
const small=()=>innerWidth<=820;
/* panel corto: primero lo más urgente, el resto a un toque */
let insAll=false;
const ri6=renderInsights;renderInsights=function(){ri6();if(!small())return;const c=[...document.querySelectorAll('#insBody .acard')].find(x=>/Insights/.test(x.querySelector('.section-t').textContent));if(!c)return;const l=[...c.querySelectorAll('.aline')];if(l.length<=3)return;if(!insAll)l.slice(3).forEach(x=>x.style.display='none');
  c.insertAdjacentHTML('beforeend',`<button class="btn ghost sm more" onclick="insAll=!insAll;renderInsights()">${insAll?L('Ver menos','Ver menos'):L('Ver '+(l.length-3)+' más','Ver mais '+(l.length-3))}</button>`);};
document.addEventListener('DOMContentLoaded',()=>{const q=document.getElementById('q'),ph=()=>{q.setAttribute('aria-label',L('Buscar paciente','Buscar paciente'));if(small())q.placeholder='Buscar';};
  const sl=setLang;setLang=function(...a){const r=sl(...a);ph();return r;};ph();
  q.addEventListener('input',()=>{if(q.value.trim()&&!document.getElementById('pac').classList.contains('show'))show('pac');});});
