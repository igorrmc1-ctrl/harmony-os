/* Flechas atrás / adelante: recorren las pantallas ya visitadas (no tocan los datos) */
(()=>{
  const st=document.createElement('style');
  st.textContent='.navarr{display:flex;gap:6px;flex:none;} .navarr button{width:40px;height:40px;border-radius:12px;border:1px solid var(--border);background:var(--surface);color:var(--text);display:grid;place-items:center;cursor:pointer;padding:0;} .navarr button:disabled{opacity:.32;cursor:default;} .navarr button:not(:disabled):hover{border-color:var(--rose);} .navarr svg{width:20px;height:20px;} .search input{min-width:0;} @media(max-width:820px){.topbar{gap:8px;} .search{min-width:0;padding:9px 10px;gap:7px;}}';
  document.head.appendChild(st);
  const box=document.createElement('div');box.className='navarr';
  const ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  box.innerHTML=`<button type="button" id="navBack">${ic('M15 5l-7 7 7 7')}</button><button type="button" id="navFwd">${ic('M9 5l7 7-7 7')}</button>`;
  document.querySelector('.topbar').prepend(box);
  const B=document.getElementById('navBack'),F=document.getElementById('navFwd'),C=document.querySelector('.content');
  let S=[],i=-1,moving=false,last=null;const ended=new Set();
  const watch=()=>{if(last&&!att)ended.add(last);last=att;};
  const snap=()=>{const v=document.querySelector('.view.show').id;return{v,pid:v==='detail'&&currentPatient?currentPatient.id:null,ft:v==='cot'?flowTab:null,at:v==='att'?att:null,y:0,c:0};};
  const same=(a,b)=>a.v===b.v&&a.pid===b.pid&&a.ft===b.ft&&a.at===b.at;
  const ok=e=>{if(e.v==='detail')return patients.some(p=>p.id===e.pid);
    if(e.v==='att'){if(!e.at||ended.has(e.at)||!patients.some(p=>p.id===e.at.pid))return false;const a=appts.find(x=>x.id===e.at.appt);return !a||a.status!=='completada';}return true;};
  const find=d=>{for(let k=i+d;k>=0&&k<S.length;k+=d)if(ok(S[k])&&!same(S[k],S[i]))return k;return -1;};
  const draw=()=>{B.disabled=find(-1)<0;F.disabled=find(1)<0;
    [[B,L('Pantalla anterior','Tela anterior')],[F,L('Pantalla siguiente','Próxima tela')]].forEach(([b,t])=>{b.title=t;b.setAttribute('aria-label',t);});};
  const leave=()=>{watch();if(i<0){S=[snap()];i=0;}S[i].y=window.scrollY;S[i].c=C.scrollTop;};
  const record=()=>{watch();const e=snap();if(!same(e,S[i])){S=S.slice(0,i+1);S.push(e);if(S.length>60)S.shift();i=S.length-1;}draw();};
  const wrap=f=>function(...a){if(moving)return f(...a);leave();const r=f(...a);record();return r;};
  const go=d=>{leave();const k=find(d);if(k<0){draw();return;}const e=S[k];i=k;moving=true;
    try{if(e.v==='detail'){currentPatient=patients.find(p=>p.id===e.pid);renderDetail();}
      if(e.v==='att'){att=last=e.at;currentPatient=patients.find(p=>p.id===att.pid);renderAtt();}
      if(e.v==='cot')flowTab=e.ft;
      show(e.v);}finally{moving=false;}
    window.scrollTo(0,e.y);C.scrollTop=e.c;draw();};
  show=wrap(show);setFlow=wrap(setFlow);
  const rf=renderFlow;renderFlow=function(...a){watch();const r=rf(...a);if(i>=0)draw();return r;};
  const sl=setLang;setLang=function(...a){const r=sl(...a);draw();return r;};
  B.onclick=()=>go(-1);F.onclick=()=>go(1);
  i=0;S=[snap()];draw();
})();
