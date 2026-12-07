// Atelier Électromagnétisme, intégré au site (généré par tools/atelier.py depuis la page d'origine).
window.__atelierEM=function(ROOT,HOST,OPTS){
let CUR=null;
(function(){
"use strict";
/* ================= Atelier v2 : utilitaires communs ================= */
const q=(s,r=ROOT)=>r.querySelector(s);
const qa=(s,r=ROOT)=>[...r.querySelectorAll(s)];
const PI=Math.PI, MU0=4e-7*PI, EP0=8.8541878128e-12, KE=1/(4*PI*EP0), QE=1.602176634e-19;
const clampN=(v,a,b)=>Math.min(b,Math.max(a,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* --- formules : KaTeX en MathML (aucune feuille de style requise) --- */
function T(s,disp){
  if(typeof katex!=='undefined'){
    try{return katex.renderToString(s,{output:'mathml',displayMode:!!disp,throwOnError:false,strict:'ignore'});}catch(e){}
  }
  return `<code class="texfb">${esc(s)}</code>`;
}
const TD=s=>`<div class="mdisp">${T(s,true)}</div>`;

/* --- nombres à la française --- */
const SUPN={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
function nfr(v,d=3){
  if(!isFinite(v))return '—';
  if(v===0)return '0';
  const a=Math.abs(v);let t=String(+v.toPrecision(d));
  if(a>=1e4||a<1e-3||t.includes('e')){
    let [m,e]=v.toExponential(d-1).split('e');m=String(+m);
    const sup=String(+e).split('').map(c=>SUPN[c]).join('');
    return (m==='1'?'':m==='-1'?'−':m.replace('.',',').replace('-','−')+'·')+'10'+sup;
  }
  return t.replace('.',',').replace('-','−');
}
const PREF=[[1e-15,'f'],[1e-12,'p'],[1e-9,'n'],[1e-6,'µ'],[1e-3,'m'],[1,''],[1e3,'k'],[1e6,'M'],[1e9,'G']];
function si(v,unit,d=3){
  if(!isFinite(v))return '—';
  if(v===0)return '0 '+unit;
  const a=Math.abs(v);let p=PREF[0];
  for(const x of PREF){if(a>=x[0]*0.9995)p=x;}
  if(a>=1e12||a<1e-15)return nfr(v,d)+' '+unit;
  return nfr(v/p[0],d)+' '+p[1]+unit;
}

/* --- couleurs lues dans les variables CSS (thème clair/sombre) --- */
let PAL={};
function readPal(){
  const cs=getComputedStyle(HOST),g=n=>cs.getPropertyValue(n).trim()||'#888';
  PAL={fg:g('--fg'),muted:g('--muted'),line:g('--line'),scene:g('--scene'),surface:g('--surface'),sunk:g('--sunk'),bg:g('--bg'),
    pos:g('--pos'),neg:g('--neg'),ps:g('--ps'),pas:g('--pas'),gauss:g('--gauss'),e:g('--efield'),b:g('--bfield'),metal:g('--metal'),c1:g('--c1'),c2:g('--c2'),c3:g('--c3')};
}
function alpha(col,a){
  if(col.startsWith('#')){
    let h=col.slice(1);if(h.length===3)h=h.split('').map(c=>c+c).join('');
    const n=parseInt(h,16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`;
  }
  return col;
}

/* --- canvas haute densité --- */
function fit(cv){
  const r=cv.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
  const W=Math.max(1,Math.round(r.width)),H=Math.max(1,Math.round(r.height));
  if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
  const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
  c.lineCap='round';c.lineJoin='round';
  return {c,W,H};
}
function arrow(c,x1,y1,x2,y2,col,w=2,hd=9,dash){
  const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);if(L<0.5)return;
  const ux=dx/L,uy=dy/L,h=Math.min(hd,L*0.6);
  c.save();c.strokeStyle=col;c.fillStyle=col;c.lineWidth=w;
  if(dash)c.setLineDash(dash);
  c.beginPath();c.moveTo(x1,y1);c.lineTo(x2-ux*h*0.7,y2-uy*h*0.7);c.stroke();c.setLineDash([]);
  c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-ux*h-uy*h*0.45,y2-uy*h+ux*h*0.45);c.lineTo(x2-ux*h+uy*h*0.45,y2-uy*h-ux*h*0.45);c.closePath();c.fill();
  c.restore();
}
/* ⊙ (vers le lecteur) ou ⊗ (vers l'écran) */
function cur(c,x,y,r,out,col,fill){
  c.save();c.strokeStyle=col;c.lineWidth=Math.max(1.3,r*0.16);
  if(fill){c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill();}
  c.beginPath();c.arc(x,y,r,0,2*PI);c.stroke();
  if(out){c.fillStyle=col;c.beginPath();c.arc(x,y,Math.max(1.6,r*0.28),0,2*PI);c.fill();}
  else{const k=r*0.62;c.beginPath();c.moveTo(x-k,y-k);c.lineTo(x+k,y+k);c.moveTo(x+k,y-k);c.lineTo(x-k,y+k);c.stroke();}
  c.restore();
}
function label(c,txt,x,y,col,opt={}){
  c.save();c.font=`${opt.w||600} ${opt.s||13}px "JetBrains Mono",ui-monospace,monospace`;
  c.textAlign=opt.al||'left';c.textBaseline=opt.bl||'middle';
  c.lineWidth=4;c.strokeStyle=opt.halo||PAL.scene;c.strokeText(txt,x,y);
  c.fillStyle=col;c.fillText(txt,x,y);c.restore();
}
function sign(c,x,y,plus,col,s=4.5){
  c.save();c.strokeStyle=col;c.lineWidth=1.8;c.beginPath();
  c.moveTo(x-s,y);c.lineTo(x+s,y);if(plus){c.moveTo(x,y-s);c.lineTo(x,y+s);}c.stroke();c.restore();
}

/* --- graphes empilés : E(r), V(r), B(r)… --- */
function niceTicks(a,b,n=5){
  const span=b-a;if(!(span>0))return [a];
  const raw=span/n,p=10**Math.floor(Math.log10(raw)),m=raw/p;
  const st=(m<1.5?1:m<3?2:m<7?5:10)*p,out=[];
  for(let v=Math.ceil(a/st)*st;v<=b+st*1e-6;v+=st)out.push(Math.abs(v)<st*1e-9?0:v);
  return out;
}
function plot(cv,o){
  const {c,W,H}=fit(cv);const np=o.panels.length,padL=56,padR=14,padT=10,gap=26,padB=34;
  const ph=(H-padT-padB-gap*(np-1))/np;
  const X=x=>padL+(x-o.x0)/(o.x1-o.x0)*(W-padL-padR);
  const N=Math.max(200,Math.round(W*1.5));
  o.panels.forEach((p,k)=>{
    const top=padT+k*(ph+gap);
    let lo=p.ymin??Infinity,hi=p.ymax??-Infinity;const data=p.series.map(s=>{const pts=[];
      for(let i=0;i<=N;i++){const x=o.x0+(o.x1-o.x0)*i/N,y=s.f(x);pts.push([x,y]);
        if(isFinite(y)&&p.ymin==null)lo=Math.min(lo,y);if(isFinite(y)&&p.ymax==null)hi=Math.max(hi,y);}return pts;});
    if(p.ymin==null)lo=Math.min(lo,0);if(p.ymax==null)hi=Math.max(hi,0);
    if(p.clip){hi=Math.min(hi,p.clip);lo=Math.max(lo,-p.clip);}
    if(!(hi>lo)){hi=lo+1;}
    const padY=(hi-lo)*0.1;if(p.ymax==null)hi+=padY;if(p.ymin==null&&lo<0)lo-=padY;
    const Y=y=>top+ph-(y-lo)/(hi-lo)*ph;
    c.save();c.beginPath();c.rect(padL,top,W-padL-padR,ph);c.clip();
    (o.zones||[]).forEach(z=>{if(z.on){c.fillStyle=alpha(PAL.gauss,0.13);c.fillRect(X(z.a),top,X(z.b)-X(z.a),ph);}});
    c.restore();
    c.strokeStyle=PAL.line;c.lineWidth=1;c.font='500 11px "JetBrains Mono",monospace';c.fillStyle=PAL.muted;
    niceTicks(lo,hi,ph>110?4:2).forEach(t=>{const y=Y(t);c.globalAlpha=t===0?1:0.55;c.beginPath();c.moveTo(padL,y);c.lineTo(W-padR,y);c.stroke();c.globalAlpha=1;
      c.textAlign='right';c.textBaseline='middle';c.fillText(nfr(t,2),padL-6,y);});
    (o.vlines||[]).forEach(v=>{const x=X(v.x);c.save();c.setLineDash([4,4]);c.strokeStyle=PAL.muted;c.beginPath();c.moveTo(x,top);c.lineTo(x,top+ph);c.stroke();c.restore();
      if(k===0&&v.t){c.fillStyle=PAL.muted;c.textAlign='center';c.textBaseline='top';c.fillText(v.t,x,top+2);}});
    c.save();c.beginPath();c.rect(padL,top-2,W-padL-padR,ph+4);c.clip();
    data.forEach((pts,i)=>{const s=p.series[i];c.strokeStyle=s.color;c.lineWidth=s.w||2.4;c.setLineDash(s.dash||[]);c.beginPath();let pen=false;
      pts.forEach(([x,y])=>{if(!isFinite(y)||y>hi*4+1e30||y<lo*4-1e30){pen=false;return;}const yy=clampN(Y(y),top-50,top+ph+50);if(!pen){c.moveTo(X(x),yy);pen=true;}else c.lineTo(X(x),yy);});c.stroke();});
    c.restore();c.setLineDash([]);
    c.fillStyle=PAL.fg;c.font='600 12px "Source Sans 3",sans-serif';c.textAlign='left';c.textBaseline='top';c.fillText(p.label,padL+6,top+3);
    if(o.marker!=null&&isFinite(o.marker)){const x=X(o.marker);c.strokeStyle=PAL.fg;c.lineWidth=1.2;c.beginPath();c.moveTo(x,top);c.lineTo(x,top+ph);c.stroke();
      p.series.forEach(s=>{if(s.nodot)return;const y=s.f(o.marker);if(isFinite(y)&&y<=hi&&y>=lo){c.fillStyle=s.color;c.beginPath();c.arc(x,Y(y),4.5,0,2*PI);c.fill();}});}
  });
  c.fillStyle=PAL.muted;c.font='500 11px "JetBrains Mono",monospace';c.textAlign='center';c.textBaseline='top';
  niceTicks(o.x0,o.x1,W<520?4:7).forEach(t=>c.fillText((o.xfmt||nfr)(t),X(t),H-padB+6));
  c.textAlign='right';c.fillText(o.xlabel||'',W-padR,H-14);
  return {X};
}

/* --- petits constructeurs d'interface --- */
function sl(id,lab,min,max,step,val){
  return `<label class="ctl"><span class="top"><span class="cl">${lab}</span><output id="${id}-o"></output></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
}
function seg(id,items,cur){
  return `<div class="seg" id="${id}" role="group">${items.map(([k,t])=>`<button type="button" data-k="${k}" aria-pressed="${k===cur}">${t}</button>`).join('')}</div>`;
}
function bindSeg(root,id,fn){
  const g=q('#'+id,root);if(!g)return;
  g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    qa('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b));fn(b.dataset.k);});
}
function val(id){const e=ROOT.getElementById(id);return e?+e.value:NaN;}
function outv(id,txt){const e=ROOT.getElementById(id+'-o');if(e)e.textContent=txt;}
function stats(list){return `<div class="stats v2">${list.map(([k,v,cls])=>`<div class="stat${cls?' '+cls:''}"><div class="k">${k}</div><div class="v">${v}</div></div>`).join('')}</div>`;}

/* glisser un point sur un canvas */
function dragger(cv,hit,move,end){
  let on=false;
  cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    if(hit(x,y,e)){on=true;cv.setPointerCapture(e.pointerId);e.preventDefault();}});
  cv.addEventListener('pointermove',e=>{if(!on)return;const r=cv.getBoundingClientRect();move(e.clientX-r.left,e.clientY-r.top,e);});
  const stop=()=>{if(on){on=false;end&&end();}};
  cv.addEventListener('pointerup',stop);cv.addEventListener('pointercancel',stop);
}

/* registre des onglets ajoutés */
const MODS={};
function onVisible(cv,fn){new ResizeObserver(()=>{if(cv.offsetParent!==null)fn();}).observe(cv);}

try{
/* ================= Conducteurs à l'équilibre (cours 4, TD4) ================= */
MODS.conducteurs=(()=>{
  const root=q('#p-conducteurs');
  let mode='equil',built=false;
  const eq={t:0,play:true,drift:[]};
  for(let i=0;i<14;i++)eq.drift.push({p:Math.random(),y:Math.random()});

  function build(){
    built=true;
    root.innerHTML=`
    <div class="simbar"><div class="simbar-main"><p class="eyebrow">Cours 4 · TD4 ex. 1</p><h2 class="mt">Conducteurs à l'équilibre</h2>
      <p class="note">Pourquoi E = 0 dedans, pourquoi les charges filent en surface, et ce que ça change dehors.</p></div>
      ${seg('cdMode',[['equil',"Mise à l'équilibre"],['spheres','Deux sphères reliées'],['cavite','Influence et cavité']],mode)}</div>
    <div class="grid"><div class="stage">
      <div class="vp"><canvas id="cdCv"></canvas></div>
      <div class="legend" id="cdLeg"></div>
      <div class="plotwrap" id="cdPlotW"><canvas id="cdPlot" class="pl2"></canvas></div>
    </div><div class="panel"><div class="card"><div class="ctrls" id="cdCtrls"></div><div id="cdStats" style="margin-top:12px"></div></div><div class="panel" id="cdPanel"></div></div></div>`;
    bindSeg(root,'cdMode',k=>{mode=k;setup();});
    setup();
    onVisible(q('#cdCv'),draw);onVisible(q('#cdPlot'),draw);
    let last=performance.now();
    const tick=now=>{requestAnimationFrame(tick);const dt=Math.min(0.05,(now-last)/1000);last=now;
      if(root.hidden||mode!=='equil')return;
      if(eq.play){eq.t=Math.min(6,eq.t+dt*0.85);const s=q('#cdT');if(s){s.value=eq.t;}if(eq.t>=6)eq.play=false;}
      const f=1-Math.exp(-eq.t);eq.drift.forEach(d=>{d.p+=dt*0.55*(1-f);if(d.p>1){d.p=0;d.y=Math.random();}});
      draw();};
    requestAnimationFrame(tick);
  }

  function setup(){
    const C=q('#cdCtrls'),P=q('#cdPanel'),L=q('#cdLeg');q('#cdPlotW').hidden=mode!=='cavite';
    if(mode==='equil'){
      C.innerHTML=`<label class="ctl"><span class="top"><span class="cl">Temps (en durées τ)</span><output id="cdT-o"></output></span><input type="range" id="cdT" min="0" max="6" step="0.01" value="${eq.t}"></label>
        <div class="btnrow"><button class="btn" id="cdPlay" type="button">${eq.play?'Pause':'Lecture'}</button><button class="btn" id="cdReset" type="button">Recommencer</button></div>`;
      q('#cdT').oninput=e=>{eq.t=+e.target.value;eq.play=false;q('#cdPlay').textContent='Lecture';draw();};
      q('#cdPlay').onclick=()=>{if(eq.t>=6)eq.t=0;eq.play=!eq.play;q('#cdPlay').textContent=eq.play?'Pause':'Lecture';};
      q('#cdReset').onclick=()=>{eq.t=0;eq.play=true;q('#cdPlay').textContent='Pause';};
      L.innerHTML=`<span><i class="sw e"></i>champ E</span><span><i class="sw neg"></i>électrons libres</span><span><i class="sw pos"></i>ions du réseau découverts</span>`;
      P.innerHTML=`
      <div class="card"><h3>Ce que tu regardes</h3>
        <p>On plonge une plaque de métal dans un champ extérieur E₀. Les électrons libres sentent la force −eE₀ et remontent le champ vers la face de gauche. La face de droite perd des électrons : il y reste les ions positifs du réseau.</p>
        <p>Ces deux couches de charges créent dans le métal un champ opposé à E₀. Les électrons bougent <b>tant que le champ total n'est pas nul</b>. L'équilibre, c'est donc exactement E = 0 dedans.</p></div>
      <div class="card"><h3>À l'équilibre, tout découle de E = 0</h3><ul class="conds" id="cdProps"></ul></div>
      <div class="card"><h3>Le théorème de Coulomb</h3>
        <p>Juste à l'extérieur, le champ est normal à la surface et vaut :</p>${TD('\\vec{E}_{ext} = \\frac{\\sigma}{\\varepsilon_0}\\,\\vec{n}_{ext}')}
        <p class="note">Sur la plaque, à l'équilibre σ = ε₀E₀ : les lignes de champ s'arrêtent sur les électrons de gauche et repartent des ions de droite.</p>
        <p class="warn"><b>Le piège :</b> le plan isolé du cours 2 donne σ/(2ε₀) de chaque côté. Contre un conducteur, tout le champ est dehors : σ/ε₀.</p></div>
      <div class="card"><h3>Combien de temps ça prend ?</h3><p>Environ ε₀/γ. Pour le cuivre, γ = 5,8·10⁷ S·m⁻¹, donc ε₀/γ ≈ 1,5·10⁻¹⁹ s : l'équilibre est instantané à notre échelle. L'animation est très ralentie.</p></div>`;
    }else if(mode==='spheres'){
      C.innerHTML=sl('cdR1','Rayon R₁',0.5,10,0.1,6)+sl('cdR2','Rayon R₂',0.2,10,0.1,1)+sl('cdQ','Charge totale Q',1,100,1,20);
      ['cdR1','cdR2','cdQ'].forEach(i=>q('#'+i).oninput=draw);
      L.innerHTML=`<span><i class="sw pos"></i>charges de surface (+)</span><span><i class="sw e"></i>champ juste dehors, longueur ∝ E</span>`;
      P.innerHTML=`
      <div class="card"><h3>Le raisonnement (TD4 ex. 1)</h3><ol class="steps">
        <li>Le fil fait des deux sphères <b>un seul conducteur</b> : même potentiel V partout.</li>
        <li>Loin l'une de l'autre, chacune a le potentiel d'une sphère seule :${TD('V = \\frac{Q_1}{4\\pi\\varepsilon_0 R_1} = \\frac{Q_2}{4\\pi\\varepsilon_0 R_2} \\;\\Rightarrow\\; \\frac{Q_1}{R_1} = \\frac{Q_2}{R_2}')}</li>
        <li>Les densités :${TD('\\frac{\\sigma_1}{\\sigma_2} = \\frac{Q_1/(4\\pi R_1^2)}{Q_2/(4\\pi R_2^2)} = \\frac{R_2}{R_1}')}La <b>petite</b> sphère a la plus grande densité, donc le plus grand champ σ/ε₀ à sa surface.</li>
        <li>La capacité de l'ensemble :${TD('C = \\frac{Q_1 + Q_2}{V} = 4\\pi\\varepsilon_0\\,(R_1 + R_2)')}</li></ol></div>
      <div class="card"><h3>L'effet de pointe</h3><p>Une pointe se comporte comme une sphère de rayon minuscule : son champ peut dépasser le champ de claquage de l'air (3·10⁶ V/m) et l'ioniser. C'est le principe du paratonnerre. Fais descendre R₂ vers 0,2 cm pour le voir.</p>
        <p class="warn"><b>Le piège :</b> croire que les deux sphères ont la même charge ou la même densité. C'est le <b>potentiel</b> qui est commun.</p></div>`;
    }else{
      C.innerHTML=sl('cdq','Charge q au centre',-10,10,0.5,4)+sl('cdQc','Charge apportée au conducteur',-10,10,0.5,0)+sl('cda','Rayon de la cavité a',1,5,0.1,2.5)+sl('cdb','Rayon extérieur b',1.5,8,0.1,4)+sl('cdr','Point M à la distance r',0.1,12,0.05,5.5)+
        `<label class="toggle1"><input type="checkbox" id="cdGnd"> Conducteur relié à la Terre</label>`;
      ['cdq','cdQc','cda','cdb','cdr','cdGnd'].forEach(i=>q('#'+i).oninput=draw);
      L.innerHTML=`<span><i class="sw pos"></i>charge +</span><span><i class="sw neg"></i>charge −</span><span><i class="sw e"></i>lignes de champ</span><span><i class="sw g"></i>Σ de Gauss dans le métal</span>`;
      P.innerHTML=`
      <div class="card"><h3>L'influence totale</h3><ol class="steps">
        <li>On trace une surface de Gauss Σ <b>dans le métal</b>, autour de la cavité. Partout dessus, E = 0, donc le flux est nul.</li>
        <li>Gauss : la charge à l'intérieur de Σ est nulle. Or elle contient q et la paroi de la cavité, donc :${TD('Q_{paroi} = -q')}</li>
        <li>La charge du conducteur se conserve : la surface extérieure porte le reste.${TD('Q_{ext} = Q_{cond} - Q_{paroi} = Q_{cond} + q')}</li>
        <li>Relié à la Terre, le conducteur est à V = 0 : la surface extérieure se vide (Q<sub>ext</sub> = 0) et la Terre fournit la charge −q à la paroi.</li></ol></div>
      <div class="card"><h3>La cage de Faraday</h3><p>Mets q = 0 : la paroi ne porte plus rien et E = 0 dans toute la cavité, quoi qu'il se passe dehors. V y vaut le potentiel du conducteur.</p>
        <p class="warn"><b>Le piège :</b> E = 0 dans le métal ne veut pas dire V = 0. V y est constant, égal à sa valeur sur la surface.</p></div>
      <div class="card"><h3>Région par région</h3><div class="tablewrap"><table class="regions" id="cdRows"></table></div></div>`;
    }
    draw();
  }

  function draw(){
    if(!built||root.hidden)return;readPal();
    const cv=q('#cdCv');if(!cv||cv.offsetParent===null)return;
    const {c,W,H}=fit(cv);
    if(mode==='equil')drawEquil(c,W,H);else if(mode==='spheres')drawSpheres(c,W,H);else drawCav(c,W,H);
  }

  function drawEquil(c,W,H){
    const f=1-Math.exp(-eq.t);outv('cdT',nfr(eq.t,2)+' τ');
    const x0=W*0.36,x1=W*0.64,y0=H*0.13,y1=H*0.87;
    c.fillStyle=alpha(PAL.metal,0.28);c.fillRect(x0,y0,x1-x0,y1-y0);c.strokeStyle=PAL.metal;c.lineWidth=2;c.strokeRect(x0,y0,x1-x0,y1-y0);
    label(c,'métal',(x0+x1)/2,y0-12,PAL.muted,{al:'center',s:12});
    const rows=6;
    for(let i=0;i<rows;i++){const y=y0+(i+0.5)*(y1-y0)/rows;
      arrow(c,W*0.03,y,x0-4,y,PAL.e,2.2,10);arrow(c,x1+4,y,W*0.97,y,PAL.e,2.2,10);}
    // réseau neutre
    for(let i=0;i<6;i++)for(let j=0;j<7;j++){const x=x0+(i+0.5)*(x1-x0)/6,y=y0+(j+0.5)*(y1-y0)/7;
      c.globalAlpha=0.35;sign(c,x-5,y,true,PAL.pos,3.2);c.fillStyle=PAL.neg;c.beginPath();c.arc(x+5,y,2.4,0,2*PI);c.fill();c.globalAlpha=1;}
    // champ interne
    const Lin=(x1-x0)*0.7*(1-f);
    if(Lin>3)for(let i=0;i<rows;i++){const y=y0+(i+0.5)*(y1-y0)/rows+((y1-y0)/rows)*0.25;arrow(c,(x0+x1)/2-Lin/2,y,(x0+x1)/2+Lin/2,y,alpha(PAL.e,0.85),2,8);}
    // électrons en route
    eq.drift.forEach(d=>{const x=x1-8-d.p*(x1-x0-16),y=y0+10+d.y*(y1-y0-20);c.globalAlpha=0.25+0.75*(1-f);
      c.fillStyle=PAL.neg;c.beginPath();c.arc(x,y,3.6,0,2*PI);c.fill();c.globalAlpha=1;});
    // charges de surface
    const n=Math.round(f*14);
    for(let k=0;k<n;k++){const y=y0+(k+0.5)*(y1-y0)/14;c.fillStyle=PAL.neg;c.beginPath();c.arc(x0+5,y,4,0,2*PI);c.fill();sign(c,x1-6,y,true,PAL.pos,4.5);}
    label(c,`E dedans = ${nfr(1-f,2)} E₀`,(x0+x1)/2,y1+16,PAL.fg,{al:'center'});
    label(c,'−σ',x0-14,y0+10,PAL.neg,{al:'right'});label(c,'+σ',x1+14,y0+10,PAL.pos);
    const done=f>0.985;
    q('#cdStats').innerHTML=stats([['E dedans',nfr(1-f,2)+' E₀'],['σ sur les faces',nfr(f,2)+' ε₀E₀'],['État',done?'équilibre':'en cours',done?'okk':'']]);
    const P=q('#cdProps');
    if(P)P.innerHTML=[
      ['E<sub>int</sub> = 0','j = γE = 0 : plus aucun courant'],
      ['V<sub>int</sub> constant','E = −grad V = 0 : le métal est un volume équipotentiel'],
      ['ρ<sub>int</sub> = 0','Gauss sur tout petit volume intérieur : flux nul'],
      ['Charges en surface','c\u2019est le seul endroit qui reste'],
      ['E normal dehors','la surface est une équipotentielle']].map(([a,b])=>`<li class="${done?'lit':''}"><span class="chk">${done?'✓':'·'}</span><span><b>${a}</b> · ${b}</span></li>`).join('');
  }

  function drawSpheres(c,W,H){
    const R1=val('cdR1'),R2=val('cdR2'),Q=val('cdQ')*1e-9;
    outv('cdR1',nfr(R1,2)+' cm');outv('cdR2',nfr(R2,2)+' cm');outv('cdQ',nfr(Q*1e9,3)+' nC');
    const r1=R1/100,r2=R2/100,Q1=Q*r1/(r1+r2),Q2=Q*r2/(r1+r2),s1=Q1/(4*PI*r1*r1),s2=Q2/(4*PI*r2*r2),E1=s1/EP0,E2=s2/EP0,V=KE*Q/(r1+r2),Cap=4*PI*EP0*(r1+r2);
    const k=Math.min(W*0.17,H*0.3)/Math.max(R1,R2),cx1=W*0.28,cx2=W*0.74,cy=H*0.5,p1=R1*k,p2=R2*k;
    c.strokeStyle=PAL.metal;c.lineWidth=3;c.beginPath();c.moveTo(cx1+p1,cy);c.bezierCurveTo(W*0.5,cy+H*0.18,W*0.55,cy+H*0.18,cx2-p2,cy);c.stroke();
    label(c,'fil conducteur',W*0.52,cy+H*0.16,PAL.muted,{al:'center',s:12});
    const Em=Math.max(E1,E2),La=Math.min(W,H)*0.13;
    [[cx1,p1,Q1,E1,'1'],[cx2,p2,Q2,E2,'2']].forEach(([cx,p,Qi,Ei,n])=>{
      for(let i=0;i<16;i++){const a=i/16*2*PI+0.1,L=La*Ei/Em;arrow(c,cx+(p+3)*Math.cos(a),cy+(p+3)*Math.sin(a),cx+(p+3+L)*Math.cos(a),cy+(p+3+L)*Math.sin(a),PAL.e,1.8,7);}
      const g=c.createRadialGradient(cx-p*0.35,cy-p*0.35,p*0.1,cx,cy,p);g.addColorStop(0,alpha(PAL.metal,0.25));g.addColorStop(1,alpha(PAL.metal,0.6));
      c.fillStyle=g;c.beginPath();c.arc(cx,cy,p,0,2*PI);c.fill();c.strokeStyle=PAL.metal;c.lineWidth=1.5;c.stroke();
      const nq=Math.max(1,Math.round(60*Qi/Q));
      for(let i=0;i<nq;i++){const a=i/nq*2*PI;sign(c,cx+p*Math.cos(a),cy+p*Math.sin(a),true,PAL.pos,Math.min(4,Math.max(2,p*0.12)));}
      label(c,'R'+(n==='1'?'₁':'₂'),cx,cy,PAL.fg,{al:'center',s:12});
      label(c,`Q${n==='1'?'₁':'₂'} = ${si(Qi,'C')}`,cx,cy-p-La-22,PAL.fg,{al:'center'});
      label(c,`E = ${si(Ei,'V/m')}`,cx,cy+p+La+20,Ei>3e6?PAL.pos:PAL.fg,{al:'center'});
    });
    label(c,`même potentiel V = ${si(V,'V')}`,W*0.5,H*0.07,PAL.fg,{al:'center'});
    const br=Em>3e6;
    q('#cdStats').innerHTML=stats([['Q₁ / Q₂',nfr(Q1/Q2,3)+' = R₁/R₂'],['σ₁ / σ₂',nfr(s1/s2,3)+' = R₂/R₁'],['C de l\u2019ensemble',si(Cap,'F')],['σ₁',si(s1,'C/m²')],['σ₂',si(s2,'C/m²')],['Air',br?'claquage !':'tient',br?'bad':'okk']]);
  }

  function drawCav(c,W,H){
    let a=val('cda'),b=val('cdb');if(b<a+0.3){b=a+0.3;q('#cdb').value=b;}
    const qq=val('cdq')*1e-9,Qc=val('cdQc')*1e-9,r=val('cdr'),gnd=q('#cdGnd').checked;
    outv('cdq',nfr(qq*1e9,2)+' nC');outv('cdQc',gnd?'fixée par la Terre':nfr(Qc*1e9,2)+' nC');outv('cda',nfr(a,2)+' cm');outv('cdb',nfr(b,2)+' cm');outv('cdr',nfr(r,3)+' cm');
    q('#cdQc').disabled=gnd;
    const Qin=-qq,Qout=gnd?0:Qc+qq,A=a/100,B=b/100;
    const Vc=KE*Qout/B,E=x=>{x/=100;return x<A?KE*qq/(x*x):x<=B?0:KE*Qout/(x*x);},Vf=x=>{x/=100;return x>B?KE*Qout/x:x>=A?Vc:Vc+KE*qq*(1/x-1/A);};
    const cx=W*0.5,cy=H*0.5,k=Math.min(W,H)*0.46/Math.max(b*1.35,r),pa=a*k,pb=b*k;
    // métal
    c.fillStyle=alpha(PAL.metal,0.45);c.beginPath();c.arc(cx,cy,pb,0,2*PI);c.arc(cx,cy,pa,0,2*PI,true);c.fill();
    c.strokeStyle=PAL.metal;c.lineWidth=1.5;c.beginPath();c.arc(cx,cy,pb,0,2*PI);c.stroke();c.beginPath();c.arc(cx,cy,pa,0,2*PI);c.stroke();
    // lignes de champ
    const nin=Math.round(Math.abs(qq)*1.6e9),nout=Math.round(Math.abs(Qout)*1.6e9),R=Math.hypot(W,H)/2;
    for(let i=0;i<nin;i++){const t=i/nin*2*PI+0.2,u=Math.cos(t),v=Math.sin(t),s=qq>0;
      const a1=10,a2=pa-6;arrow(c,cx+u*(s?a1:a2),cy+v*(s?a1:a2),cx+u*(s?a2:a1+6),cy+v*(s?a2:a1+6),alpha(PAL.e,0.8),1.5,7);}
    for(let i=0;i<nout;i++){const t=i/nout*2*PI,u=Math.cos(t),v=Math.sin(t),s=Qout>0;
      const a1=pb+6,a2=Math.min(R,pb+Math.min(W,H)*0.3);arrow(c,cx+u*(s?a1:a2),cy+v*(s?a1:a2),cx+u*(s?a2:a1+4),cy+v*(s?a2:a1+4),alpha(PAL.e,0.8),1.5,7);}
    // charges
    const dots=(rad,Qx)=>{const n=Math.round(Math.abs(Qx)*2.2e9);for(let i=0;i<n;i++){const t=i/n*2*PI+0.05;sign(c,cx+rad*Math.cos(t),cy+rad*Math.sin(t),Qx>0,Qx>0?PAL.pos:PAL.neg,3.6);}};
    dots(pa-5,Qin);dots(pb+5,Qout);
    if(qq!==0){c.fillStyle=qq>0?PAL.pos:PAL.neg;c.beginPath();c.arc(cx,cy,8,0,2*PI);c.fill();sign(c,cx,cy,qq>0,PAL.surface,4);}
    // Gauss
    c.save();c.setLineDash([6,5]);c.strokeStyle=PAL.gauss;c.lineWidth=2;c.beginPath();c.arc(cx,cy,(pa+pb)/2,0,2*PI);c.stroke();c.restore();
    label(c,'Σ',cx+(pa+pb)/2*0.707+6,cy-(pa+pb)/2*0.707-6,PAL.gauss);
    // M
    const pm=r*k;c.fillStyle=PAL.fg;c.beginPath();c.arc(cx+pm*0.94,cy+pm*0.34,4.5,0,2*PI);c.fill();label(c,'M',cx+pm*0.94+8,cy+pm*0.34-10,PAL.fg);
    if(gnd){const gx=cx+pb*0.7,gy=cy+pb*0.7;c.strokeStyle=PAL.fg;c.lineWidth=2;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx+22,gy+22);c.lineTo(gx+22,gy+34);c.stroke();
      [16,10,4].forEach((w,i)=>{c.beginPath();c.moveTo(gx+22-w,gy+36+i*5);c.lineTo(gx+22+w,gy+36+i*5);c.stroke();});}
    label(c,`paroi : ${si(Qin,'C')}`,cx,cy-pa+18,PAL.fg,{al:'center',s:12});
    label(c,`surface ext. : ${si(Qout,'C')}`,cx,cy-pb-16,PAL.fg,{al:'center',s:12});
    q('#cdStats').innerHTML=stats([['Paroi de la cavité',si(Qin,'C')],['Surface extérieure',si(Qout,'C')],['Potentiel du métal',si(Vc,'V')],['E(M)',si(E(r),'V/m')],['V(M)',si(Vf(r),'V')],['Zone de M',r<a?'cavité':r<=b?'métal':'dehors']]);
    const rows=[['r < a (cavité)',T('E = \\frac{q}{4\\pi\\varepsilon_0 r^2}'),'champ de q seule',r<a],['a < r < b (métal)',T('E = 0'),'V = V<sub>métal</sub>',r>=a&&r<=b],['r > b (dehors)',T('E = \\frac{Q_{ext}}{4\\pi\\varepsilon_0 r^2}'),gnd?'Q<sub>ext</sub> = 0 (Terre)':'Q<sub>ext</sub> = Q<sub>cond</sub> + q',r>b]];
    q('#cdRows').innerHTML=`<tr><th>Zone</th><th>Champ</th><th>Pourquoi</th></tr>`+rows.map(x=>`<tr class="${x[3]?'on':''}"><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join('');
    plot(q('#cdPlot'),{x0:0,x1:Math.max(b*2,r*1.1),xlabel:'r (cm)',marker:r,vlines:[{x:a,t:'a'},{x:b,t:'b'}],
      zones:[{a:0,b:a,on:r<a},{a:a,b:b,on:r>=a&&r<=b},{a:b,b:99,on:r>b}],
      panels:[{label:'E(r) en V/m',series:[{f:E,color:PAL.e}],clip:Math.max(Math.abs(KE*qq/(A*A)),Math.abs(KE*Qout/(B*B)),1)*1.05},
              {label:'V(r) en V',series:[{f:Vf,color:PAL.c1}],clip:Math.max(Math.abs(Vc)*3,Math.abs(KE*qq/A)*3,1)}]});
  }

  return {open(){if(!built)build();else draw();},redraw:draw};
})();

}catch(e){console.error("[atelier] module conducteurs",e);}
try{
/* ================= Condensateurs (cours 4, TD4 ex. 2 à 6) ================= */
MODS.condensateurs=(()=>{
  const root=q('#p-condensateurs');
  let mode='plan',built=false,qmode='Q';

  const GEO={
    plan:{t:'Plan',src:'TD4 ex. 2 et 5',ctr:()=>sl('kS','Surface S',1,400,1,100)+sl('ke','Écart e',0.1,10,0.05,1)+sl('kU','Tension U',1,1000,1,200)+sl('kr','Point M (cote z)',-0.5,1.5,0.01,0.5)},
    cyl:{t:'Cylindrique',src:'TD4 ex. 3',ctr:()=>sl('kR1','Rayon intérieur R₁',0.5,20,0.1,4)+sl('kR2','Rayon extérieur R₂',1,50,0.1,10)+sl('kH','Hauteur H',1,100,1,20)+sl('kU','Tension U',1,1000,1,200)+sl('kr','Point M à la distance r',0,1.3,0.005,0.6)},
    sph:{t:'Sphérique',src:'TD4 ex. 4',ctr:()=>sl('kRA','Rayon de A',0.5,10,0.1,3)+sl('kRB','Rayon de B',1,30,0.1,5)+sl('kU','Tension U',1,1000,1,200)+sl('kr','Point M à la distance r',0,1.3,0.005,0.6)},
    tri:{t:'Trois cylindres',src:'TD4 ex. 6 (annale)',ctr:()=>sl('kR1','Rayon R₁',1,10,0.1,3)+sl('kR2','Rayon R₂',2,20,0.1,6)+sl('kR3','Rayon R₃',3,30,0.1,9)+sl('kh','Hauteur h',1,100,1,50)+sl('kQ','Charge Q',0.1,10,0.1,2)+sl('kr','Point M à la distance r',0,1.3,0.005,0.5)},
    qu:{t:'Q ou U constant',src:'TD4 ex. 5, partie B',ctr:()=>`<div class="ctl full"><span class="cl">Le condensateur est…</span>${seg('kQU',[['Q','isolé (Q constant)'],['U','branché sur le générateur (U constant)']],qmode)}</div>`+sl('kS','Surface S',10,400,1,100)+sl('ke0','Écart de départ e₀',0.2,4,0.05,1)+sl('kU0','Tension de départ U₀',10,1000,10,200)+sl('ke','Écart maintenant e',0.1,8,0.05,2)}
  };

  function build(){
    built=true;
    root.innerHTML=`
    <div class="simbar"><div class="simbar-main"><p class="eyebrow">Cours 4 · TD4</p><h2 class="mt">Condensateurs</h2>
      <p class="note">Deux armatures en influence totale. Bouge les curseurs : la méthode en quatre étapes se met à jour avec tes valeurs.</p></div>
      ${seg('kMode',Object.entries(GEO).map(([k,g])=>[k,g.t]),mode)}</div>
    <div class="grid"><div class="stage">
      <div class="vp"><canvas id="kCv"></canvas></div>
      <div class="legend" id="kLeg"></div>
      <div class="plotwrap"><canvas id="kPlot" class="pl2"></canvas></div>
    </div><div class="panel"><div class="card"><p class="eyebrow" id="kSrc"></p><div class="ctrls" id="kCtrls"></div><div id="kStats" style="margin-top:12px"></div></div><div class="panel" id="kPanel"></div></div></div>`;
    bindSeg(root,'kMode',k=>{mode=k;setup();});
    setup();onVisible(q('#kCv'),draw);onVisible(q('#kPlot'),draw);
  }

  function setup(){
    const g=GEO[mode];q('#kSrc').textContent=g.src;q('#kCtrls').innerHTML=g.ctr();
    qa('#kCtrls input').forEach(i=>i.oninput=draw);
    if(mode==='qu')bindSeg(root,'kQU',k=>{qmode=k;draw();});
    q('#kLeg').innerHTML=`<span><i class="sw pos"></i>armature +Q</span><span><i class="sw neg"></i>armature −Q</span><span><i class="sw e"></i>champ E</span>${mode==='qu'?'':'<span><i class="sw g"></i>surface de Gauss par M</span>'}`;
    const P=q('#kPanel');
    const meth=(a,b,c,d)=>`<div class="card"><h3>La méthode en quatre étapes</h3><ol class="steps"><li>Mettre +Q et −Q sur les armatures, en déduire σ.${a}</li><li>Calculer E entre les armatures (Gauss ou superposition).${b}</li><li>Calculer la tension en allant de l'armature + vers l'armature − :${TD('U = V_+ - V_- = \\int_{+}^{-} \\vec{E}\\cdot\\vec{dl}')}${c}</li><li>C = Q/U : Q se simplifie, il ne reste que la géométrie.${d}</li></ol></div>`;
    if(mode==='plan')P.innerHTML=meth(TD('\\sigma = \\frac{Q}{S}'),TD('\\vec{E} = \\frac{\\sigma}{2\\varepsilon_0}\\vec{u}_z + \\frac{\\sigma}{2\\varepsilon_0}\\vec{u}_z = \\frac{\\sigma}{\\varepsilon_0}\\,\\vec{u}_z \\ \\text{ entre}, \\quad \\vec{0}\\ \\text{dehors}'),TD('U = \\int_0^e \\frac{\\sigma}{\\varepsilon_0}\\,dz = \\frac{\\sigma\\,e}{\\varepsilon_0}'),TD('C = \\frac{\\varepsilon_0 S}{e}'))+
      `<div class="card"><h3>Le claquage (TD4 ex. 5)</h3><p>Au-delà de 3·10⁶ V/m, l'air devient conducteur. Comme E = U/e, sous 500 V il faut e ≥ 0,17 mm. Essaie : U = 500 V et e = 0,15 mm.</p><p class="warn"><b>Le piège :</b> σ/(2ε₀) est le champ d'<i>un</i> plan isolé. Entre les armatures, les deux champs s'ajoutent : σ/ε₀.</p></div>`;
    else if(mode==='cyl')P.innerHTML=meth(TD('\\sigma_1 = \\frac{Q}{2\\pi R_1 H} \\qquad \\sigma_2 = -\\frac{Q}{2\\pi R_2 H}'),TD('\\vec{E} = \\frac{Q}{2\\pi\\varepsilon_0 H r}\\,\\vec{u}_r \\quad (R_1 < r < R_2)'),TD('U = \\frac{Q}{2\\pi\\varepsilon_0 H}\\ln\\frac{R_2}{R_1}'),TD('C = \\frac{2\\pi\\varepsilon_0 H}{\\ln(R_2/R_1)}'))+
      `<div class="card"><h3>Vérifier par la limite</h3><p>Rapproche R₂ de R₁ : avec e = R₂ − R₁ petit, ln(R₂/R₁) ≈ e/R₁ et on retrouve le condensateur plan de surface 2πR₁H. Le rapport C / C<sub>plan</sub> s'affiche dans les résultats.</p><p class="warn"><b>Le piège :</b> écrire ln(R₁/R₂), qui est négatif. On intègre de l'armature + vers l'armature −, et C &gt; 0.</p></div>`;
    else if(mode==='sph')P.innerHTML=meth(TD('\\sigma_A = \\frac{Q}{4\\pi R_A^2} \\qquad \\sigma_B = -\\frac{Q}{4\\pi R_B^2}'),TD('\\vec{E} = \\frac{Q}{4\\pi\\varepsilon_0 r^2}\\,\\vec{u}_r \\quad (R_A < r < R_B)'),TD('U = \\frac{Q}{4\\pi\\varepsilon_0}\\left(\\frac{1}{R_A} - \\frac{1}{R_B}\\right)'),TD('C = \\frac{4\\pi\\varepsilon_0 R_A R_B}{R_B - R_A}'))+
      `<div class="card"><h3>Deux vérifications qui rapportent des points</h3>${TD('R_B \\to \\infty :\\ C \\to 4\\pi\\varepsilon_0 R_A \\qquad R_B - R_A = e \\ \\text{petit} :\\ C \\approx \\frac{\\varepsilon_0\\,4\\pi R_A^2}{e}')}<p>Pousse R<sub>B</sub> à 30 cm avec R<sub>A</sub> petit, puis colle R<sub>B</sub> à R<sub>A</sub> : les rapports affichés tendent vers 1.</p></div>`;
    else if(mode==='tri')P.innerHTML=`<div class="card"><h3>Gauss zone par zone</h3><p>Cylindre de Gauss de rayon r et de hauteur h :</p>${TD('E \\times 2\\pi r h = \\frac{Q_{int}}{\\varepsilon_0}')}<div class="tablewrap"><table class="regions" id="kRows"></table></div></div>
      <div class="card"><h3>Ce qu'il faut voir</h3><ol class="steps"><li>Toutes les lignes de champ issues de (1) arrivent sur (2) : (1) et (2) sont en <b>influence totale</b>, c'est le condensateur.</li><li>Entre (2) et (3), E = 0 donc V₂ = V₃. Relier (3) à la Terre fixe V₂ = V₃ = 0 sans toucher au champ entre (1) et (2).</li><li>${T('\\frac{C}{h} = \\frac{2\\pi\\varepsilon_0}{\\ln(R_2/R_1)}')} et, pour R₂ − R₁ = e petit, on retrouve ε₀S/e avec S = 2πR₁h.</li></ol></div>`;
    else P.innerHTML=`<div class="card"><h3>La question à se poser d'abord</h3><p><b>Qu'est-ce qui reste constant ?</b> Isolé, la charge ne peut aller nulle part : Q est constant. Branché sur un générateur, c'est U qui est imposé.</p>${TD('\\text{isolé : } W_E = \\frac{Q^2}{2C} \\qquad \\text{branché : } W_E = \\frac{1}{2}\\,C\\,U^2')}</div>
      <div class="card"><h3>Le bilan quand on écarte les armatures</h3><div id="kBilan"></div></div>
      <div class="card"><p class="warn"><b>Le piège :</b> utiliser ½CU² en gardant le U de départ alors que le condensateur est isolé. Ici U change : regarde la ligne « U » du tableau.</p></div>`;
    draw();
  }

  function draw(){
    if(!built||root.hidden)return;readPal();const cv=q('#kCv');if(!cv||cv.offsetParent===null)return;
    const {c,W,H}=fit(cv);({plan:dPlan,cyl:dCyl,sph:dSph,tri:dTri,qu:dQU})[mode](c,W,H);
  }
  const claq=E=>E>3e6?['Air','claquage !','bad']:['Air','tient (E < 3 MV/m)','okk'];

  function plates(c,xa,xb,y0,y1,nq,nE,E0col){
    const ys=n=>[...Array(n)].map((_,i)=>y0+(i+0.5)*(y1-y0)/n);
    c.fillStyle=alpha(PAL.metal,0.6);c.fillRect(xa-7,y0,7,y1-y0);c.fillRect(xb,y0,7,y1-y0);
    ys(nq).forEach(y=>{sign(c,xa+5,y,true,PAL.pos,3.6);sign(c,xb-5,y,false,PAL.neg,3.6);});
    if(xb-xa>26)ys(nE).forEach(y=>arrow(c,xa+12,y,xb-12,y,E0col||PAL.e,1.8,8));
  }

  function dPlan(c,W,H){
    const S=val('kS')*1e-4,e=val('ke')*1e-3,U=val('kU'),zr=val('kr');
    outv('kS',nfr(val('kS'),3)+' cm²');outv('ke',nfr(e*1e3,3)+' mm');outv('kU',nfr(U,4)+' V');outv('kr',nfr(zr*e*1e3,3)+' mm');
    const C=EP0*S/e,Q=C*U,sg=Q/S,E=sg/EP0,Wn=0.5*C*U*U;
    const X=z=>W*0.3+z/e*W*0.4,y0=H*0.12,y1=H*0.88;
    plates(c,X(0),X(e),y0,y1,14,7);
    const zm=zr*e,xm=X(zm);
    c.save();c.setLineDash([6,5]);c.strokeStyle=PAL.gauss;c.lineWidth=2;c.strokeRect(X(-0.3*e),H*0.4,xm-X(-0.3*e),H*0.2);c.restore();
    c.fillStyle=PAL.fg;c.beginPath();c.arc(xm,H*0.5,4.5,0,2*PI);c.fill();label(c,'M',xm+8,H*0.5-12,PAL.fg);
    label(c,'+Q',X(0)-14,y0-12,PAL.pos,{al:'center'});label(c,'−Q',X(e)+14,y0-12,PAL.neg,{al:'center'});
    label(c,'e',(X(0)+X(e))/2,y1+14,PAL.muted,{al:'center'});label(c,'z',W*0.95,H*0.95,PAL.muted,{al:'center'});arrow(c,W*0.82,H*0.95,W*0.93,H*0.95,PAL.muted,1.4,7);
    q('#kStats').innerHTML=stats([['C',si(C,'F')],['Q = CU',si(Q,'C')],['σ',si(sg,'C/m²')],['E = σ/ε₀ = U/e',si(E,'V/m')],['Énergie ½CU²',si(Wn,'J')],claq(E)]);
    const Ef=z=>z/1e3>0&&z/1e3<e?E:0,Vf=z=>{z/=1e3;return z<=0?U:z>=e?0:U*(1-z/e);};
    plot(q('#kPlot'),{x0:-0.5*e*1e3,x1:1.5*e*1e3,xlabel:'z (mm)',marker:zm*1e3,vlines:[{x:0,t:'+'},{x:e*1e3,t:'−'}],
      panels:[{label:'E(z) en V/m',series:[{f:Ef,color:PAL.e}]},{label:'V(z) en V (armature − à 0 V)',series:[{f:Vf,color:PAL.c1}]}]});
  }

  function coax(c,W,H,rads,chs,rmax,rM,labels){
    const cx=W*0.5,cy=H*0.5,k=Math.min(W,H)*0.45/rmax;
    const [r1,r2]=rads;
    c.fillStyle=alpha(PAL.metal,0.55);c.beginPath();c.arc(cx,cy,r1*k,0,2*PI);c.fill();
    rads.slice(1).forEach(r=>{c.strokeStyle=alpha(PAL.metal,0.9);c.lineWidth=6;c.beginPath();c.arc(cx,cy,r*k+3,0,2*PI);c.stroke();});
    rads.forEach((r,i)=>{const n=Math.max(6,Math.round(r*k/7)),pos=chs[i]>0;for(let j=0;j<n;j++){const t=j/n*2*PI+0.15;
      sign(c,cx+(r*k-(i?-0.5:5))*Math.cos(t),cy+(r*k-(i?-0.5:5))*Math.sin(t),pos,pos?PAL.pos:PAL.neg,3.3);}});
    return {cx,cy,k};
  }
  function radialE(c,cx,cy,k,a,b,n,col){
    if((b-a)*k<22)return;for(let i=0;i<n;i++){const t=i/n*2*PI+0.4,u=Math.cos(t),v=Math.sin(t);arrow(c,cx+u*(a*k+8),cy+v*(a*k+8),cx+u*(b*k-8),cy+v*(b*k-8),col||PAL.e,1.6,7);}
  }
  function gaussCircle(c,cx,cy,k,r){c.save();c.setLineDash([6,5]);c.strokeStyle=PAL.gauss;c.lineWidth=2;c.beginPath();c.arc(cx,cy,Math.max(2,r*k),0,2*PI);c.stroke();c.restore();
    c.fillStyle=PAL.fg;c.beginPath();c.arc(cx+r*k*0.8,cy-r*k*0.6,4.5,0,2*PI);c.fill();label(c,'M',cx+r*k*0.8+8,cy-r*k*0.6-10,PAL.fg);}

  function dCyl(c,W,H){
    let R1=val('kR1'),R2=val('kR2');if(R2<R1+0.2){R2=R1+0.2;q('#kR2').value=R2;}
    const Hh=val('kH')/100,U=val('kU'),rr=val('kr')*R2;
    outv('kR1',nfr(R1,3)+' mm');outv('kR2',nfr(R2,3)+' mm');outv('kH',nfr(Hh*100,3)+' cm');outv('kU',nfr(U,4)+' V');outv('kr',nfr(rr,3)+' mm');
    const a=R1/1e3,b=R2/1e3,C=2*PI*EP0*Hh/Math.log(b/a),Q=C*U,Cpl=EP0*2*PI*a*Hh/(b-a);
    const g=coax(c,W,H,[R1,R2],[1,-1],R2*1.25,rr);radialE(c,g.cx,g.cy,g.k,R1,R2,12);gaussCircle(c,g.cx,g.cy,g.k,rr);
    label(c,'+Q',g.cx,g.cy,PAL.fg,{al:'center'});label(c,'−Q',g.cx,g.cy-R2*g.k-18,PAL.neg,{al:'center'});
    const Ef=r=>{r/=1e3;return r>a&&r<b?Q/(2*PI*EP0*Hh*r):0;},Vf=r=>{r/=1e3;return r<=a?U:r>=b?0:U-Q/(2*PI*EP0*Hh)*Math.log(r/a);};
    q('#kStats').innerHTML=stats([['C',si(C,'F')],['Q = CU',si(Q,'C')],['E(M)',si(Ef(rr),'V/m')],['V(M)',si(Vf(rr),'V')],['C / C plan',nfr(C/Cpl,4)],claq(Ef(R1*1.0001))]);
    plot(q('#kPlot'),{x0:0,x1:R2*1.3,xlabel:'r (mm)',marker:rr,vlines:[{x:R1,t:'R₁'},{x:R2,t:'R₂'}],zones:[{a:R1,b:R2,on:rr>R1&&rr<R2}],
      panels:[{label:'E(r) en V/m',series:[{f:Ef,color:PAL.e}]},{label:'V(r) en V (armature extérieure à 0 V)',series:[{f:Vf,color:PAL.c1}]}]});
  }

  function dSph(c,W,H){
    let A=val('kRA'),B=val('kRB');if(B<A+0.2){B=A+0.2;q('#kRB').value=B;}
    const U=val('kU'),rr=val('kr')*B;
    outv('kRA',nfr(A,3)+' cm');outv('kRB',nfr(B,3)+' cm');outv('kU',nfr(U,4)+' V');outv('kr',nfr(rr,3)+' cm');
    const a=A/100,b=B/100,C=4*PI*EP0*a*b/(b-a),Q=C*U,Cs=4*PI*EP0*a,Cp=EP0*4*PI*a*a/(b-a);
    const g=coax(c,W,H,[A,B],[1,-1],B*1.25,rr);radialE(c,g.cx,g.cy,g.k,A,B,14);gaussCircle(c,g.cx,g.cy,g.k,rr);
    label(c,'A : +Q',g.cx,g.cy,PAL.fg,{al:'center'});label(c,'B : −Q',g.cx,g.cy-B*g.k-18,PAL.neg,{al:'center'});
    const Ef=r=>{r/=100;return r>a&&r<b?KE*Q/(r*r):0;},Vf=r=>{r/=100;return r<=a?U:r>=b?0:KE*Q*(1/r-1/b);};
    q('#kStats').innerHTML=stats([['C',si(C,'F')],['Q = CU',si(Q,'C')],['E(M)',si(Ef(rr),'V/m')],['C / 4πε₀R_A',nfr(C/Cs,4)],['C / C plan',nfr(C/Cp,4)],claq(Ef(A*1.0001))]);
    plot(q('#kPlot'),{x0:0,x1:B*1.3,xlabel:'r (cm)',marker:rr,vlines:[{x:A,t:'R_A'},{x:B,t:'R_B'}],zones:[{a:A,b:B,on:rr>A&&rr<B}],
      panels:[{label:'E(r) en V/m',series:[{f:Ef,color:PAL.e}]},{label:'V(r) en V (B à 0 V)',series:[{f:Vf,color:PAL.c1}]}]});
  }

  function dTri(c,W,H){
    let R1=val('kR1'),R2=val('kR2'),R3=val('kR3');if(R2<R1+0.3){R2=R1+0.3;q('#kR2').value=R2;}if(R3<R2+0.3){R3=R2+0.3;q('#kR3').value=R3;}
    const h=val('kh')/100,Q=val('kQ')*1e-9,rr=val('kr')*R3;
    outv('kR1',nfr(R1,3)+' cm');outv('kR2',nfr(R2,3)+' cm');outv('kR3',nfr(R3,3)+' cm');outv('kh',nfr(h*100,3)+' cm');outv('kQ',nfr(Q*1e9,3)+' nC');outv('kr',nfr(rr,3)+' cm');
    const g=coax(c,W,H,[R1,R2,R3],[1,-1,1],R3*1.3,rr);radialE(c,g.cx,g.cy,g.k,R1,R2,10);
    const Rm=Math.hypot(W,H)/2/g.k;radialE(c,g.cx,g.cy,g.k,R3,Rm,12,alpha(PAL.e,0.7));gaussCircle(c,g.cx,g.cy,g.k,rr);
    label(c,'(1) +Q',g.cx,g.cy,PAL.fg,{al:'center',s:12});label(c,'E = 0',g.cx,g.cy-(R2+R3)/2*g.k,PAL.muted,{al:'center',s:12});
    const kk=Q/(2*PI*EP0*h),Ef=r=>r<R1?0:r<R2?kk/(r/100):r<R3?0:kk/(r/100);
    const Vf=r=>r<=R1?kk*Math.log(R2/R1):r<=R2?kk*Math.log(R2/r):r<=R3?0:-kk*Math.log(r/R3);
    const zone=rr<R1?0:rr<R2?1:rr<R3?2:3;
    q('#kStats').innerHTML=stats([['Q intérieure à M',['0','+Q','0','+Q'][zone]],['E(M)',si(Ef(rr),'V/m')],['U = V₁ − V₂',si(kk*Math.log(R2/R1),'V')],['C / h',si(2*PI*EP0/Math.log(R2/R1),'F/m')],['C / C plan',nfr((2*PI*EP0/Math.log(R2/R1))/(EP0*2*PI*R1/(R2-R1)),4)],['V₂ = V₃','0 (Terre)']]);
    const rows=[['r < R₁','0',T('E = 0')],['R₁ < r < R₂','+Q',T('E = \\frac{Q}{2\\pi\\varepsilon_0 h r}')],['R₂ < r < R₃','+Q − Q = 0',T('E = 0')],['r > R₃','+Q',T('E = \\frac{Q}{2\\pi\\varepsilon_0 h r}')]];
    const tb=q('#kRows');if(tb)tb.innerHTML='<tr><th>Zone</th><th>Q<sub>int</sub></th><th>Champ</th></tr>'+rows.map((x,i)=>`<tr class="${i===zone?'on':''}"><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join('');
    plot(q('#kPlot'),{x0:0,x1:R3*1.3,xlabel:'r (cm)',marker:rr,vlines:[{x:R1,t:'R₁'},{x:R2,t:'R₂'},{x:R3,t:'R₃'}],zones:[[0,R1],[R1,R2],[R2,R3],[R3,999]].map(([a,b],i)=>({a,b,on:i===zone})),
      panels:[{label:'E(r) en V/m',series:[{f:Ef,color:PAL.e}]},{label:'V(r) en V (3 à la Terre)',series:[{f:Vf,color:PAL.c1}]}]});
  }

  function dQU(c,W,H){
    const S=val('kS')*1e-4,e0=val('ke0')*1e-3,U0=val('kU0'),e=val('ke')*1e-3;
    outv('kS',nfr(S*1e4,3)+' cm²');outv('ke0',nfr(e0*1e3,3)+' mm');outv('kU0',nfr(U0,4)+' V');outv('ke',nfr(e*1e3,3)+' mm');
    const C0=EP0*S/e0,Q0=C0*U0,E0=U0/e0,W0=0.5*C0*U0*U0,C=EP0*S/e;
    let Q,U,E,Wn,Wop,Wg=0,F;
    if(qmode==='Q'){Q=Q0;U=Q/C;E=Q/(EP0*S);Wn=Q*Q/(2*C);Wop=Wn-W0;F=Q*Q/(2*EP0*S);}
    else{U=U0;Q=C*U;E=U/e;Wn=0.5*C*U*U;Wg=U*(Q-Q0);Wop=Wn-W0-Wg;F=EP0*S*U*U/(2*e*e);}
    const emax=8e-3,X=z=>W*0.22+z/emax*W*0.6,y0=H*0.14,y1=H*0.8;
    c.save();c.globalAlpha=0.5;c.lineWidth=1.2;c.setLineDash([4,4]);c.strokeStyle=PAL.muted;c.beginPath();c.moveTo(X(e0)+3,y0-10);c.lineTo(X(e0)+3,y1+10);c.stroke();c.restore();
    label(c,'e₀',X(e0)+3,y0-18,PAL.muted,{al:'center',s:12});
    plates(c,X(0),X(e),y0,y1,Math.max(2,Math.round(12*Q/Q0)),Math.max(1,Math.min(14,Math.round(6*E/E0))));
    // circuit
    const yb=H*0.92;c.strokeStyle=PAL.fg;c.lineWidth=1.8;
    if(qmode==='U'){c.beginPath();c.moveTo(X(0)-4,y1);c.lineTo(X(0)-4,yb);c.lineTo(W*0.47,yb);c.moveTo(W*0.53,yb);c.lineTo(X(e)+4,yb);c.lineTo(X(e)+4,y1);c.stroke();
      c.lineWidth=2.5;c.beginPath();c.moveTo(W*0.47,yb-12);c.lineTo(W*0.47,yb+12);c.moveTo(W*0.53,yb-7);c.lineTo(W*0.53,yb+7);c.stroke();label(c,'U₀',W*0.5,yb-20,PAL.fg,{al:'center',s:12});}
    else{c.beginPath();c.moveTo(X(0)-4,y1);c.lineTo(X(0)-4,yb-6);c.moveTo(X(e)+4,y1);c.lineTo(X(e)+4,yb-6);c.stroke();label(c,'isolé : circuit ouvert',W*0.5,yb,PAL.muted,{al:'center',s:12});}
    arrow(c,X(e)+16,H*0.47,X(e)+16+Math.min(60,20+F/(EP0*S*E0*E0/2)*14),H*0.47,PAL.c2,2.4,9);label(c,'opérateur',X(e)+20,H*0.47-14,PAL.c2,{s:12});
    q('#kStats').innerHTML=stats([['Force d’attraction',si(F,'N')],['Travail de l’opérateur',si(Wop,'J')],qmode==='U'?['Travail du générateur',si(Wg,'J')]:['F × (e − e₀)',si(F*(e-e0),'J')]]);
    const rows=[['C',C0,C,'F'],['Q',Q0,Q,'C'],['U',U0,U,'V'],['E',E0,E,'V/m'],['W<sub>E</sub>',W0,Wn,'J']];
    q('#kBilan').innerHTML=`<div class="tablewrap"><table class="regions"><tr><th></th><th>au départ (e₀)</th><th>maintenant (e)</th><th>rapport</th></tr>${rows.map(r=>{const k=r[2]/r[1],same=Math.abs(k-1)<1e-9;return `<tr class="${same?'':'on'}"><td><b>${r[0]}</b></td><td>${si(r[1],r[3])}</td><td>${si(r[2],r[3])}</td><td>${same?'constant':'× '+nfr(k,3)}</td></tr>`;}).join('')}</table></div>
      <p class="note" style="margin-top:10px">${qmode==='Q'?`Isolé : W<sub>op</sub> = ΔW<sub>E</sub> = ${si(Wop,'J')}. La force d'attraction est constante, donc W<sub>op</sub> = F × (e − e₀) : ${T('W_{op} = \\frac{Q^2\\,(e - e_0)}{2\\varepsilon_0 S}')}`:`Branché : le générateur échange aussi de l'énergie (U ΔQ = ${si(Wg,'J')}), donc W<sub>op</sub> = ΔW<sub>E</sub> − U ΔQ = ${si(Wop,'J')} : ${T('W_{op} = \\tfrac{1}{2}\\,U^2\\,(C_0 - C)')}`}</p>`;
    const Wq=x=>{const Cx=EP0*S/(x/1e3);return Q0*Q0/(2*Cx);},Wu=x=>{const Cx=EP0*S/(x/1e3);return 0.5*Cx*U0*U0;};
    plot(q('#kPlot'),{x0:0.1,x1:8,xlabel:'e (mm)',marker:e*1e3,vlines:[{x:e0*1e3,t:'e₀'}],
      panels:[{label:'Énergie stockée W_E (J) : isolé (trait plein) et branché (tirets)',series:[{f:Wq,color:qmode==='Q'?PAL.c1:alpha(PAL.c1,0.35),w:qmode==='Q'?2.6:1.6,nodot:qmode!=='Q'},{f:Wu,color:qmode==='U'?PAL.c2:alpha(PAL.c2,0.35),dash:[6,4],w:qmode==='U'?2.6:1.6,nodot:qmode!=='U'}],clip:W0*4}]});
  }

  return {open(){if(!built)build();else draw();},redraw:draw};
})();

}catch(e){console.error("[atelier] module condensateurs",e);}
try{
/* ================= Symétries de B : le miroir (cours 5, partie 3) ================= */
MODS.symb=(()=>{
  const root=q('#p-symb');
  let built=false,dist='fil',sel=0,cam={az:-0.75,el:0.38},Mc={r:1.5,z:0.6},guess={},reveal=false;
  const TH=0.45; // angle θ de M (le résultat n'en dépend pas : invariance par rotation)
  const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>Math.hypot(a[0],a[1],a[2]);
  const er=t=>[Math.cos(t),Math.sin(t),0],et=t=>[-Math.sin(t),Math.cos(t),0],EZ=[0,0,1];
  const near=(a,b)=>Math.abs(a-b)<1e-6;
  const cyl=p=>({r:Math.hypot(p[0],p[1]),t:Math.atan2(p[1],p[0]),z:p[2]});

  const D={
    fil:{t:'Fil infini',rmax:2.4,zr:2,M:{r:1.5,z:0.6},
      j:p=>cyl(p).r<1e-6?[0,0,1]:null,
      samples:()=>[-1.6,-0.8,0,0.8,1.6].map(z=>({p:[0,0,z],d:[0,0,1]})),
      B:p=>{const {r,t}=cyl(p);return r<1e-6?null:mul(et(t),1/r);},
      form:'B = B(r) e<sub>θ</sub>',inv:'rotation autour du fil (θ) et translation le long du fil (z) : B ne dépend que de r.',
      presets:[['M quelconque',{r:1.5,z:0.6}]]},
    coax:{t:'Câble coaxial',rmax:2.4,zr:2,M:{r:1.4,z:0.4},R1:0.35,R2:0.75,R3:0.95,
      j(p){const r=cyl(p).r;if(r<=this.R1+1e-6)return [0,0,1];if(r>=this.R2-1e-6&&r<=this.R3+1e-6)return [0,0,-1];return null;},
      samples(){const o=[];[0.3,2.4,4.3].forEach(f=>{o.push({p:[0.2*Math.cos(f),0.2*Math.sin(f),0.9*Math.sin(3*f)],d:[0,0,1]});o.push({p:[0.85*Math.cos(f+1),0.85*Math.sin(f+1),-0.8*Math.cos(2*f)],d:[0,0,-1]});});return o;},
      B(p){const {r,t}=cyl(p);if(r<1e-6)return [0,0,0];const {R1,R2,R3}=this;const I=r<R1?r*r/(R1*R1):r<R2?1:r<R3?(R3*R3-r*r)/(R3*R3-R2*R2):0;return mul(et(t),I/r);},
      form:'B = B(r) e<sub>θ</sub>',inv:'rotation (θ) et translation (z), comme le fil. Dehors, B = 0 : les courants aller et retour se compensent.',
      presets:[['M dans l’isolant',{r:0.55,z:0.4}],['M dehors',{r:1.6,z:0.4}]]},
    spire:{t:'Spire',rmax:2.4,zr:2,M:{r:1.3,z:0.8},
      j:p=>{const c=cyl(p);return near(c.r,1)&&near(c.z,0)?et(c.t):null;},
      samples:()=>[...Array(8)].map((_,k)=>{const f=k/8*2*PI+0.2;return {p:[Math.cos(f),Math.sin(f),0],d:et(f)};}),
      B(p){let b=[0,0,0];const N=720;for(let i=0;i<N;i++){const f=(i+0.5)/N*2*PI,P=[Math.cos(f),Math.sin(f),0],dl=mul(et(f),2*PI/N),R=sub(p,P),L=nrm(R);if(L<0.03)return null;b=add(b,mul(cross(dl,R),1/(L*L*L)));}return mul(b,0.5);},
      form:null,inv:'rotation autour de l’axe (θ) seulement : B dépend de r et de z.',
      presets:[['M quelconque',{r:1.3,z:0.8}],['M sur l’axe',{r:0,z:0.8}],['M dans le plan de la spire',{r:1.6,z:0}]]},
    sol:{t:'Solénoïde infini',rmax:2.4,zr:2,M:{r:0.55,z:0.3},
      j:p=>{const c=cyl(p);return near(c.r,1)?et(c.t):null;},
      samples:()=>{const o=[];[0.3,2.4,4.4].forEach(f=>[-0.9,0.9].forEach(z=>o.push({p:[Math.cos(f),Math.sin(f),z],d:et(f)})));return o;},
      B:p=>{const r=cyl(p).r;return near(r,1)?null:r<1?[0,0,1]:[0,0,0];},
      form:'B = B(r) e<sub>z</sub>',inv:'rotation (θ) et translation (z) : B ne dépend que de r. Ampère donne ensuite B uniforme dedans, nul dehors.',
      presets:[['M dedans',{r:0.55,z:0.3}],['M dehors',{r:1.6,z:0.3}]]},
    tore:{t:'Tore',rmax:2.6,zr:1.2,M:{r:1.7,z:0.15},ri:1.3,ro:2.1,h:0.4,
      j(p){const {r,t,z}=cyl(p),{ri,ro,h}=this;const inz=Math.abs(z)<=h+1e-6,inr=r>=ri-1e-6&&r<=ro+1e-6;
        if(near(r,ro)&&inz)return [0,0,1];if(near(r,ri)&&inz)return [0,0,-1];if(near(z,h)&&inr)return mul(er(t),-1);if(near(z,-h)&&inr)return er(t);return null;},
      samples(){const o=[];[0.4,2.5,4.6].forEach(f=>{o.push({p:add(mul(er(f),this.ro),[0,0,0.15]),d:[0,0,1]});o.push({p:add(mul(er(f),this.ri),[0,0,-0.15]),d:[0,0,-1]});o.push({p:add(mul(er(f),1.6),[0,0,this.h]),d:mul(er(f),-1)});o.push({p:add(mul(er(f),1.8),[0,0,-this.h]),d:er(f)});});return o;},
      B(p){const {r,t,z}=cyl(p),{ri,ro,h}=this;if((near(r,ri)||near(r,ro))&&Math.abs(z)<=h||(near(Math.abs(z),h)&&r>=ri&&r<=ro))return null;return r>ri&&r<ro&&Math.abs(z)<h?mul(et(t),-1.7/r):[0,0,0];},
      form:'B = B(r, z) e<sub>θ</sub>',inv:'rotation (θ) avec des spires nombreuses et régulières : B dépend de r et de z.',
      presets:[['M dans le tore',{r:1.7,z:0.15}],['M dans le plan médian',{r:1.7,z:0}],['M dehors',{r:2.4,z:0.5}]]}
  };

  const Mvec=()=>[Mc.r*Math.cos(TH),Mc.r*Math.sin(TH),Mc.z];
  function planes(){
    const t=Mc.r<1e-6?0:TH;
    return [
      {n:et(t),name:'(M, e<sub>r</sub>, e<sub>z</sub>)',desc:'contient l’axe',a:er(t),b:EZ,k:1},
      {n:EZ,name:'(M, e<sub>r</sub>, e<sub>θ</sub>)',desc:'perpendiculaire à l’axe',a:er(t),b:et(t),k:2},
      {n:er(t),name:'(M, e<sub>θ</sub>, e<sub>z</sub>)',desc:Mc.r<1e-6?'contient l’axe':'parallèle à l’axe, sans le contenir',a:et(t),b:EZ,k:0}];
  }
  function classify(pl){
    const d=D[dist],M=Mvec();let same=0,opp=0,none=0;const im=[];
    d.samples().forEach(s=>{const p2=sub(s.p,mul(pl.n,2*dot(sub(s.p,M),pl.n))),d2=sub(s.d,mul(pl.n,2*dot(s.d,pl.n))),jj=d.j(p2);
      let ok='none';if(jj){const k=dot(d2,jj);ok=k>0.99?'same':k<-0.99?'opp':'none';}
      if(ok==='same')same++;else if(ok==='opp')opp++;else none++;im.push({p:s.p,d:s.d,p2,d2,ok});});
    const type=none===0&&opp===0?'S':none===0&&same===0?'AS':'N';
    return {type,im,same,opp,none};
  }

  function build(){
    built=true;
    root.innerHTML=`
    <div class="simbar"><div class="simbar-main"><p class="eyebrow">Cours 5, partie 3 · TD5</p><h2 class="mt">Symétries de B : le miroir</h2>
      <p class="note">On place un miroir par M et on regarde où il envoie les courants. Le site fait le test sur de vrais éléments de courant, puis calcule B pour vérifier.</p></div>
      ${seg('sbDist',Object.entries(D).map(([k,v])=>[k,v.t]),dist)}</div>
    <div class="grid"><div class="stage">
      <div class="vp"><canvas id="sbCv"></canvas><div class="hint">glisser pour tourner</div></div>
      <div class="legend"><span><i class="sw pos"></i>courant</span><span><i class="sw S"></i>plan de symétrie</span><span><i class="sw AS"></i>plan d'antisymétrie</span><span><i class="sw b"></i>B en M (calculé)</span><span><i class="sw dash"></i>image dans le miroir</span></div>
    </div><div class="panel">
      <div class="card"><h3>1. Place M</h3><div class="ctrls">${sl('sbR','Distance à l’axe r',0,2.4,0.01,Mc.r)}${sl('sbZ','Hauteur z',-2,2,0.01,Mc.z)}</div><div class="pbtns" id="sbPre" style="margin-top:10px"></div></div>
      <div class="card"><h3>2. Teste chaque plan qui passe par M</h3><p class="note" style="margin:0 0 10px">Devine d'abord, puis regarde le miroir : les flèches en tirets sont les images des courants.</p><ul class="prows" id="sbPlanes"></ul><div id="sbVerdict" style="margin-top:12px"></div></div>
      <div class="card"><h3>3. Conclusion pour B</h3><div id="sbConcl"></div></div>
      <div class="card"><h3>La règle s'inverse par rapport à E</h3><div class="tablewrap"><table class="regions"><tr><th>M est sur…</th><th>E (charges)</th><th>B (courants)</th></tr>
        <tr><td>un plan de symétrie</td><td>E <b>dans</b> le plan</td><td>B <b>perpendiculaire</b> au plan</td></tr>
        <tr><td>un plan d'antisymétrie</td><td>E perpendiculaire</td><td>B dans le plan</td></tr></table></div>
        <p class="note" style="margin-top:10px">B vient d'un produit vectoriel (dl ∧ PM) : c'est un pseudo-vecteur, un miroir le retourne. Dans un miroir, un courant <b>parallèle</b> au plan garde son sens, un courant <b>perpendiculaire</b> est retourné.</p></div>
    </div></div>`;
    bindSeg(root,'sbDist',k=>{dist=k;Object.assign(Mc,D[k].M);guess={};reveal=false;sel=0;syncM();refresh();});
    q('#sbR').oninput=e=>{Mc.r=+e.target.value;refresh();};q('#sbZ').oninput=e=>{Mc.z=+e.target.value;refresh();};
    const cv=q('#sbCv');let drag=null;
    cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,az:cam.az,el:cam.el};cv.setPointerCapture(e.pointerId);});
    cv.addEventListener('pointermove',e=>{if(!drag)return;cam.az=drag.az-(e.clientX-drag.x)*0.01;cam.el=clampN(drag.el+(e.clientY-drag.y)*0.01,-1.4,1.4);draw();});
    const up=()=>drag=null;cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    q('#sbPlanes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
      if(b.dataset.g){guess[b.dataset.i]=b.dataset.g;sel=+b.dataset.i;}else if(b.dataset.sel!=null)sel=+b.dataset.sel;refresh();});
    q('#sbPre').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;Object.assign(Mc,D[dist].presets[+b.dataset.i][1]);guess={};reveal=false;syncM();refresh();});
    q('#sbConcl').addEventListener('click',e=>{if(e.target.closest('#sbShow')){reveal=true;refresh();}});
    syncM();refresh();onVisible(cv,draw);
  }
  function syncM(){q('#sbR').value=Mc.r;q('#sbZ').value=Mc.z;
    q('#sbPre').innerHTML=D[dist].presets.map((p,i)=>`<button class="btn" type="button" data-i="${i}">${p[0]}</button>`).join('');}

  function refresh(){
    outv('sbR',nfr(Mc.r,3));outv('sbZ',nfr(Mc.z,3));
    const pls=planes(),res=pls.map(classify),lab={S:'symétrie',AS:'antisymétrie',N:'aucun des deux'};
    q('#sbPlanes').innerHTML=pls.map((p,i)=>{const g=guess[i],r=res[i].type,shown=g!=null;
      return `<li class="prow ${i===sel?'focus':''}"><button class="pname" type="button" data-sel="${i}">Plan ${p.name} <span class="note">· ${p.desc}</span></button>
      <span class="quiz">${['S','AS','N'].map(k=>`<button type="button" data-i="${i}" data-g="${k}" aria-pressed="${g===k}">${k==='N'?'aucun':k}</button>`).join('')}</span>
      ${shown?`<span class="chip ${g===r?'ok':'no'}">${g===r?'juste':'non'} · ${lab[r]}</span>`:''}</li>`;}).join('');
    const r=res[sel],p=pls[sel];
    const msg={S:`Le miroir envoie chaque courant sur un courant <b>de même sens</b> (${r.same}/${r.im.length} éléments testés). C'est un plan de symétrie : <b>B est perpendiculaire</b> à ce plan.`,
      AS:`Le miroir envoie chaque courant sur un courant <b>de sens opposé</b> (${r.opp}/${r.im.length}). C'est un plan d'antisymétrie : <b>B est contenu</b> dans ce plan.`,
      N:`${r.none} image(s) sur ${r.im.length} tombent là où il n'y a pas de courant, ou dans un sens qui ne correspond pas. Ce plan ne dit rien sur B.`};
    q('#sbVerdict').innerHTML=guess[sel]!=null?`<div class="explain ${r.type==='N'?'':r.type}"><p>${msg[r.type]}</p></div>`:`<p class="note">Choisis S, AS ou aucun pour le plan ${p.name} : la réponse s'affiche, et le miroir aussi.</p>`;
    // conclusion
    const d=D[dist],B=d.B(Mvec()),comp=new Set([0,1,2]);
    res.forEach((x,i)=>{const k=pls[i].k;if(x.type==='AS')comp.delete(k);if(x.type==='S'){[0,1,2].forEach(j=>{if(j!==k)comp.delete(j);});}});
    const nm=['B<sub>r</sub> e<sub>r</sub>','B<sub>θ</sub> e<sub>θ</sub>','B<sub>z</sub> e<sub>z</sub>'];
    const dirTxt=comp.size===0?'B = 0 en M':'B = '+[...comp].map(j=>nm[j]).join(' + ');
    let calc;
    if(B===null)calc='M est sur un courant filiforme : B n’y est pas défini. Déplace M.';
    else{const t=Mc.r<1e-6?0:TH,bn=nrm(B);
      if(bn<1e-9)calc='Le calcul donne <b>B = 0</b> en M.';
      else{const cs=[dot(B,er(t)),dot(B,et(t)),B[2]].map(v=>v/bn);const parts=['r','θ','z'].map((s,j)=>Math.abs(cs[j])>0.02?`${cs[j]>0?'+':'−'}${nfr(Math.abs(cs[j]),2)} e<sub>${s}</sub>`:'').filter(Boolean);
        calc=`Direction calculée par Biot et Savart : ${parts.join(' ')} (vecteur unitaire).`;}}
    const form=d.form||(Mc.r<1e-6?'B = B<sub>z</sub>(z) e<sub>z</sub>':Math.abs(Mc.z)<1e-6?'B = B<sub>z</sub>(r) e<sub>z</sub> dans le plan de la spire':'B = B<sub>r</sub>(r, z) e<sub>r</sub> + B<sub>z</sub>(r, z) e<sub>z</sub>');
    const all=[0,1,2].every(i=>guess[i]!=null);
    if(!all&&!reveal){q('#sbConcl').innerHTML=`<p class="note">Réponds pour les trois plans : la conclusion s'affiche ensuite.</p><button class="btn" type="button" id="sbShow">Voir la conclusion sans deviner</button>`;draw();return;}
    q('#sbConcl').innerHTML=`<p><b>Les plans disent :</b> ${dirTxt}.</p><p class="note">${calc}</p><p><b>Invariances :</b> ${d.inv}</p><p class="concl">Forme du champ : ${form}</p>`;
    draw();
  }

  function draw(){
    if(!built||root.hidden)return;readPal();const cv=q('#sbCv');if(!cv||cv.offsetParent===null)return;
    const {c,W,H}=fit(cv),s=Math.min(W,H)/6.2,ca=Math.cos(cam.az),sa=Math.sin(cam.az),ce=Math.cos(cam.el),se=Math.sin(cam.el);
    const P=p=>{const X=-p[0]*sa+p[1]*ca,Y=-(p[0]*ca+p[1]*sa)*se+p[2]*ce;return [W/2+s*X,H*0.52-s*Y];};
    const line=(a,b,col,w=1.5,dash)=>{const A=P(a),B=P(b);c.save();c.strokeStyle=col;c.lineWidth=w;if(dash)c.setLineDash(dash);c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();c.restore();};
    const poly=(pts,col,w=1.5,close)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>{const A=P(p);i?c.lineTo(A[0],A[1]):c.moveTo(A[0],A[1]);});if(close)c.closePath();c.stroke();};
    const arr3=(p,d,col,w=2.2,dash,L=0.45)=>{const A=P(p),B=P(add(p,mul(d,L)));arrow(c,A[0],A[1],B[0],B[1],col,w,8,dash);};
    const circ=(r,z,col,w)=>poly([...Array(73)].map((_,i)=>[r*Math.cos(i/72*2*PI),r*Math.sin(i/72*2*PI),z]),col,w);
    // axes
    line([0,0,-2.6],[0,0,2.6],alpha(PAL.muted,0.5),1,[3,4]);
    const d=D[dist],cc=PAL.pos;
    if(dist==='fil'){line([0,0,-2.7],[0,0,2.7],cc,3);label(c,'I',...P([0.15,0,2.3]),cc);}
    else if(dist==='coax'){[d.R1,d.R3].forEach(R=>{circ(R,2.2,alpha(PAL.metal,0.9),1.3);circ(R,-2.2,alpha(PAL.metal,0.9),1.3);[0,PI/2,PI,1.5*PI].forEach(f=>line([R*Math.cos(f),R*Math.sin(f),-2.2],[R*Math.cos(f),R*Math.sin(f),2.2],alpha(PAL.metal,0.6),1));});
      circ(d.R2,2.2,alpha(PAL.metal,0.6),1);}
    else if(dist==='spire'){circ(1,0,cc,2.6);}
    else if(dist==='sol'){for(let z=-2.2;z<=2.21;z+=0.4)circ(1,z,alpha(cc,0.75),1.6);}
    else if(dist==='tore'){for(let k=0;k<16;k++){const f=k/16*2*PI;poly([[d.ri,0,-d.h],[d.ro,0,-d.h],[d.ro,0,d.h],[d.ri,0,d.h]].map(p=>[p[0]*Math.cos(f),p[0]*Math.sin(f),p[2]]),alpha(cc,0.7),1.4,true);}
      [d.ri,d.ro].forEach(R=>[d.h,-d.h].forEach(z=>circ(R,z,alpha(PAL.metal,0.5),1)));}
    const pls=planes(),pl=pls[sel],res=classify(pl),M=Mvec(),show=guess[sel]!=null;
    // plan
    const L=2.3,cr=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([u,v])=>add(M,add(mul(pl.a,u*L),mul(pl.b,v*L))));
    const col=!show?PAL.muted:res.type==='S'?PAL.ps:res.type==='AS'?PAL.pas:PAL.muted;
    c.fillStyle=alpha(col,show?0.16:0.08);c.beginPath();cr.forEach((p,i)=>{const A=P(p);i?c.lineTo(A[0],A[1]):c.moveTo(A[0],A[1]);});c.closePath();c.fill();
    c.strokeStyle=alpha(col,0.8);c.lineWidth=1.4;c.stroke();
    // courants et images
    res.im.forEach(m=>{arr3(sub(m.p,mul(m.d,0.22)),m.d,cc,2.6);
      if(show){const k=m.ok==='same'?PAL.ps:m.ok==='opp'?PAL.pas:PAL.muted;line(m.p,m.p2,alpha(PAL.muted,0.35),1,[2,4]);arr3(sub(m.p2,mul(m.d2,0.22)),m.d2,k,2.2,[5,4]);}});
    // M, base locale, B
    const t=Mc.r<1e-6?0:TH;
    [[er(t),'e_r'],[et(t),'e_θ'],[EZ,'e_z']].forEach(([v,n])=>{arr3(M,v,alpha(PAL.muted,0.9),1.4,null,0.5);const A=P(add(M,mul(v,0.62)));label(c,n.replace('_r','ᵣ').replace('_z','z').replace('_θ','θ'),A[0],A[1],PAL.muted,{s:11,al:'center'});});
    const B=d.B(M),Mp=P(M);c.fillStyle=PAL.fg;c.beginPath();c.arc(Mp[0],Mp[1],5,0,2*PI);c.fill();label(c,'M',Mp[0]+9,Mp[1]+12,PAL.fg);
    if(B&&nrm(B)>1e-9){const u=mul(B,1/nrm(B));arr3(M,u,PAL.b,3.6,null,1.15);const A=P(add(M,mul(u,1.3)));label(c,'B',A[0],A[1],PAL.b,{al:'center'});}
    else label(c,B===null?'B non défini ici':'B = 0',Mp[0]+12,Mp[1]-14,PAL.b);
  }

  return {open(){if(!built)build();else draw();},redraw:draw};
})();

}catch(e){console.error("[atelier] module symb",e);}
try{
/* ================= Biot et Savart pas à pas + lignes de champ (cours 5, TD5 ex. 1 à 4) ================= */
MODS.biot=(()=>{
  const root=q('#p-biot');
  let built=false,mode='fil',preset='inf',wires=[],B0=0,lpre='a',hover=null,cache=null,dragW=-1;
  const DEGR=PI/180;
  const LP={a:{t:'a) deux fils, même sens',w:[[-1.5,0,1],[1.5,0,1]]},b:{t:'b) sens opposés',w:[[-1.5,0,1],[1.5,0,-1]]},c:{t:'c) trois fils',w:[90,210,330].map(a=>[1.8*Math.cos(a*DEGR),1.8*Math.sin(a*DEGR),1])},
    d:{t:'d) fil + champ uniforme B₀',w:[[0,0,1]],B0:0.6},e:{t:'quatre fils ⊗ (ex. 2)',w:[[1.6,1.6,-1],[-1.6,1.6,-1],[-1.6,-1.6,-1],[1.6,-1.6,-1]]}};

  function build(){
    built=true;
    root.innerHTML=`
    <div class="simbar"><div class="simbar-main"><p class="eyebrow">Cours 5, parties 2, 4 et 6 · TD5 ex. 1 à 4</p><h2 class="mt">Biot et Savart, pas à pas</h2>
      <p class="note">Chaque bout de fil dl crée un petit dB en M ; on les additionne. Fais glisser l'élément P le long du fil.</p></div>
      ${seg('bsMode',[['fil','Fil droit'],['coude','Fil coudé (ex. 1)'],['spire','Spire sur l\u2019axe (ex. 3)'],['lignes','Lignes de champ (ex. 2 et 4)']],mode)}</div>
    <div class="grid"><div class="stage">
      <div class="vp" id="bsVp"><canvas id="bsCv"></canvas><div class="mread" id="bsRead" hidden></div></div>
      <div class="legend" id="bsLeg"></div>
      <div class="plotwrap" id="bsPlotW"><canvas id="bsPlot" class="pl1"></canvas></div>
    </div><div class="panel"><div class="card"><div class="ctrls" id="bsCtrls"></div><div id="bsStats" style="margin-top:12px"></div></div><div class="panel" id="bsPanel"></div></div></div>`;
    bindSeg(root,'bsMode',k=>{mode=k;setup();});
    const cv=q('#bsCv');
    dragger(cv,(x,y)=>{if(mode!=='lignes')return false;dragW=pick(x,y);return dragW>=0;},(x,y)=>{if(dragW<0||!cache)return;const p=cache.inv(x,y);wires[dragW][0]=p[0];wires[dragW][1]=p[1];wires[dragW].moved=true;cache=null;draw();},()=>{});
    cv.addEventListener('click',e=>{if(mode!=='lignes'||!cache)return;const r=cv.getBoundingClientRect(),i=pick(e.clientX-r.left,e.clientY-r.top);
      if(i>=0){if(wires[i].moved){wires[i].moved=false;return;}wires[i][2]*=-1;cache=null;draw();}});
    cv.addEventListener('pointermove',e=>{if(mode!=='lignes'||!cache)return;const r=cv.getBoundingClientRect();hover=[e.clientX-r.left,e.clientY-r.top];readout();});
    cv.addEventListener('pointerleave',()=>{hover=null;q('#bsRead').hidden=true;});
    setup();onVisible(cv,()=>{cache=null;draw();});onVisible(q('#bsPlot'),draw);
  }
  function pick(x,y){if(!cache)return -1;let best=-1,bd=18;wires.forEach((w,i)=>{const p=cache.fwd(w[0],w[1]),d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;best=i;}});return best;}

  function setup(){
    const C=q('#bsCtrls'),P=q('#bsPanel'),L=q('#bsLeg');q('#bsPlotW').hidden=mode==='lignes'||mode==='coude';q('#bsRead').hidden=true;
    if(mode==='fil'){
      C.innerHTML=`<div class="ctl"><span class="cl">Le fil</span>${seg('bsPre',[['inf','infini'],['semi','semi-infini'],['seg','segment']],preset)}</div>`+
        sl('bsA1','Angle α₁ (bas du fil)',-89,89,1,-50)+sl('bsA2','Angle α₂ (haut du fil)',-89,89,1,60)+sl('bsA','Élément P : angle α',-89,89,0.5,25)+sl('bsI','Intensité I',0.1,20,0.1,5)+sl('bsr','Distance r',0.5,10,0.1,2);
      bindSeg(root,'bsPre',k=>{preset=k;draw();});
      L.innerHTML=`<span><i class="sw pos"></i>courant I et élément dl</span><span><i class="sw e"></i>vecteur PM</span><span><i class="sw b"></i>dB en M (⊗ : entre dans l'écran)</span>`;
      P.innerHTML=`<div class="card"><h3>Le calcul du cours, en image</h3><ol class="steps">
        <li><b>L'élément.</b> P à la cote z sur le fil, dl = dz e<sub>z</sub> dans le sens du courant, PM va <b>du fil vers M</b>.${TD('d\\vec{B} = \\frac{\\mu_0 I}{4\\pi}\\,\\frac{\\vec{dl}\\wedge\\vec{PM}}{PM^3}')}</li>
        <li><b>Le sens.</b> Tous les dl ∧ PM pointent du même côté : ici dans l'écran (⊗). On peut donc additionner des normes.</li>
        <li><b>L'angle.</b> α est l'angle sous lequel M voit P, depuis la perpendiculaire :${TD('PM = \\frac{r}{\\cos\\alpha} \\quad z = r\\tan\\alpha \\quad dz = \\frac{r\\,d\\alpha}{\\cos^2\\alpha} \\;\\Rightarrow\\; dB = \\frac{\\mu_0 I}{4\\pi r}\\cos\\alpha\\,d\\alpha')}</li>
        <li><b>L'intégrale</b> est l'aire sous cos α sur le graphe :${TD('B = \\frac{\\mu_0 I}{4\\pi r}\\left(\\sin\\alpha_2 - \\sin\\alpha_1\\right)')}Fil infini : α de −90° à 90°, donc ${T('B = \\frac{\\mu_0 I}{2\\pi r}')}. Semi-infini : la moitié.</li></ol></div>
        <div class="card"><p class="warn"><b>Le piège :</b> écrire B ∧ … ou PM de M vers le fil. L'ordre dl ∧ PM et le sens de PM (fil → M) fixent le signe.</p></div>`;
    }else if(mode==='coude'){
      C.innerHTML=`<div class="ctl full"><span class="cl">Élément P sur…</span>${seg('bsBr',[['v','la branche verticale'],['h','la branche horizontale']],'v')}</div>`+sl('bsS','Position de P',0,1,0.005,0.35)+sl('bsI','Intensité I',0.1,20,0.1,5)+sl('bsr','Distance a = OM',0.5,10,0.1,2);
      bindSeg(root,'bsBr',()=>draw());
      L.innerHTML=`<span><i class="sw pos"></i>courant</span><span><i class="sw e"></i>PM</span><span><i class="sw b"></i>dB en M</span>`;
      P.innerHTML=`<div class="card"><h3>TD5 exercice 1</h3><p>O au coude, x vers M, y vers le haut, z sortant de l'écran. M = (a, 0, 0). Le courant monte dans la branche verticale jusqu'à O, puis repart vers la gauche.</p><ol class="steps">
        <li><b>Branche horizontale :</b> M est dans son prolongement. dl et PM sont colinéaires, donc dl ∧ PM = 0 : <b>elle ne compte pas</b>.</li>
        <li><b>Branche verticale :</b> P = (0, y, 0) avec y &lt; 0.${TD('\\vec{dl}\\wedge\\vec{PM} = dy\\,\\vec{e}_y \\wedge (a\\,\\vec{e}_x - y\\,\\vec{e}_y) = -a\\,dy\\,\\vec{e}_z')}</li>
        <li><b>On intègre</b> y de −∞ à 0 :${TD('\\vec{B}(M) = -\\frac{\\mu_0 I}{4\\pi}\\int_{-\\infty}^{0}\\frac{a\\,dy}{(a^2+y^2)^{3/2}}\\,\\vec{e}_z = -\\frac{\\mu_0 I}{4\\pi a}\\,\\vec{e}_z')}C'est la moitié du fil infini : un fil semi-infini vu de son extrémité, α de −90° à 0.</li></ol></div>`;
    }else if(mode==='spire'){
      C.innerHTML=sl('bsR','Rayon R',1,10,0.1,4)+sl('bsI','Intensité I',0.1,20,0.1,5)+sl('bsz','Position de M sur l\u2019axe (z / R)',-3,3,0.01,1);
      L.innerHTML=`<span><i class="sw pos"></i>courant (⊙ en haut, ⊗ en bas)</span><span><i class="sw b"></i>dB de chaque élément</span><span><i class="sw dash"></i>composantes</span>`;
      P.innerHTML=`<div class="card"><h3>TD5 exercice 3, question 3</h3><ol class="steps">
        <li><b>Symétries.</b> M sur l'axe : tous les plans qui contiennent l'axe sont d'antisymétrie, donc B = B<sub>z</sub>(z) e<sub>z</sub>.</li>
        <li><b>Un élément.</b> dl est perpendiculaire à PM, donc ${T('dB = \\frac{\\mu_0 I\\,dl}{4\\pi\\,PM^2}')}. dB est perpendiculaire à PM.</li>
        <li><b>On projette.</b> Les composantes radiales de deux éléments opposés s'annulent ; il reste ${T('dB_z = dB\\,\\sin\\alpha')} avec ${T('\\sin\\alpha = \\frac{R}{PM}')}.</li>
        <li><b>On somme</b> sur 2πR, PM étant le même pour tous les points :${TD('B = \\frac{\\mu_0 I}{2R}\\sin^3\\alpha = \\frac{\\mu_0 I R^2}{2\\,(R^2+z^2)^{3/2}}')}</li></ol>
        <p class="note">Ampère ne marche pas ici : hors de l'axe, B a deux composantes qui dépendent de r et de z.</p></div>`;
    }else{
      C.innerHTML=`<div class="ctl"><span class="cl">Situation</span><select id="bsLp">${Object.entries(LP).map(([k,v])=>`<option value="${k}" ${k===lpre?'selected':''}>${v.t}</option>`).join('')}</select></div>`+sl('bsB0','Champ uniforme B₀ (selon x)',0,2,0.01,0)+
        `<div class="btnrow"><button class="btn" type="button" id="bsAddO">+ fil ⊙</button><button class="btn" type="button" id="bsAddX">+ fil ⊗</button><button class="btn" type="button" id="bsDel">Retirer le dernier</button></div>`;
      q('#bsLp').onchange=e=>{lpre=e.target.value;loadLP();};q('#bsB0').oninput=e=>{B0=+e.target.value;cache=null;draw();};
      q('#bsAddO').onclick=()=>{wires.push([0.3*Math.random(),0.3*Math.random(),1]);cache=null;draw();};
      q('#bsAddX').onclick=()=>{wires.push([0.3*Math.random(),0.3*Math.random(),-1]);cache=null;draw();};
      q('#bsDel').onclick=()=>{wires.pop();cache=null;draw();};
      L.innerHTML=`<span><i class="sw pos"></i>⊙ courant vers toi</span><span><i class="sw neg"></i>⊗ courant vers l'écran</span><span><i class="sw b"></i>lignes de B</span><span><i class="sw g"></i>point où B = 0 et ligne qui y passe</span>`;
      P.innerHTML=`<div class="card"><h3>Lire une carte de champ</h3><ul class="method-l">
        <li><b>Clique</b> sur un fil pour inverser son courant, <b>fais-le glisser</b> pour le déplacer.</li>
        <li>Autour de chaque fil, la main droite : pouce dans le sens de I, les doigts donnent le sens de B. ⊙ : lignes dans le sens trigonométrique ; ⊗ : sens horaire.</li>
        <li>Entre deux lignes voisines passe <b>le même flux</b> : là où elles sont serrées, B est fort.</li>
        <li>Deux lignes ne se coupent jamais, sauf en un point où B = 0 (cercle jaune) ou sur un fil.</li></ul></div>
        <div class="card" id="bsLpNote"></div>`;
      loadLP();return;
    }
    qa('#bsCtrls input').forEach(i=>{if(!i.oninput)i.oninput=draw;});
    draw();
  }
  function loadLP(){const p=LP[lpre];wires=p.w.map(w=>[w[0],w[1],w[2]]);B0=p.B0||0;q('#bsB0').value=B0;cache=null;
    const notes={a:'Au milieu, les deux champs sont opposés : B = 0. La ligne qui passe par ce point forme un « 8 ». Loin, on voit un seul fil de courant 2I.',
      b:'Entre les fils, les deux champs vont dans le même sens : aucun point où B = 0. Loin, le champ s\u2019éteint vite, car le courant total est nul.',
      c:'Par symétrie, B = 0 au centre du triangle. La ligne qui y passe forme un trèfle à trois feuilles.',
      d:'D\u2019un côté du fil, les champs s\u2019ajoutent ; de l\u2019autre, ils s\u2019annulent à la distance r₀ où μ₀I/(2πr₀) = B₀, soit r₀ = μ₀I/(2πB₀). Bouge B₀ pour voir le point se déplacer.',
      e:'TD5 ex. 2 : deux fils aux coins opposés ont le même courant mais des vecteurs fil → O opposés : leurs champs en O s\u2019annulent. B(O) = 0, ce que confirment les deux plans de symétrie (les diagonales).'};
    q('#bsLpNote').innerHTML=`<h3>${LP[lpre].t}</h3><p>${notes[lpre]}</p>`;draw();}

  function draw(){
    if(!built||root.hidden)return;readPal();const cv=q('#bsCv');if(!cv||cv.offsetParent===null)return;
    const {c,W,H}=fit(cv);({fil:dFil,coude:dCoude,spire:dSpire,lignes:dLignes})[mode](c,W,H);
  }

  function dFil(c,W,H){
    const I=val('bsI'),r=val('bsr')/100;let a1=val('bsA1'),a2=val('bsA2'),al=val('bsA');
    if(preset==='inf'){a1=-90;a2=90;}else if(preset==='semi'){a1=-90;a2=0;}
    if(a2<a1)[a1,a2]=[a2,a1];
    q('#bsA1').disabled=q('#bsA2').disabled=preset!=='seg';
    al=clampN(al,Math.max(a1,-89),Math.min(a2,89));
    outv('bsA1',a1+'°');outv('bsA2',a2+'°');outv('bsA',nfr(al,3)+'°');outv('bsI',nfr(I,3)+' A');outv('bsr',nfr(r*100,3)+' cm');
    const xw=W*0.28,ym=H*0.5,rp=W*0.42,k=rp/1,Y=z=>ym-z*k; // z en unités de r
    const zt=a=>a>=89.9?Infinity:a<=-89.9?-Infinity:Math.tan(a*DEGR);
    const z1=zt(a1),z2=zt(a2),xm=xw+rp;
    // pointillés : fil complet
    c.save();c.setLineDash([3,5]);c.strokeStyle=alpha(PAL.muted,0.6);c.beginPath();c.moveTo(xw,0);c.lineTo(xw,H);c.stroke();c.restore();
    const ya=clampN(Y(z1),-5,H+5),yb=clampN(Y(z2),-5,H+5);
    c.strokeStyle=PAL.pos;c.lineWidth=3.5;c.beginPath();c.moveTo(xw,ya);c.lineTo(xw,yb);c.stroke();
    arrow(c,xw,Math.min(ya,H-10)-0,xw,Math.min(ya,H-10)-40,PAL.pos,3,11);label(c,'I',xw-14,Math.min(ya,H-10)-30,PAL.pos,{al:'right'});
    // perpendiculaire, angles
    c.save();c.setLineDash([4,4]);c.strokeStyle=PAL.muted;c.beginPath();c.moveTo(xw,ym);c.lineTo(xm,ym);c.stroke();c.restore();
    label(c,'r',(xw+xm)/2,ym+12,PAL.muted,{al:'center'});label(c,'H',xw-12,ym,PAL.muted,{al:'right'});
    [[a1,'α₁'],[a2,'α₂']].forEach(([a,n])=>{if(Math.abs(a)>=89.9)return;const yy=Y(Math.tan(a*DEGR));c.save();c.setLineDash([2,4]);c.strokeStyle=alpha(PAL.gauss,0.9);c.beginPath();c.moveTo(xm,ym);c.lineTo(xw,yy);c.stroke();c.restore();
      label(c,n,xw+10,yy,PAL.gauss,{s:12});});
    const zp=Math.tan(al*DEGR),yp=Y(zp);
    // élément
    c.fillStyle=PAL.pos;c.beginPath();c.arc(xw,yp,5,0,2*PI);c.fill();label(c,'P',xw-12,yp,PAL.pos,{al:'right'});
    arrow(c,xw+8,yp+14,xw+8,yp-14,PAL.pos,2.4,8);label(c,'dl',xw+16,yp-6,PAL.pos,{s:12});
    arrow(c,xw,yp,xm-6,ym,PAL.e,2,10);label(c,'PM',(xw+xm)/2+10,(yp+ym)/2-12,PAL.e,{s:12});
    // arc α
    c.strokeStyle=PAL.gauss;c.lineWidth=1.6;c.beginPath();const ang=Math.atan2(yp-ym,xw-xm);c.arc(xm,ym,46,PI,ang,al<0);c.stroke();
    label(c,'α',xm-58,ym+(al>0?-14:14),PAL.gauss);
    const cs=Math.cos(al*DEGR);cur(c,xm,ym,9+16*cs,false,PAL.b);label(c,'M',xm+30,ym-24,PAL.fg);label(c,'dB ⊗',xm+30,ym+28,PAL.b,{s:12});
    const B=MU0*I/(4*PI*r)*(Math.sin(a2*DEGR)-Math.sin(a1*DEGR)),Binf=MU0*I/(2*PI*r);
    // vérification numérique
    const t1=Math.asinh(isFinite(z1)?z1:-2e4),t2=Math.asinh(isFinite(z2)?z2:2e4),N=4000;let sN=0;
    for(let i=0;i<N;i++){const t=t1+(t2-t1)*(i+0.5)/N;sN+=(t2-t1)/N/Math.cosh(t)**2;}
    const Bn=MU0*I/(4*PI*r)*sN;
    q('#bsStats').innerHTML=stats([['B en M',si(B,'T')],['Fil infini μ₀I/(2πr)',si(Binf,'T')],['Rapport',nfr(B/Binf,3)],['Somme numérique',si(Bn,'T')],['sin α₂ − sin α₁',nfr(Math.sin(a2*DEGR)-Math.sin(a1*DEGR),4)],['Sens','⊗ dans l\u2019écran']]);
    const fa=x=>Math.cos(x*DEGR);
    plot(q('#bsPlot'),{x0:-90,x1:90,xlabel:'α (degrés)',marker:al,xfmt:v=>nfr(v,3)+'°',zones:[{a:a1,b:a2,on:true}],vlines:[{x:a1,t:'α₁'},{x:a2,t:'α₂'}],
      panels:[{label:'dB/dα ∝ cos α : B est l\u2019aire colorée = sin α₂ − sin α₁',series:[{f:fa,color:PAL.b}],ymin:0,ymax:1.15}]});
  }

  function dCoude(c,W,H){
    const I=val('bsI'),a=val('bsr')/100,s=val('bsS'),br=q('#bsBr button[aria-pressed="true"]').dataset.k;
    outv('bsI',nfr(I,3)+' A');outv('bsr',nfr(a*100,3)+' cm');outv('bsS',nfr(s,2));
    const ox=W*0.45,oy=H*0.3,k=W*0.22,xm=ox+k;
    c.strokeStyle=PAL.pos;c.lineWidth=3.5;c.beginPath();c.moveTo(ox,H+5);c.lineTo(ox,oy);c.lineTo(-5,oy);c.stroke();
    arrow(c,ox,H*0.85,ox,H*0.72,PAL.pos,3,11);arrow(c,ox*0.6,oy,ox*0.42,oy,PAL.pos,3,11);label(c,'I',ox+12,H*0.8,PAL.pos);
    c.save();c.setLineDash([3,5]);c.strokeStyle=PAL.muted;c.beginPath();c.moveTo(ox,oy);c.lineTo(W,oy);c.stroke();c.restore();
    label(c,'O',ox-12,oy-14,PAL.fg,{al:'right'});label(c,'a',(ox+xm)/2,oy+14,PAL.muted,{al:'center'});
    arrow(c,W*0.86,H*0.88,W*0.96,H*0.88,PAL.muted,1.4,7);label(c,'x',W*0.97,H*0.88,PAL.muted);arrow(c,W*0.86,H*0.88,W*0.86,H*0.78,PAL.muted,1.4,7);label(c,'y',W*0.86,H*0.75,PAL.muted,{al:'center'});
    let px,py,zero=false,u=0;
    if(br==='v'){const y=-Math.tan(s*0.497*PI);px=ox;py=oy-y*k;u=y;}else{px=ox-s*ox*0.95;py=oy;zero=true;}
    c.fillStyle=PAL.pos;c.beginPath();c.arc(px,py,5,0,2*PI);c.fill();label(c,'P',px-10,py-14,PAL.pos,{al:'right'});
    arrow(c,px,py,xm-7,oy,PAL.e,2,10);
    if(zero){arrow(c,px+16,py-12,px-10,py-12,PAL.pos,2.4,8);label(c,'dl',px+3,py-26,PAL.pos,{s:12,al:'center'});label(c,'dl ∥ PM : dl ∧ PM = 0',xm,oy+50,PAL.b,{al:'center'});}
    else{arrow(c,px+10,py+14,px+10,py-14,PAL.pos,2.4,8);label(c,'dl',px+18,py,PAL.pos,{s:12});const w=1/Math.pow(1+u*u,1.5);cur(c,xm,oy,8+16*w,false,PAL.b);label(c,'dB ⊗',xm,oy+36,PAL.b,{al:'center',s:12});}
    c.fillStyle=PAL.fg;c.beginPath();c.arc(xm,oy,4,0,2*PI);c.fill();label(c,'M',xm+24,oy-18,PAL.fg);
    const B=MU0*I/(4*PI*a);
    q('#bsStats').innerHTML=stats([['B(M) = μ₀I/(4πa)',si(B,'T')],['Fil infini, pour comparer',si(2*B,'T')],['Sens','−e<sub>z</sub> (⊗)']]);
  }

  function dSpire(c,W,H){
    const R=val('bsR')/100,I=val('bsI'),zr=val('bsz');outv('bsR',nfr(R*100,3)+' cm');outv('bsI',nfr(I,3)+' A');outv('bsz',nfr(zr,3));
    const x0=W*0.38,y0=H*0.5,k=Math.min(W*0.15,H*0.3),xm=x0+zr*k,ty=y0-k,by=y0+k;
    c.save();c.setLineDash([4,5]);c.strokeStyle=PAL.muted;c.beginPath();c.moveTo(8,y0);c.lineTo(W-8,y0);c.stroke();c.restore();label(c,'axe z',W-12,y0-12,PAL.muted,{al:'right',s:12});
    c.strokeStyle=alpha(PAL.pos,0.5);c.lineWidth=2;c.beginPath();c.ellipse(x0,y0,k*0.18,k,0,0,2*PI);c.stroke();
    cur(c,x0,ty,10,true,PAL.pos,PAL.surface);cur(c,x0,by,10,false,PAL.pos,PAL.surface);label(c,'R',x0-18,(y0+ty)/2,PAL.muted,{al:'right'});
    c.strokeStyle=alpha(PAL.e,0.7);c.lineWidth=1.3;c.beginPath();c.moveTo(x0,ty);c.lineTo(xm,y0);c.moveTo(x0,by);c.lineTo(xm,y0);c.stroke();
    const PM=Math.hypot(zr,1),sa=1/PM,ca=zr/PM,len=k*0.95/(PM*PM)*1.4;
    const v1=[1/PM,zr/PM],v2=[1/PM,-zr/PM];// (droite, haut) unitaires
    [[v1,1],[v2,-1]].forEach(([v])=>{arrow(c,xm,y0,xm+v[0]*len,y0-v[1]*len,PAL.b,2.2,9);
      c.save();c.setLineDash([3,3]);c.strokeStyle=alpha(PAL.b,0.6);c.lineWidth=1.2;c.beginPath();c.moveTo(xm+v[0]*len,y0-v[1]*len);c.lineTo(xm+v[0]*len,y0);c.stroke();c.restore();});
    arrow(c,xm,y0,xm+2*sa*len,y0,PAL.b,4,12);label(c,'B',xm+2*sa*len+10,y0+14,PAL.b);
    c.fillStyle=PAL.fg;c.beginPath();c.arc(xm,y0,4.5,0,2*PI);c.fill();label(c,'M',xm-6,y0+18,PAL.fg,{al:'right'});
    if(Math.abs(zr)>0.15){c.strokeStyle=PAL.gauss;c.lineWidth=1.5;c.beginPath();const a0=zr>0?PI:0,a1=Math.atan2(ty-y0,x0-xm);c.arc(xm,y0,30,a0,a1,zr<0);c.stroke();label(c,'α',xm+(zr>0?-40:40),y0-18,PAL.gauss);}
    const B0=MU0*I/(2*R),Bz=B0*sa**3;
    q('#bsStats').innerHTML=stats([['B au centre μ₀I/(2R)',si(B0,'T')],['B(M)',si(Bz,'T')],['sin α = R/PM',nfr(sa,3)],['B / B(0) = sin³α',nfr(sa**3,3)],['Radial','s\u2019annule'],['Sens','+e<sub>z</sub>']]);
    plot(q('#bsPlot'),{x0:-3,x1:3,xlabel:'z / R',marker:zr,panels:[{label:'B(z) / B(0) = sin³α : décroît en 1/z³ loin de la spire',series:[{f:x=>Math.pow(1+x*x,-1.5),color:PAL.b}],ymin:0,ymax:1.1}]});
  }

  /* ---- lignes de champ : courbes de niveau du potentiel vecteur A_z ---- */
  function field(x,y){let bx=B0,by=0,A=B0*y;wires.forEach(([wx,wy,s])=>{const dx=x-wx,dy=y-wy,r2=dx*dx+dy*dy+1e-9;bx+=-s*dy/r2;by+=s*dx/r2;A+=-s*0.5*Math.log(r2);});return {bx,by,A};}
  function dLignes(c,W,H){
    outv('bsB0',nfr(B0,2)+' μ₀I/(2π·u)');
    const sc=Math.min(W,H)/7.5,cx=W/2,cy=H/2;
    const fwd=(x,y)=>[cx+x*sc,cy-y*sc],inv=(px,py)=>[(px-cx)/sc,(cy-py)/sc];
    if(!cache||cache.W!==W||cache.H!==H){
      const st=5,nx=Math.ceil(W/st)+1,ny=Math.ceil(H/st)+1,A=new Float32Array(nx*ny),Bm=new Float32Array(nx*ny);
      for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const p=inv(i*st,j*st),f=field(p[0],p[1]);let a=f.A;
        wires.forEach(w=>{const d=Math.hypot(p[0]-w[0],p[1]-w[1]);if(d<0.12)a+=w[2]*Math.log(d/0.12);});
        A[j*nx+i]=a;Bm[j*nx+i]=Math.hypot(f.bx,f.by);}
      cache={W,H,st,nx,ny,A,Bm,fwd,inv};
      // niveaux
      const dA=0.42,segs=[];let lo=Infinity,hi=-Infinity;for(const v of A){if(v<lo)lo=v;if(v>hi)hi=v;}
      for(let L=Math.ceil(lo/dA)*dA+dA*0.37;L<hi;L+=dA){for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
        const a=A[j*nx+i],b=A[j*nx+i+1],d=A[(j+1)*nx+i],e=A[(j+1)*nx+i+1],pts=[];
        const X0=i*st,Y0=j*st,ed=(v1,v2,x1,y1,x2,y2)=>{if((v1<L)!==(v2<L)){const t=(L-v1)/(v2-v1);pts.push([x1+(x2-x1)*t,y1+(y2-y1)*t]);}};
        ed(a,b,X0,Y0,X0+st,Y0);ed(b,e,X0+st,Y0,X0+st,Y0+st);ed(d,e,X0,Y0+st,X0+st,Y0+st);ed(a,d,X0,Y0,X0,Y0+st);
        if(pts.length>=2)segs.push(pts[0],pts[1]);if(pts.length===4)segs.push(pts[2],pts[3]);}}
      cache.segs=segs;
      // points où B = 0
      const med=[...Bm].sort((x,y)=>x-y)[Bm.length>>1],zs=[];
      for(let j=2;j<ny-2;j++)for(let i=2;i<nx-2;i++){const v=Bm[j*nx+i];if(v>0.07*med)continue;let mn=true;
        for(let dj=-2;dj<=2&&mn;dj++)for(let di=-2;di<=2;di++){if((di||dj)&&Bm[(j+dj)*nx+i+di]<v){mn=false;break;}}
        if(!mn)continue;let p=inv(i*st,j*st);
        for(let it=0;it<30;it++){const f=field(p[0],p[1]),h=1e-4,fx=field(p[0]+h,p[1]),fy=field(p[0],p[1]+h);
          const a11=(fx.bx-f.bx)/h,a12=(fy.bx-f.bx)/h,a21=(fx.by-f.by)/h,a22=(fy.by-f.by)/h,det=a11*a22-a12*a21;if(Math.abs(det)<1e-12)break;
          p=[p[0]-(a22*f.bx-a12*f.by)/det,p[1]-(-a21*f.bx+a11*f.by)/det];}
        const f=field(p[0],p[1]);if(Math.hypot(f.bx,f.by)<1e-3&&!wires.some(w=>Math.hypot(p[0]-w[0],p[1]-w[1])<0.2)&&!zs.some(z=>Math.hypot(z[0]-p[0],z[1]-p[1])<0.2))zs.push(p);}
      cache.zeros=zs;
      const sep=[];zs.forEach(z=>{const L=field(z[0],z[1]).A;for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
        const a=A[j*nx+i],b=A[j*nx+i+1],d=A[(j+1)*nx+i],e=A[(j+1)*nx+i+1],pts=[],X0=i*st,Y0=j*st;
        const ed=(v1,v2,x1,y1,x2,y2)=>{if((v1<L)!==(v2<L)){const t=(L-v1)/(v2-v1);pts.push([x1+(x2-x1)*t,y1+(y2-y1)*t]);}};
        ed(a,b,X0,Y0,X0+st,Y0);ed(b,e,X0+st,Y0,X0+st,Y0+st);ed(d,e,X0,Y0+st,X0+st,Y0+st);ed(a,d,X0,Y0,X0,Y0+st);
        if(pts.length>=2)sep.push(pts[0],pts[1]);if(pts.length===4)sep.push(pts[2],pts[3]);}});
      cache.sep=sep;
    }
    const {segs,zeros,sep}=cache;
    c.strokeStyle=alpha(PAL.gauss,0.95);c.lineWidth=2.2;c.beginPath();for(let i=0;i<sep.length;i+=2){c.moveTo(sep[i][0],sep[i][1]);c.lineTo(sep[i+1][0],sep[i+1][1]);}c.stroke();
    c.strokeStyle=alpha(PAL.b,0.85);c.lineWidth=1.3;c.beginPath();for(let i=0;i<segs.length;i+=2){c.moveTo(segs[i][0],segs[i][1]);c.lineTo(segs[i+1][0],segs[i+1][1]);}c.stroke();
    for(let i=0;i<segs.length;i+=2*37){const mx=(segs[i][0]+segs[i+1][0])/2,my=(segs[i][1]+segs[i+1][1])/2,p=inv(mx,my),f=field(p[0],p[1]),n=Math.hypot(f.bx,f.by);if(n<1e-6)continue;
      const ux=f.bx/n,uy=-f.by/n;c.fillStyle=PAL.b;c.beginPath();c.moveTo(mx+ux*5,my+uy*5);c.lineTo(mx-ux*4-uy*4,my-uy*4+ux*4);c.lineTo(mx-ux*4+uy*4,my-uy*4-ux*4);c.closePath();c.fill();}
    zeros.forEach(z=>{const p=fwd(z[0],z[1]);c.strokeStyle=PAL.gauss;c.lineWidth=2.5;c.beginPath();c.arc(p[0],p[1],8,0,2*PI);c.stroke();label(c,'B = 0',p[0]+12,p[1]-12,PAL.gauss,{s:12});});
    if(B0>0&&lpre==='d'&&wires.length===1){const r0=1/B0,p=fwd(wires[0][0],wires[0][1]);c.save();c.setLineDash([3,4]);c.strokeStyle=alpha(PAL.gauss,0.7);c.beginPath();c.arc(p[0],p[1],r0*sc,0,2*PI);c.stroke();c.restore();}
    if(B0>0){arrow(c,W-90,H-18,W-30,H-18,PAL.b,2.4,9);label(c,'B₀',W-60,H-32,PAL.b,{al:'center',s:12});}
    wires.forEach(w=>{const p=fwd(w[0],w[1]);cur(c,p[0],p[1],11,w[2]>0,w[2]>0?PAL.pos:PAL.neg,PAL.surface);});
    const tot=wires.reduce((s,w)=>s+w[2],0);
    q('#bsStats').innerHTML=stats([['Fils',String(wires.length)],['Courant total',(tot>0?'+':tot<0?'−':'')+Math.abs(tot)+' I'],['Points où B = 0',String(zeros.length)]]);
    readout();
  }
  function readout(){const ro=q('#bsRead');if(!hover||!cache||mode!=='lignes'){ro.hidden=true;return;}
    const p=cache.inv(hover[0],hover[1]),f=field(p[0],p[1]),n=Math.hypot(f.bx,f.by);
    ro.innerHTML=`|B| = ${nfr(n,3)} μ₀I/(2π·u)<br>direction ${nfr(Math.atan2(f.by,f.bx)/DEGR,3)}°`;ro.hidden=false;}

  return {open(){if(!built)build();else draw();},redraw:()=>{cache=null;draw();}};
})();

}catch(e){console.error("[atelier] module biot",e);}
try{
/* ================= Théorème d'Ampère, zone par zone (cours 5 partie 5, TD5 ex. 5 à 8) ================= */
MODS.ampere=(()=>{
  const root=q('#p-ampere');
  let built=false,dist='coax',orient=1;
  const D={
    fil:{t:'Fil',src:'cours, §7',ctr:()=>sl('amR','Rayon du contour r',0.2,6,0.01,2)},
    cyl:{t:'Cylindre plein',src:'TD5 ex. 6',ctr:()=>sl('amA','Rayon R',0.5,5,0.1,2)+sl('amR','Rayon du contour r',0.05,6,0.01,1.2)},
    coax:{t:'Câble coaxial',src:'TD5 ex. 7',ctr:()=>sl('amR1','Âme R₁',0.3,3,0.05,1)+sl('amR2','Gaine, rayon intérieur R₂',0.5,5,0.05,2.2)+sl('amR3','Gaine, rayon extérieur R₃',0.6,6,0.05,3)+sl('amR','Rayon du contour r',0.05,6,0.01,1.6)},
    sol:{t:'Solénoïde',src:'TD5 ex. 5',ctr:()=>sl('amA','Rayon R',1,5,0.1,2)+sl('amn','Spires par mètre n',100,5000,100,1000)+sl('amY1','Côté intérieur du rectangle (y₁ / R)',0,2.2,0.01,0.4)+sl('amY2','Côté extérieur (y₂ / R)',0.1,2.6,0.01,1.6)+sl('amL','Longueur L du rectangle',1,8,0.1,4)},
    tore:{t:'Tore',src:'TD5 ex. 8',ctr:()=>sl('amA','Rayon moyen R₀',2,5,0.1,3.5)+sl('ama','Largeur a',0.4,3,0.05,1.6)+sl('amN','Nombre de spires N',4,400,2,48)+sl('amR','Rayon du contour r',0.2,6,0.01,3.2)}
  };
  function build(){
    built=true;
    root.innerHTML=`
    <div class="simbar"><div class="simbar-main"><p class="eyebrow">Cours 5, partie 5 · TD5 ex. 5 à 8</p><h2 class="mt">Le théorème d'Ampère, zone par zone</h2>
      <p class="note">Le « Gauss du champ magnétique » : on fait le tour d'une courbe fermée et on compte les courants qui la traversent.</p></div>
      ${seg('amD',Object.entries(D).map(([k,v])=>[k,v.t]),dist)}</div>
    <div class="grid"><div class="stage">
      <div class="vp"><canvas id="amCv"></canvas><div class="hint" id="amHint"></div></div>
      <div class="legend" id="amLeg"></div>
      <div class="plotwrap"><canvas id="amPlot" class="pl1"></canvas></div>
    </div><div class="panel">
      <div class="card"><p class="eyebrow" id="amSrc"></p><div class="ctrls" id="amCtrls"></div>
        <div class="ctrls" style="margin-top:10px">${sl('amI','Intensité I',0.5,20,0.5,5)}<div class="ctl"><span class="cl">Sens de parcours du contour</span>${seg('amO',[['1','sens +'],['-1','sens −']],'1')}</div></div>
        <div id="amStats" style="margin-top:12px"></div></div>
      <div class="card"><h3>La méthode</h3><ol class="method" id="amSteps"></ol></div>
      <div class="card"><h3>Région par région</h3><div class="tablewrap"><table class="regions" id="amRows"></table></div><p class="note" id="amNote" style="margin:10px 0 0"></p></div>
    </div></div>`;
    bindSeg(root,'amD',k=>{dist=k;setup();});bindSeg(root,'amO',k=>{orient=+k;draw();});
    q('#amI').oninput=draw;
    const cv=q('#amCv');
    dragger(cv,()=>dist!=='sol',(x,y)=>{if(!geo)return;const r=Math.hypot(x-geo.cx,y-geo.cy)/geo.k;const s=q('#amR');s.value=clampN(r,+s.min,+s.max);draw();});
    setup();onVisible(cv,draw);onVisible(q('#amPlot'),draw);
  }
  let geo=null;
  function setup(){q('#amSrc').textContent=D[dist].src;q('#amCtrls').innerHTML=D[dist].ctr();qa('#amCtrls input').forEach(i=>i.oninput=draw);
    q('#amHint').textContent=dist==='sol'?'coupe dans un plan qui contient l\u2019axe':'vue de dessus · fais glisser le contour';
    q('#amLeg').innerHTML=`<span><i class="sw pos"></i>⊙ courant vers toi (+e<sub>z</sub>)</span><span><i class="sw neg"></i>⊗ courant vers l'écran</span><span><i class="sw g"></i>contour d'Ampère</span><span><i class="sw b"></i>B le long du contour</span>`;
    draw();}

  // I_enl (en I, compté positivement pour +e_z, contour parcouru selon +e_θ) et B_θ(r) en T
  function model(I){
    const g={};
    if(dist==='fil'){g.rmax=6;g.Ien=r=>1;g.B=r=>MU0*I/(2*PI*r/100);g.zones=[{a:0,b:99,n:'r > 0',ie:'I',B:'\\frac{\\mu_0 I}{2\\pi r}'}];g.bds=[];}
    if(dist==='cyl'){const R=val('amA');g.rmax=Math.min(8,R*2.4);g.Ien=r=>r<R?r*r/(R*R):1;g.B=r=>MU0*I*g.Ien(r)/(2*PI*r/100);
      g.zones=[{a:0,b:R,n:'r < R',ie:'I\\,\\frac{r^2}{R^2}',B:'\\frac{\\mu_0 I\\,r}{2\\pi R^2}'},{a:R,b:99,n:'r > R',ie:'I',B:'\\frac{\\mu_0 I}{2\\pi r}'}];g.bds=[{x:R,t:'R'}];}
    if(dist==='coax'){let R1=val('amR1'),R2=val('amR2'),R3=val('amR3');if(R2<R1+0.1){R2=R1+0.1;q('#amR2').value=R2;}if(R3<R2+0.1){R3=R2+0.1;q('#amR3').value=R3;}
      g.rmax=R3*1.6;g.R=[R1,R2,R3];
      g.Ien=r=>r<R1?r*r/(R1*R1):r<R2?1:r<R3?(R3*R3-r*r)/(R3*R3-R2*R2):0;g.B=r=>MU0*I*g.Ien(r)/(2*PI*r/100);
      g.zones=[{a:0,b:R1,n:'r < R₁',ie:'I\\,\\frac{r^2}{R_1^2}',B:'\\frac{\\mu_0 I\\,r}{2\\pi R_1^2}'},{a:R1,b:R2,n:'R₁ < r < R₂',ie:'I',B:'\\frac{\\mu_0 I}{2\\pi r}'},
        {a:R2,b:R3,n:'R₂ < r < R₃',ie:'I\\,\\frac{R_3^2 - r^2}{R_3^2 - R_2^2}',B:'\\frac{\\mu_0 I}{2\\pi r}\\,\\frac{R_3^2 - r^2}{R_3^2 - R_2^2}'},{a:R3,b:99,n:'r > R₃',ie:'I - I = 0',B:'0'}];
      g.bds=[{x:R1,t:'R₁'},{x:R2,t:'R₂'},{x:R3,t:'R₃'}];}
    if(dist==='tore'){const R0=val('amA'),a=val('ama'),N=val('amN'),ri=R0-a/2,ro=R0+a/2;g.rmax=ro*1.4;g.R=[ri,ro];g.N=N;
      g.Ien=r=>r<ri?0:r<ro?-N:0;g.B=r=>MU0*I*g.Ien(r)/(2*PI*r/100);
      g.zones=[{a:0,b:ri,n:'dans le trou',ie:'0',B:'0'},{a:ri,b:ro,n:'dans le tore',ie:'-N I',B:'-\\frac{\\mu_0 N I}{2\\pi r}'},{a:ro,b:99,n:'dehors',ie:'-NI + NI = 0',B:'0'}];
      g.bds=[{x:ri,t:'R₀ − a/2'},{x:ro,t:'R₀ + a/2'}];}
    return g;
  }

  function draw(){
    if(!built||root.hidden)return;readPal();const cv=q('#amCv');if(!cv||cv.offsetParent===null)return;
    const {c,W,H}=fit(cv),I=val('amI');outv('amI',nfr(I,3)+' A');
    if(dist==='sol'){drawSol(c,W,H,I);return;}
    const g=model(I),rs=q('#amR');rs.max=g.rmax;if(+rs.value>g.rmax)rs.value=g.rmax;const r=val('amR');outv('amR',nfr(r,3)+' cm');
    ['amA','amR1','amR2','amR3','ama'].forEach(i=>{if(q('#'+i))outv(i,nfr(val(i),3)+' cm');});if(q('#amN'))outv('amN',String(val('amN')));
    const cx=W/2,cy=H/2,k=Math.min(W,H)*0.47/g.rmax;geo={cx,cy,k};
    const drawCur=(bright)=>{c.globalAlpha=bright?1:0.3;
      if(dist==='fil')cur(c,cx,cy,9,true,PAL.pos,PAL.surface);
      if(dist==='cyl'){const R=val('amA');c.fillStyle=alpha(PAL.pos,0.18);c.beginPath();c.arc(cx,cy,R*k,0,2*PI);c.fill();dotsIn(c,cx,cy,0,R*k,true);}
      if(dist==='coax'){const [R1,R2,R3]=g.R;c.fillStyle=alpha(PAL.pos,0.18);c.beginPath();c.arc(cx,cy,R1*k,0,2*PI);c.fill();dotsIn(c,cx,cy,0,R1*k,true);
        c.fillStyle=alpha(PAL.neg,0.18);c.beginPath();c.arc(cx,cy,R3*k,0,2*PI);c.arc(cx,cy,R2*k,0,2*PI,true);c.fill();dotsIn(c,cx,cy,R2*k,R3*k,false);}
      if(dist==='tore'){const [ri,ro]=g.R,n=Math.min(g.N,40);c.fillStyle=alpha(PAL.b,0.1);c.beginPath();c.arc(cx,cy,ro*k,0,2*PI);c.arc(cx,cy,ri*k,0,2*PI,true);c.fill();
        for(let i=0;i<n;i++){const t=i/n*2*PI;cur(c,cx+ri*k*Math.cos(t),cy+ri*k*Math.sin(t),5,false,PAL.neg,PAL.surface);cur(c,cx+ro*k*Math.cos(t),cy+ro*k*Math.sin(t),5,true,PAL.pos,PAL.surface);}}
      c.globalAlpha=1;};
    drawCur(false);c.save();c.beginPath();c.arc(cx,cy,r*k,0,2*PI);c.clip();drawCur(true);c.restore();
    // contour
    c.strokeStyle=PAL.gauss;c.lineWidth=2.6;c.beginPath();c.arc(cx,cy,r*k,0,2*PI);c.stroke();
    for(let i=0;i<4;i++){const t=i/4*2*PI+PI/4,x=cx+r*k*Math.cos(t),y=cy-r*k*Math.sin(t),tx=-Math.sin(t)*orient,ty=-Math.cos(t)*orient;
      c.fillStyle=PAL.gauss;c.beginPath();c.moveTo(x+tx*9,y+ty*9);c.lineTo(x-tx*6-ty*6,y-ty*6+tx*6);c.lineTo(x-tx*6+ty*6,y-ty*6-tx*6);c.closePath();c.fill();}
    // B tangent
    const Bv=g.B(r),Bmax=Math.max(...[...Array(114)].map((_,i)=>Math.abs(g.B((i+6.5)/120*g.rmax)))),Lb=Math.min(W,H)*0.11*Math.abs(Bv)/(Bmax||1);
    if(Lb>3)for(let i=0;i<8;i++){const t=i/8*2*PI,x=cx+r*k*Math.cos(t),y=cy-r*k*Math.sin(t),s=Math.sign(Bv),tx=-Math.sin(t)*s,ty=-Math.cos(t)*s;arrow(c,x,y,x+tx*Lb,y+ty*Lb,PAL.b,2.2,8);}
    label(c,'C',cx+r*k*0.72+8,cy-r*k*0.72-8,PAL.gauss);
    const Ie=g.Ien(r)*I*orient,Bp=g.B(r)*orient;
    q('#amStats').innerHTML=stats([['I enlacé',si(Ie,'A')],['Circulation μ₀I<sub>enl</sub>',si(MU0*Ie,'T·m')],['B le long du contour',si(Bp,'T')],['B<sub>θ</sub>(r)',si(g.B(r),'T')],['Zone',g.zones.find(z=>r>=z.a&&r<z.b)?.n||'—']]);
    steps(g,r,I);
    plot(q('#amPlot'),{x0:0,x1:g.rmax,xlabel:'r (cm)',marker:r,vlines:g.bds,zones:g.zones.map(z=>({a:z.a,b:Math.min(z.b,99),on:r>=z.a&&r<z.b})),
      panels:[{label:'B_θ(r) en T',series:[{f:x=>g.B(x),color:PAL.b}],clip:dist==='fil'?MU0*I/(2*PI*0.004):undefined}]});
  }
  function dotsIn(c,cx,cy,r0,r1,out){const st=13;for(let x=-r1;x<=r1;x+=st)for(let y=-r1;y<=r1;y+=st){const d=Math.hypot(x,y);if(d<r1-4&&d>r0+4)cur(c,cx+x,cy+y,3.6,out,out?PAL.pos:PAL.neg);}}

  function steps(g,r,I){
    const z=g.zones.find(x=>r>=x.a&&r<x.b)||g.zones[0];
    const form=dist==='sol'?'B = B(r) e<sub>z</sub>':'B = B(r) e<sub>θ</sub>';
    const sym={fil:'Le plan (M, e<sub>r</sub>, e<sub>z</sub>) contient le fil : symétrie, B lui est perpendiculaire. Invariances en θ et z.',
      cyl:'Mêmes plans que le fil ; le courant est volumique, donc B est défini partout, même dans le cylindre.',
      coax:'Mêmes symétries que le fil. Courants volumiques : B est continu en R₁, R₂ et R₃.',
      tore:'Chaque spire est dans un plan (M, e<sub>r</sub>, e<sub>z</sub>) : c\u2019est un plan de symétrie, B lui est perpendiculaire. Invariance par rotation (spires nombreuses).',
      sol:'Le plan (M, e<sub>r</sub>, e<sub>θ</sub>) est parallèle aux spires : symétrie, B selon e<sub>z</sub>. Invariances en θ et z.'}[dist];
    const o=orient>0?'+':'−';
    if(dist==='sol'){q('#amSteps').innerHTML=`<li><h4>Forme de B</h4><p>${sym}</p><p class="concl">${form}</p></li>
      <li><h4>Le contour</h4><p>Un rectangle dans un plan qui contient l'axe. Sur les côtés radiaux, B ⊥ dl : ils ne comptent pas.</p></li>
      <li><h4>La circulation</h4>${TD('\\oint \\vec{B}\\cdot\\vec{dl} = \\big[B(y_1) - B(y_2)\\big]\\,L')}</li>
      <li><h4>Le courant enlacé</h4><p>Les spires qui traversent le rectangle, comptées avec le tire-bouchon.</p></li>
      <li><h4>Conclure</h4>${TD('\\vec{B} = \\mu_0\\,n\\,I\\,\\vec{e}_z \\ \\text{dedans} \\qquad \\vec{B} = \\vec{0}\\ \\text{dehors}')}</li>`;return;}
    q('#amSteps').innerHTML=`<li><h4>Forme de B</h4><p>${sym}</p><p class="concl">${form}</p></li>
      <li><h4>Le contour</h4><p>Un cercle d'axe Oz de rayon r, parcouru dans le sens ${o}e<sub>θ</sub>. B y est tangent et de norme constante.</p></li>
      <li><h4>La circulation</h4>${TD(`\\oint \\vec{B}\\cdot\\vec{dl} = ${orient>0?'':'-'}B_\\theta(r)\\times 2\\pi r`)}</li>
      <li><h4>Le courant enlacé</h4><p>Le tire-bouchon tourné dans le sens de parcours donne le sens positif : ${orient>0?'+e<sub>z</sub> (⊙ compte +)':'−e<sub>z</sub> (⊗ compte +)'}. Dans la zone <b>${z.n}</b> :</p>${TD(`I_{\\text{enl}} = ${orient>0?'':'-\\left('}${z.ie}${orient>0?'':'\\right)'}`)}</li>
      <li><h4>Conclure</h4>${TD(`B_\\theta(r) = ${z.B}`)}<p class="note">Change le sens de parcours : la circulation et I<sub>enl</sub> changent de signe ensemble, B<sub>θ</sub> ne bouge pas.</p></li>`;
    q('#amRows').innerHTML='<tr><th>Zone</th><th>I<sub>enl</sub> (sens +)</th><th>B<sub>θ</sub>(r)</th></tr>'+g.zones.map(x=>`<tr class="${x===z?'on':''}"><td>${x.n}</td><td>${T(x.ie)}</td><td>${T(x.B)}</td></tr>`).join('');
    q('#amNote').innerHTML={fil:'Le cours retrouve μ₀I/(2πr) sans intégrale.',cyl:'Les deux formules donnent μ₀I/(2πR) en r = R : B est continu. Dehors, le cylindre se comporte comme un fil.',
      coax:'<b>Le piège :</b> oublier le signe moins du courant de retour, ou compter toute la gaine dès que r dépasse R₂. Dehors, B = 0 : c\u2019est l\u2019intérêt du câble coaxial.',
      tore:'Dans le tore, seuls les N brins intérieurs traversent le disque du contour. Dehors, les brins intérieurs et extérieurs se compensent. Le signe moins vient du sens des brins intérieurs (⊗) ; ce qu\u2019il faut retenir : B = μ₀NI/(2πr) dans le tore, 0 ailleurs.'}[dist];
  }

  function drawSol(c,W,H,I){
    const R=val('amA'),n=val('amn');let y1=val('amY1'),y2=val('amY2');if(y2<y1+0.08){y2=y1+0.08;q('#amY2').value=y2;}
    const L=val('amL');outv('amA',nfr(R,3)+' cm');outv('amn',nfr(n,4)+' m⁻¹');outv('amY1',nfr(y1,3));outv('amY2',nfr(y2,3));outv('amL',nfr(L,3)+' cm');
    const cy=H*0.5,k=Math.min(H*0.17,W*0.12),x0=W*0.06,x1=W*0.94,Rp=k; // R en pixels = k
    c.fillStyle=alpha(PAL.b,0.1);c.fillRect(x0,cy-Rp,x1-x0,2*Rp);
    c.save();c.setLineDash([4,5]);c.strokeStyle=PAL.muted;c.beginPath();c.moveTo(x0,cy);c.lineTo(x1,cy);c.stroke();c.restore();label(c,'axe',x1-4,cy+14,PAL.muted,{al:'right',s:12});
    const sp=14,ns=Math.floor((x1-x0)/sp);
    const ra=W*0.32,rb=ra+L/R*Rp,ya=cy-y1*Rp,yb=cy-y2*Rp;
    for(let i=0;i<ns;i++){const x=x0+sp/2+i*sp,inR=x>=ra&&x<=rb&&y1<1&&y2>1;c.globalAlpha=inR?1:0.45;cur(c,x,cy-Rp,5,true,PAL.pos,PAL.surface);c.globalAlpha=0.45;cur(c,x,cy+Rp,5,false,PAL.neg,PAL.surface);c.globalAlpha=1;}
    for(let i=0;i<5;i++)arrow(c,W*0.08+i*W*0.17,cy+Rp*0.45,W*0.08+i*W*0.17+W*0.09,cy+Rp*0.45,PAL.b,2.2,9);
    label(c,'B = μ₀nI',W*0.14,cy-Rp*0.4,PAL.b,{s:12});label(c,'B = 0',W*0.12,cy-Rp*1.6,PAL.b,{s:12});
    // rectangle
    c.strokeStyle=PAL.gauss;c.lineWidth=2.6;c.strokeRect(ra,yb,rb-ra,ya-yb);
    const o=orient,mid=(ra+rb)/2;
    [[mid,ya,o],[mid,yb,-o]].forEach(([x,y,s])=>{c.fillStyle=PAL.gauss;c.beginPath();c.moveTo(x+s*9,y);c.lineTo(x-s*6,y-6);c.lineTo(x-s*6,y+6);c.closePath();c.fill();});
    label(c,'y₁',ra-8,ya,PAL.gauss,{al:'right',s:12});label(c,'y₂',ra-8,yb,PAL.gauss,{al:'right',s:12});label(c,'L',mid,yb-12,PAL.gauss,{al:'center',s:12});
    const Bin=MU0*n*I,Bf=y=>Math.abs(y)<1?Bin:0,enc=(y1<1&&y2>1)?n*(L/100)*I*o:0,circ=(Bf(y1)-Bf(y2))*(L/100)*o;
    q('#amStats').innerHTML=stats([['Spires enlacées',(y1<1&&y2>1)?nfr(n*L/100,3):'0'],['I enlacé',si(enc,'A')],['Circulation',si(circ,'T·m')],['μ₀ I<sub>enl</sub>',si(MU0*enc,'T·m')],['B dedans μ₀nI',si(Bin,'T')]]);
    const zone=y2<1?0:y1>1?2:1;
    g2rows(zone);steps({zones:[]},0,I);
    plot(q('#amPlot'),{x0:0,x1:2.6,xlabel:'distance à l\u2019axe / R',vlines:[{x:1,t:'R'}],zones:[{a:y1,b:y2,on:true}],
      panels:[{label:'B_z en T',series:[{f:y=>y<1?Bin:0,color:PAL.b}],ymin:0,ymax:Bin*1.2}]});
  }
  function g2rows(zone){
    q('#amRows').innerHTML='<tr><th>Le rectangle</th><th>I<sub>enl</sub></th><th>Ce qu\u2019on en tire</th></tr>'+[
      ['deux côtés dedans','0','B(y₁) = B(y₂) : B uniforme dedans'],['un côté dedans, un dehors','± nLI','B<sub>int</sub> L = μ₀nLI'],['deux côtés dehors','0','B constant dehors, et nul très loin : B = 0']]
      .map((x,i)=>`<tr class="${i===zone?'on':''}"><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join('');
    q('#amNote').innerHTML='Avec le rectangle parcouru dans le sens + (côté intérieur selon +e<sub>z</sub>), les spires ⊙ du haut comptent positivement. Le champ est uniforme dedans : il ne dépend pas de y₁.';
  }
  return {open(){if(!built)build();else draw();},redraw:draw};
})();

}catch(e){console.error("[atelier] module ampere",e);}
try{
/* ================= Effet Hall et force de Lorentz (cours 5 parties 1 et 7, TD5 ex. 9) ================= */
MODS.hall=(()=>{
  const root=q('#p-hall');
  let built=false,mode='hall',carr='N',play=true,eH=0,parts=[],trail=[],lz={x:0,y:0,vx:1,vy:0};
  const MAT={insb:{t:'InSb du TD5 (C_H = 385·10⁻⁶ m³/C)',n:1/(QE*385e-6)},si:{t:'Silicium dopé (n = 10²¹ m⁻³)',n:1e21},cu:{t:'Cuivre (n = 8,5·10²⁸ m⁻³)',n:8.5e28}};
  const IMAX=0.2,BMAX=1;
  for(let i=0;i<70;i++)parts.push({u:Math.random(),w:Math.random()*1.8-0.9});

  function build(){
    built=true;
    root.innerHTML=`
    <div class="simbar"><div class="simbar-main"><p class="eyebrow">Cours 5, parties 1 et 7 · TD5 ex. 9</p><h2 class="mt">Effet Hall et force de Lorentz</h2>
      <p class="note">La force magnétique pousse les porteurs sur une face ; les charges accumulées créent un champ qui finit par la compenser.</p></div>
      ${seg('hlMode',[['hall','Effet Hall (ex. 9)'],['lor','Trajectoire d’une charge']],mode)}</div>
    <div class="grid"><div class="stage">
      <div class="vp"><canvas id="hlCv"></canvas></div>
      <div class="legend" id="hlLeg"></div>
    </div><div class="panel"><div class="card"><div class="ctrls" id="hlCtrls"></div><div class="btnrow" style="margin-top:10px"><button class="btn" type="button" id="hlPlay">Pause</button><button class="btn" type="button" id="hlReset">Recommencer</button></div><div id="hlStats" style="margin-top:12px"></div></div><div class="panel" id="hlPanel"></div></div></div>`;
    bindSeg(root,'hlMode',k=>{mode=k;setup();});
    q('#hlPlay').onclick=()=>{play=!play;q('#hlPlay').textContent=play?'Pause':'Lecture';};
    q('#hlReset').onclick=reset;
    setup();onVisible(q('#hlCv'),draw);
    let last=performance.now();
    const tick=now=>{requestAnimationFrame(tick);const dt=Math.min(0.04,(now-last)/1000);last=now;if(root.hidden||!play)return;step(dt);draw();};
    requestAnimationFrame(tick);
  }
  function reset(){eH=0;trail=[];const vn=mode==='lor'&&q('#hlv')?clampN(val('hlv')/2e6,0.25,2.5):1;lz={x:-1.6,y:0,vx:vn,vy:0};play=true;q('#hlPlay').textContent='Pause';draw();}

  function setup(){
    const C=q('#hlCtrls'),P=q('#hlPanel'),L=q('#hlLeg');
    if(mode==='hall'){
      C.innerHTML=`<div class="ctl full"><span class="cl">Porteurs de charge</span>${seg('hlC',[['N','électrons (type N)'],['P','trous (type P)']],carr)}</div>
        <label class="ctl"><span class="cl">Matériau</span><select id="hlMat">${Object.entries(MAT).map(([k,m])=>`<option value="${k}">${m.t}</option>`).join('')}</select></label>`+
        sl('hlI','Intensité I',0,0.2,0.005,0.1)+sl('hlB','Champ B (selon e<sub>z</sub>)',-1,1,0.05,1)+sl('hlh','Hauteur h',0.05,1,0.01,0.3)+sl('hlb','Largeur b',1,10,0.1,4);
      bindSeg(root,'hlC',k=>{carr=k;eH=0;});qa('#hlCtrls input,#hlCtrls select').forEach(i=>i.oninput=draw);
      L.innerHTML=`<span><i class="sw pos"></i>face chargée +</span><span><i class="sw neg"></i>face chargée −</span><span><i class="sw AS"></i>force magnétique</span><span><i class="sw S"></i>force électrique</span><span><i class="sw b"></i>B</span>`;
      P.innerHTML=`<div class="card"><h3>TD5 exercice 9, dans l'ordre</h3><ol class="steps">
        <li><b>Vitesse des porteurs.</b> j = nqv. Pour des électrons, q = −e : ils avancent <b>à contre-courant</b>.${TD('\\vec{v} = \\frac{\\vec{j}}{n\\,q}')}</li>
        <li><b>La force magnétique</b> les pousse vers la face 1′ (y = −b/2) :${TD('\\vec{F}_m = q\\,\\vec{v}\\wedge\\vec{B}')}</li>
        <li><b>Les charges s'accumulent</b> sur les faces et créent le champ de Hall E<sub>H</sub>, de la face + vers la face −. Il grandit tant que les porteurs sont déviés.</li>
        <li><b>Régime permanent :</b> la force électrique compense la force magnétique, les porteurs vont tout droit.${TD('q\\,\\vec{E}_H + q\\,\\vec{v}\\wedge\\vec{B} = \\vec{0} \\;\\Rightarrow\\; \\vec{E}_H = -\\vec{v}\\wedge\\vec{B}')}</li>
        <li><b>La tension de Hall</b>, avec j = I/(bh), pour des électrons :${TD('U_H = V(1) - V(1\') = \\frac{I\\,B}{n\\,e\\,h} = \\frac{C_H}{h}\\,I\\,B \\quad\\text{avec}\\quad C_H = \\frac{1}{n e}')}Avec des trous, U<sub>H</sub> change de signe.</li></ol></div>
        <div class="card"><h3>Ce que l'animation montre</h3><p>Passe des électrons aux trous : la force magnétique pousse <b>vers la même face</b> (v et q changent de signe tous les deux), mais cette face se charge avec l'autre signe. <b>Le signe de U<sub>H</sub> dit qui sont les porteurs.</b></p>
        <p>Passe au cuivre : n est 5 millions de fois plus grand, U<sub>H</sub> s'effondre. C'est pour ça que les capteurs de Hall sont des semi-conducteurs.</p>
        <p class="warn"><b>Le piège :</b> q = −e pour un électron, et v est opposée à j.</p></div>`;
    }else{
      C.innerHTML=`<div class="ctl"><span class="cl">Particule</span>${seg('hlQ',[['e','électron'],['p','proton']],'e')}</div>`+sl('hlv','Vitesse v',1e5,1e7,1e5,2e6)+sl('hlBl','Champ B (selon e<sub>z</sub>)',-50,50,0.5,10)+sl('hlE','Champ E (selon e<sub>y</sub>)',-1,1,0.05,0);
      bindSeg(root,'hlQ',()=>reset());qa('#hlCtrls input').forEach(i=>i.oninput=()=>{trail=[];const vn=clampN(val('hlv')/2e6,0.25,2.5),n0=Math.hypot(lz.vx,lz.vy)||1;lz.vx*=vn/n0;lz.vy*=vn/n0;draw();});
      L.innerHTML=`<span><i class="sw b"></i>B (⊙ vers toi, ⊗ vers l'écran)</span><span><i class="sw pos"></i>trajectoire</span><span><i class="sw AS"></i>force magnétique</span>`;
      P.innerHTML=`<div class="card"><h3>La force de Lorentz</h3>${TD('\\vec{f} = q\\left(\\vec{E} + \\vec{v}\\wedge\\vec{B}\\right)')}
        <p><b>E accélère et dévie.</b> <b>B courbe sans accélérer</b> : q v ∧ B est toujours perpendiculaire à v, sa puissance f · v est nulle, la force magnétique ne travaille pas. |v| reste constant (regarde la valeur affichée quand E = 0).</p></div>
        <div class="card"><h3>Le rayon du cercle</h3><p>Avec v ⊥ B, la force magnétique joue le rôle de force centripète :</p>${TD('m\\,\\frac{v^2}{R} = |q|\\,v\\,B \\;\\Rightarrow\\; R = \\frac{m\\,v}{|q|\\,B}')}
        <p>À vitesse égale, R est proportionnel à m/q : c'est le spectromètre de masse. Le cyclotron utilise la même rotation pour faire repasser la particule entre ses « dees ».</p>
        <p class="warn"><b>Le piège :</b> écrire q B ∧ v. Inverser l'ordre change le sens de rotation. Pour un électron, la force est opposée à v ∧ B.</p></div>
        <div class="card"><h3>Ajoute un champ E</h3><p>Avec E ⊥ B, la particule dérive à la vitesse E/B, dans la même direction quel que soit le signe de q. Ici E est en unités arbitraires : regarde la forme de la trajectoire.</p></div>`;
    }
    reset();
  }

  function step(dt){
    if(mode==='hall'){
      const I=val('hlI'),Bz=val('hlB'),sq=carr==='N'?-1:1,ii=I/IMAX,bb=Bz/BMAX;
      const eq=sq*ii*bb;eH+=(eq-eH)*Math.min(1,dt/0.9);
      const fm=-ii*bb,fe=sq*eH;
      parts.forEach(p=>{p.u+=sq*dt*0.22*ii*1.6;p.w+=dt*1.5*(fm+fe);
        if(p.u>1)p.u-=1;if(p.u<0)p.u+=1;if(Math.abs(p.w)>0.94){p.w=Math.random()*1.6-0.8;p.u=sq>0?0:1;}});
    }else{
      const s=q('#hlQ button[aria-pressed="true"]').dataset.k==='e'?-1:1,v=val('hlv'),Bm=val('hlBl'),vn=clampN(v/2e6,0.25,2.5);
      const Rs=Math.abs(Bm)>1e-6?Math.max(0.05,1.6*(v/2e6)/(Math.abs(Bm)/10)):Infinity,om=isFinite(Rs)?s*Math.sign(Bm)*vn/Rs:0,E=val('hlE')*0.8*s;
      const n=8,h=dt/n;for(let i=0;i<n;i++){lz.vy+=E*h/2;const th=-om*h,cs=Math.cos(th),sn=Math.sin(th),vx=lz.vx*cs-lz.vy*sn,vy=lz.vx*sn+lz.vy*cs;lz.vx=vx;lz.vy=vy+E*h/2;lz.x+=lz.vx*h;lz.y+=lz.vy*h;}
      trail.push([lz.x,lz.y]);if(trail.length>900)trail.shift();
      if(Math.abs(lz.x)>6||Math.abs(lz.y)>5){const vn=Math.hypot(lz.vx,lz.vy);lz={x:-1.6,y:0,vx:vn,vy:0};trail=[];}
    }
  }

  function draw(){
    if(!built||root.hidden)return;readPal();const cv=q('#hlCv');if(!cv||cv.offsetParent===null)return;
    const {c,W,H}=fit(cv);if(mode==='hall')dHall(c,W,H);else dLor(c,W,H);
  }
  function bgB(c,W,H,Bz,x0=0,y0=0,x1=W,y1=H){
    if(Math.abs(Bz)<1e-6)return;const st=46,r=3+5*Math.min(1,Math.abs(Bz));c.globalAlpha=0.32;
    for(let x=x0+st/2;x<x1;x+=st)for(let y=y0+st/2;y<y1;y+=st)cur(c,x,y,r,Bz>0,PAL.b);c.globalAlpha=1;
  }
  function dHall(c,W,H){
    const I=val('hlI'),Bz=val('hlB'),h=val('hlh')/1e3,b=val('hlb')/1e3,n=MAT[q('#hlMat').value].n,sq=carr==='N'?-1:1;
    outv('hlI',nfr(I*1e3,3)+' mA');outv('hlB',nfr(Bz,2)+' T');outv('hlh',nfr(h*1e3,3)+' mm');outv('hlb',nfr(b*1e3,3)+' mm');
    const x0=W*0.1,x1=W*0.78,y0=H*0.24,y1=H*0.8,ym=(y0+y1)/2;
    bgB(c,W,H,Bz);
    c.fillStyle=alpha(PAL.metal,0.35);c.fillRect(x0,y0,x1-x0,y1-y0);c.strokeStyle=PAL.metal;c.lineWidth=1.5;c.strokeRect(x0,y0,x1-x0,y1-y0);
    arrow(c,x0+10,y0-30,x0+120,y0-30,PAL.fg,2.6,10);label(c,'I, j',x0+130,y0-30,PAL.fg);
    label(c,'face 1 (y = +b/2)',x0,y0-10,PAL.muted,{s:12,bl:'bottom'});label(c,'face 1′ (y = −b/2)',x0,y1+12,PAL.muted,{s:12,bl:'top'});
    // charges de surface
    const nsg=Math.round(Math.abs(eH)*18),topPlus=eH<0;
    for(let k=0;k<nsg;k++){const x=x0+(k+0.5)*(x1-x0)/18;sign(c,x,y0+6,topPlus,topPlus?PAL.pos:PAL.neg,4);sign(c,x,y1-6,!topPlus,!topPlus?PAL.pos:PAL.neg,4);}
    // champ de Hall
    if(Math.abs(eH)>0.03)for(let k=0;k<4;k++){const x=x0+(k+0.6)*(x1-x0)/4,L=(y1-y0)*0.36*Math.abs(eH);arrow(c,x,ym-L*Math.sign(eH)*-1,x,ym+L*Math.sign(eH)*-1,alpha(PAL.e,0.7),2,8);}
    // porteurs
    const ps=p=>[x0+p.u*(x1-x0),ym-p.w*(y1-y0)/2];
    parts.forEach((p,i)=>{const [x,y]=ps(p);if(sq<0){c.fillStyle=PAL.neg;c.beginPath();c.arc(x,y,3.4,0,2*PI);c.fill();}else{c.strokeStyle=PAL.pos;c.lineWidth=1.6;c.beginPath();c.arc(x,y,3.6,0,2*PI);c.stroke();}});
    const ii=I/IMAX,bb=Bz/BMAX,fm=-ii*bb,fe=sq*eH,tp=parts[0],[tx,ty]=ps(tp);
    c.strokeStyle=PAL.fg;c.lineWidth=1.5;c.beginPath();c.arc(tx,ty,8,0,2*PI);c.stroke();
    const Lf=(y1-y0)*0.38;if(Math.abs(fm)>0.02)arrow(c,tx,ty,tx,ty-fm*Lf,PAL.pas,2.6,9);if(Math.abs(fe)>0.02)arrow(c,tx+5,ty,tx+5,ty-fe*Lf,PAL.ps,2.6,9);
    // voltmètre
    const K=IMAX*BMAX/(n*QE*b*h),EHy=eH*K,U=-EHy*b,Ueq=-(I/(n*sq*QE*b*h))*Bz*b;
    const vx=W*0.89,vy=ym;c.strokeStyle=PAL.fg;c.lineWidth=1.5;c.beginPath();c.moveTo(x1-30,y0);c.lineTo(x1-30,y0-14);c.lineTo(vx,y0-14);c.lineTo(vx,vy-26);c.moveTo(x1-30,y1);c.lineTo(x1-30,y1+14);c.lineTo(vx,y1+14);c.lineTo(vx,vy+26);c.stroke();
    c.fillStyle=PAL.surface;c.beginPath();c.arc(vx,vy,26,0,2*PI);c.fill();c.stroke();label(c,'V',vx,vy-8,PAL.fg,{al:'center',halo:PAL.surface});label(c,si(U,'V',3),vx,vy+9,PAL.fg,{al:'center',s:11,halo:PAL.surface});
    label(c,'1',x1-30,y0-24,PAL.fg,{al:'center',s:12});label(c,'1′',x1-30,y1+26,PAL.fg,{al:'center',s:12});
    const v=I/(n*QE*b*h),settled=Math.abs(eH-sq*ii*bb)<0.02;
    q('#hlStats').innerHTML=stats([['U_H = V(1) − V(1′)',si(U,'V')],['U_H à l’équilibre',si(Ueq,'V')],['Phase',settled?'régime permanent':'charges en route',settled?'okk':''],['Vitesse des porteurs',si(v,'m/s')],['E_H à l’équilibre',si(v*Math.abs(Bz),'V/m')],['n = 1/(e C_H)',nfr(n,3)+' m⁻³']]);
  }
  function dLor(c,W,H){
    const isE=q('#hlQ button[aria-pressed="true"]').dataset.k==='e',m=isE?9.109e-31:1.6726e-27,v=val('hlv'),B=val('hlBl')*1e-3,E=val('hlE');
    outv('hlv',si(v,'m/s'));outv('hlBl',nfr(B*1e3,3)+' mT');outv('hlE',nfr(E,2)+' (u. a.)');
    bgB(c,W,H,B);
    const sc=Math.min(W,H)/8,cx=W/2,cy=H/2,P=(x,y)=>[cx+x*sc,cy-y*sc];
    c.strokeStyle=alpha(isE?PAL.neg:PAL.pos,0.85);c.lineWidth=2;c.beginPath();trail.forEach((p,i)=>{const [x,y]=P(p[0],p[1]);i?c.lineTo(x,y):c.moveTo(x,y);});c.stroke();
    const [px,py]=P(lz.x,lz.y);c.fillStyle=isE?PAL.neg:PAL.pos;c.beginPath();c.arc(px,py,7,0,2*PI);c.fill();sign(c,px,py,!isE,PAL.surface,3.5);
    const vn=Math.hypot(lz.vx,lz.vy);arrow(c,px,py,px+lz.vx/vn*50,py-lz.vy/vn*50,PAL.fg,2.2,9);label(c,'v',px+lz.vx/vn*58,py-lz.vy/vn*58,PAL.fg,{al:'center'});
    const s=isE?-1:1,fx=s*lz.vy*Math.sign(B),fy=-s*lz.vx*Math.sign(B);if(Math.abs(B)>1e-9)arrow(c,px,py,px+fx/vn*40,py-fy/vn*40,PAL.pas,2.4,9);
    const R=Math.abs(B)>1e-9?m*v/(QE*Math.abs(B)):Infinity,Tp=Math.abs(B)>1e-9?2*PI*m/(QE*Math.abs(B)):Infinity;
    q('#hlStats').innerHTML=stats([['R = mv/(|q|B)',isFinite(R)?si(R,'m'):'∞ (ligne droite)'],['Période 2πm/(|q|B)',isFinite(Tp)?si(Tp,'s'):'—'],['|v| (u. a.)',nfr(vn,4)]]);
  }
  return {open(){if(!built)build();else draw();},redraw:draw};
})();

}catch(e){console.error("[atelier] module hall",e);}
/* --- branchement sur les onglets de l'Atelier --- */
window.EMOpen=t=>{const m=MODS[t];if(!m)return;readPal();try{m.open();}catch(e){console.error('[atelier]',t,e);}};
window.EMRedraw=()=>{readPal();Object.values(MODS).forEach(m=>{try{m.redraw();}catch(e){console.error(e);}});};

})();

"use strict";
/* ================= utilitaires ================= */
const $=(s,r=ROOT)=>r.querySelector(s);
const DEG=Math.PI/180, EPS0=8.8541878128e-12, K=1/(4*Math.PI*EPS0);
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const u=s=>`<span class="vec">u</span><sub>${s}</sub>`;
const Ev=`<span class="vec">E</span>`;
const e0='ε<sub>0</sub>';
const iL=(lo,hi,s='∫')=>`<span class="int">${s}<span class="lim"><sup>${hi}</sup><sub>${lo}</sub></span></span>`;
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
function sci(v,d=3){
  if(!isFinite(v)) return '—';
  if(v===0) return '0';
  const e=Math.floor(Math.log10(Math.abs(v)));
  if(e>=-2&&e<=3) return (+v.toPrecision(d)).toString().replace('.',',');
  const m=v/10**e;
  return `${(+m.toPrecision(d)).toString().replace('.',',')} × 10${String(e).split('').map(c=>SUP[c]).join('')}`;
}
const fx=(v,d=2)=>v.toFixed(d).replace('.',',');
function tokens(){
  const cs=getComputedStyle(HOST), g=n=>cs.getPropertyValue(n).trim();
  return {pos:g('--pos'),neg:g('--neg'),ps:g('--ps'),pas:g('--pas'),gauss:g('--gauss'),e:g('--efield'),fg:g('--fg'),muted:g('--muted'),scene:g('--scene'),line:g('--line'),c1:g('--c1'),c2:g('--c2'),c3:g('--c3'),surface:g('--surface')};
}
function el(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}

/* contrôles génériques : range / select / action */
function buildControls(host,prefix,defs,vals,onChange){
  host.innerHTML='';
  defs.forEach(d=>{
    if(vals[d.id]===undefined && d.type!=='action') vals[d.id]=d.def;
    if(d.type==='select'){
      const w=el('label','ctl'); w.append(el('span','cl',d.label));
      const s=document.createElement('select'); s.id=`${prefix}-${d.id}`;
      d.options.forEach(([v,l])=>s.add(new Option(l,v))); s.value=vals[d.id];
      s.onchange=()=>{vals[d.id]=s.value;onChange(d.id);};
      w.append(s); host.append(w);
    } else if(d.type==='action'){
      const b=el('button','btn',d.label); b.type='button'; b.id=`${prefix}-${d.id}`;
      b.onclick=()=>{d.run(vals);onChange(d.id,true);}; host.append(b);
    } else {
      const w=el('label','ctl'); const top=el('span','top');
      const out=el('output'); top.append(el('span','cl',d.label),out); w.append(top);
      const i=document.createElement('input'); i.type='range'; i.id=`${prefix}-${d.id}`;
      i.min=d.min;i.max=d.max;i.step=d.step;i.value=vals[d.id];
      const show=()=>{out.innerHTML=(d.fmt?d.fmt(+i.value):fx(+i.value,d.step<1?(d.step<0.1?2:1):0))+(d.unit?` <span class="cl">${d.unit}</span>`:'');};
      i.oninput=()=>{vals[d.id]=+i.value;show();onChange(d.id);};
      show(); w.append(i); host.append(w);
    }
  });
}

/* ================= moteur 3D ================= */
class View3D{
  constructor(host,opts={}){
    this.host=host;
    this.renderer=new THREE.WebGLRenderer({antialias:true});
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    host.prepend(this.renderer.domElement);
    this.labelLayer=el('div','labels'); host.append(this.labelLayer);
    this.scene=new THREE.Scene();
    this.camera=new THREE.PerspectiveCamera(38,4/3,0.05,300);
    this.camera.up.set(0,0,1);
    this.az=opts.az??0.75; this.el=opts.el??0.42; this.dist=opts.dist??15;
    this.target=new THREE.Vector3();
    this.layers={};
    this.scene.add(new THREE.AmbientLight(0xffffff,0.72));
    const dl=new THREE.DirectionalLight(0xffffff,0.55); dl.position.set(6,-7,10); this.scene.add(dl);
    this.dirty=true; this.ray=new THREE.Raycaster();
    this.controls();
    new ResizeObserver(()=>this.resize()).observe(host);
    const tick=()=>{requestAnimationFrame(tick); if(this.dirty&&this.host.offsetParent!==null){this.dirty=false;this.render();}};
    tick();
  }
  L(n='main'){if(!this.layers[n]){const g=new THREE.Group();this.scene.add(g);this.layers[n]={group:g,labels:[]};}return this.layers[n];}
  resize(){const w=this.host.clientWidth,h=this.host.clientHeight;if(!w||!h)return;this.renderer.setSize(w,h);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.dirty=true;}
  ndc(e){const r=this.renderer.domElement.getBoundingClientRect();return new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);}
  hitDrag(e){if(!this.dragObj)return false;this.ray.setFromCamera(this.ndc(e),this.camera);return this.ray.intersectObject(this.dragObj,true).length>0;}
  setDraggable(obj,onDrag,onEnd){this.dragObj=obj;this.onDrag=onDrag;this.onDragEnd=onEnd;}
  controls(){
    const c=this.renderer.domElement, pts=new Map();
    const pd=()=>{const a=[...pts.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);};
    c.addEventListener('pointerdown',e=>{
      c.setPointerCapture(e.pointerId);this._fly=(this._fly||0)+1;
      if(pts.size===0&&this.hitDrag(e)){
        const n=new THREE.Vector3();this.camera.getWorldDirection(n);
        const p=new THREE.Vector3();this.dragObj.getWorldPosition(p);
        this.dragging={id:e.pointerId,plane:new THREE.Plane().setFromNormalAndCoplanarPoint(n,p)};c.style.cursor='move';return;
      }
      pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    });
    c.addEventListener('pointermove',e=>{
      if(this.dragging){if(e.pointerId!==this.dragging.id)return;this.ray.setFromCamera(this.ndc(e),this.camera);const h=new THREE.Vector3();if(this.ray.ray.intersectPlane(this.dragging.plane,h)&&this.onDrag)this.onDrag(h);return;}
      const p=pts.get(e.pointerId);
      if(!p){c.style.cursor=this.hitDrag(e)?'move':'grab';return;}
      if(pts.size===1){this.az-=(e.clientX-p.x)*0.008;this.el=clamp(this.el+(e.clientY-p.y)*0.008,-1.5,1.5);p.x=e.clientX;p.y=e.clientY;}
      else if(pts.size===2){const d0=pd();p.x=e.clientX;p.y=e.clientY;const d1=pd();if(d1>0)this.dist=clamp(this.dist*d0/d1,4,45);}
      this.dirty=true;
    });
    const up=e=>{if(this.dragging&&e.pointerId===this.dragging.id){this.dragging=null;c.style.cursor='grab';if(this.onDragEnd)this.onDragEnd();return;}pts.delete(e.pointerId);};
    c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
    c.addEventListener('wheel',e=>{e.preventDefault();this.dist=clamp(this.dist*Math.exp(e.deltaY*0.0012),4,45);this.dirty=true;},{passive:false});
  }
  clear(n){
    const names=n?[n]:Object.keys(this.layers);
    names.forEach(k=>{const l=this.L(k);
      l.group.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)[].concat(o.material).forEach(m=>m.dispose());});
      l.group.clear(); l.labels.forEach(x=>x.el.remove()); l.labels=[];});
    this.dirty=true;
  }
  add(o,n='main'){this.L(n).group.add(o);this.dirty=true;return o;}
  label(html,pos,cls='',n='main'){const e=el('div','lbl '+cls,html);this.labelLayer.append(e);this.L(n).labels.push({el:e,pos:pos.clone()});this.dirty=true;}
  viewDir(){const ce=Math.cos(this.el);return V3(ce*Math.cos(this.az),ce*Math.sin(this.az),Math.sin(this.el));}
  flyTo(az,el,dist,target){
    const s={az:this.az,el:this.el,dist:this.dist,t:this.target.clone()};
    const da=((az-s.az)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;
    const dur=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:700,t0=performance.now(),id=(this._fly=(this._fly||0)+1);
    const step=now=>{if(id!==this._fly)return;const f=dur?Math.min(1,(now-t0)/dur):1,e=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;
      this.az=s.az+da*e;this.el=s.el+(el-s.el)*e;this.dist=s.dist+(dist-s.dist)*e;this.target.copy(s.t).lerp(target,e);this.dirty=true;if(f<1)requestAnimationFrame(step);};
    requestAnimationFrame(step);
  }
  setBg(c){this.renderer.setClearColor(new THREE.Color(c),1);}
  render(){
    const ce=Math.cos(this.el);
    this.camera.position.set(this.target.x+this.dist*ce*Math.cos(this.az),this.target.y+this.dist*ce*Math.sin(this.az),this.target.z+this.dist*Math.sin(this.el));
    this.camera.lookAt(this.target);
    this.renderer.render(this.scene,this.camera);
    const w=this.host.clientWidth,h=this.host.clientHeight;
    Object.values(this.layers).forEach(L=>L.labels.forEach(l=>{const v=l.pos.clone().project(this.camera);
      if(v.z>1||v.z<-1){l.el.style.visibility='hidden';return;}
      l.el.style.visibility='visible';
      l.el.style.transform=`translate(${(v.x+1)/2*w}px,${(1-v.y)/2*h}px) translate(-50%,-50%)`;}));
  }
}
const MAT={
  solid:(c,op=1)=>new THREE.MeshPhongMaterial({color:new THREE.Color(c),transparent:op<1,opacity:op,side:THREE.DoubleSide,depthWrite:op>=1,shininess:40}),
  basic:(c,op=1)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c),transparent:op<1,opacity:op,side:THREE.DoubleSide,depthWrite:op>=1}),
  line:(c,op=1)=>new THREE.LineBasicMaterial({color:new THREE.Color(c),transparent:op<1,opacity:op}),
};
const lineOf=(pts,c,op=1)=>new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),MAT.line(c,op));
function ball(r,c,pos){const m=new THREE.Mesh(new THREE.SphereGeometry(r,24,16),MAT.solid(c));if(pos)m.position.copy(pos);return m;}
function arrow(o,d,len,c,rad=0.035){
  const g=new THREE.Group(), dir=d.clone().normalize(), head=Math.min(len*0.32,0.38), mat=MAT.basic(c);
  const sh=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,Math.max(len-head,0.001),12),mat); sh.position.y=(len-head)/2;
  const co=new THREE.Mesh(new THREE.ConeGeometry(rad*3.2,head,16),mat); co.position.y=len-head/2;
  g.add(sh,co); g.position.copy(o); g.quaternion.setFromUnitVectors(V3(0,1,0),dir); return g;
}
function arc(center,a,b,R,t0,t1,n=40){const p=[];for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n;p.push(center.clone().addScaledVector(a,R*Math.cos(t)).addScaledVector(b,R*Math.sin(t)));}return p;}
function drawAxes(v,C,L=4.6){
  [[V3(1,0,0),'x'],[V3(0,1,0),'y'],[V3(0,0,1),'z']].forEach(([d,n])=>{
    v.add(lineOf([d.clone().multiplyScalar(-L*0.55),d.clone().multiplyScalar(L)],C.muted,0.55));
    v.add(arrow(d.clone().multiplyScalar(L-0.25),d,0.3,C.muted,0.012));
    v.label(n,d.clone().multiplyScalar(L+0.3),'small');
  });
  v.label('O',V3(-0.22,-0.22,-0.2),'small');
}

/* ================= ONGLET 1 : simulateur ================= */
const symView=new View3D($('#symView'));
function Ecylsin(R,P){let ex=0,ey=0;const N=360;for(let i=0;i<N;i++){const t=(i+.5)/N*2*Math.PI,lam=Math.sin(t)**2,dx=P.x-R*Math.cos(t),dy=P.y-R*Math.sin(t),d2=dx*dx+dy*dy;ex+=lam*dx/d2;ey+=lam*dy/d2;}return V3(ex,ey,0);}
function Edisk(R,P){const E=V3(0,0,0),nr=48,nt=96;for(let i=0;i<nr;i++){const rr=(i+.5)/nr*R;for(let j=0;j<nt;j++){const t=(j+.5)/nt*2*Math.PI,dx=P.x-rr*Math.cos(t),dy=P.y-rr*Math.sin(t),dz=P.z,d=Math.pow(dx*dx+dy*dy+dz*dz,1.5);E.x+=rr*dx/d;E.y+=rr*dy/d;E.z+=rr*dz/d;}}return E;}
function Edip(a,P){const E=V3(0,0,0);[[1,a],[-1,-a]].forEach(([q,zc])=>{const d=V3(P.x,P.y,P.z-zc),n=d.length();E.addScaledVector(d,q/n**3);});return E;}

const DYN={add:o=>symView.add(o,'dyn'),label:(h,p,c='')=>symView.label(h,p,c,'dyn')};
const UX=V3(1,0,0),UY=V3(0,1,0),UZ=V3(0,0,1);
function rng(seed){return ()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const rhoOf=P=>Math.hypot(P.x,P.y);
const urOf=P=>{const r=rhoOf(P);return r<1e-12?V3(1,0,0):V3(P.x/r,P.y/r,0);};
const radCyl=(P,f)=>urOf(P).multiplyScalar(f(rhoOf(P)));
const radSph=(P,f)=>{const r=P.length();return r<1e-12?V3(0,0,0):P.clone().multiplyScalar(f(r)/r);};
const G={
  sph:`<b>Surface :</b> sphère de centre O, de rayon r, passant par M.<br><b>Flux :</b> Φ = ∯ E(r) ${u('r')} · dS ${u('r')} = E(r) · 4πr²`,
  cyl:`<b>Surface :</b> cylindre fermé d'axe Oz, de rayon r, de hauteur h, passant par M.<br><b>Flux :</b> sur les bases ${u('r')} ⊥ ${u('z')}, flux nul ; surface latérale : Φ = E(r) · 2πrh`,
  plan:`<b>Surface :</b> cylindre d'axe parallèle à Oz, de section S, fermé en z et en −z.<br><b>Flux :</b> surface latérale nulle, deux bases : Φ = 2 E(z) S`,
};
const SPH_MODES={
  S:{n:'Surface, σ₀ uniforme',rows:[{c:'r < R',q:'0',e:'0'},{c:'r > R',q:`σ<sub>0</sub> · 4πR²`,e:fr(`σ<sub>0</sub> R²`,`${e0} r²`)}]},
  V:{n:'Volume, ρ₀ uniforme',rows:[{c:'r < R',q:`ρ<sub>0</sub> · ${fr('4','3')}πr³`,e:fr(`ρ<sub>0</sub> r`,`3${e0}`)},{c:'r > R',q:`ρ<sub>0</sub> · ${fr('4','3')}πR³`,e:fr(`ρ<sub>0</sub> R³`,`3${e0} r²`)}]},
  Rr:{n:'Volume, ρ = ρ₀ R / r',rows:[{c:'r < R',q:`2πρ<sub>0</sub>R r²`,e:fr(`ρ<sub>0</sub> R`,`2${e0}`)+' (constant)'},{c:'r > R',q:`2πρ<sub>0</sub>R³`,e:fr(`ρ<sub>0</sub> R³`,`2${e0} r²`)}]},
  A1:{n:'Volume, ρ = A₁ / r²',rows:[{c:'r < R',q:`4πA<sub>1</sub> r`,e:fr(`A<sub>1</sub>`,`${e0} r`)},{c:'r > R',q:`4πA<sub>1</sub> R`,e:fr(`A<sub>1</sub> R`,`${e0} r²`)}]},
  A2:{n:'Volume, ρ = A₂ r²',rows:[{c:'r < R',q:`${fr('4π','5')}A<sub>2</sub> r⁵`,e:fr(`A<sub>2</sub> r³`,`5${e0}`)},{c:'r > R',q:`${fr('4π','5')}A<sub>2</sub> R⁵`,e:fr(`A<sub>2</sub> R⁵`,`5${e0} r²`)}]},
};
const SPH_E={S:(r,R)=>r<R?0:R*R/(r*r),V:(r,R)=>r<R?r/3:R**3/(3*r*r),Rr:(r,R)=>r<R?R/2:R**3/(2*r*r),A1:(r,R)=>r<R?1/r:R/(r*r),A2:(r,R)=>r<R?r**3/5:R**5/(5*r*r)};
const SPH_RHO={V:()=>1,Rr:(r,R)=>R/r,A1:r=>1/(r*r),A2:r=>r*r};
const TOL=1e-6;
const onSurf=(x,R)=>Math.abs(x-R)<TOL*Math.max(1,R);

/* --- distributions : géométrie, densité, échantillons, champ (unités arbitraires) --- */
const DIST=[
  {id:'point',group:'Charges ponctuelles',name:'Charge ponctuelle q',src:'Cours VII.1 · TD2 Ex 6',rec:'sph',
    params:[{id:'sgn',type:'select',label:'Signe de q',options:[['1','q > 0'],['-1','q < 0']],def:'1'}],
    build(v,p,C){v.add(ball(0.14,+p.sgn>0?C.pos:C.neg));v.label('q',V3(0,0,0.4),+p.sgn>0?'pos':'neg');},
    samples:p=>[{p:V3(0,0,0),q:+p.sgn}], dens:(P,p)=>P.lengthSq()<1e-18?+p.sgn:0,
    E:(P,p)=>{const r=P.length();return r<0.03?null:P.clone().multiplyScalar(+p.sgn/r**3);},
    gauss:(p,P)=>({type:'sphere',r:P.length(),gtxt:G.sph,rows:[{c:'r > 0',q:'q',e:fr('q',`4π${e0} r²`)}],active:0})},
  {id:'dipole',group:'Charges ponctuelles',name:'Doublet +q / −q',src:'Cours VIII · lignes de champ',rec:'cyl',
    params:[{id:'a',label:'Demi-distance a',min:0.4,max:2.2,step:0.05,def:1.2}],
    build(v,p,C){v.add(ball(0.13,C.pos,V3(0,0,p.a)));v.add(ball(0.13,C.neg,V3(0,0,-p.a)));v.label('+q',V3(0.35,0,p.a+0.2),'pos');v.label('−q',V3(0.35,0,-p.a-0.2),'neg');},
    samples:p=>[{p:V3(0,0,p.a),q:1},{p:V3(0,0,-p.a),q:-1}],
    dens:(P,p)=>P.distanceToSquared(V3(0,0,p.a))<1e-18?1:P.distanceToSquared(V3(0,0,-p.a))<1e-18?-1:0,
    special:[{key:'z0',html:'plan médiateur z = 0',a:UX,b:UY,nrm:UZ,point:V3(0,0,0),size:7}],
    E:(P,p)=>{const d1=P.distanceTo(V3(0,0,p.a)),d2=P.distanceTo(V3(0,0,-p.a));if(d1<0.05||d2<0.05)return null;return Edip(p.a,P);},
    nog:`Le doublet n'a pas assez de symétries : on additionne les champs des deux charges (superposition) : ${Ev}(M) = ${fr('q',`4π${e0}`)} ( ${fr('<span class="vec">P₊M</span>','P₊M³')} − ${fr('<span class="vec">P₋M</span>','P₋M³')} ).`},
  {id:'fil',group:'Symétrie cylindrique',name:'Fil infini, λ uniforme',src:'Cours VII.2 · TD2 Ex 2 et 7',rec:'cyl',params:[],
    build(v,p,C){const g=new THREE.CylinderGeometry(0.05,0.05,12,16);g.rotateX(Math.PI/2);v.add(new THREE.Mesh(g,MAT.solid(C.pos)));v.label('λ',V3(0.3,0,5.4),'pos');},
    samples:()=>{const s=[];for(let i=0;i<60;i++)s.push({p:V3(0,0,-6+12*(i+.5)/60),q:1});return s;},
    dens:P=>P.x*P.x+P.y*P.y<1e-18?1:0,
    E:P=>rhoOf(P)<0.03?null:radCyl(P,r=>1/r),
    gauss:(p,P)=>({type:'cyl',r:rhoOf(P),z0:P.z,h:2.2,gtxt:G.cyl,rows:[{c:'r > 0',q:'λ h',e:fr('λ',`2π${e0} r`)}],active:0})},
  {id:'cyl',group:'Symétrie cylindrique',name:'Cylindre infini de rayon R',src:'TD2 Ex 1.1 et Ex 8',rec:'cyl',
    params:[{id:'mode',type:'select',label:'Répartition',options:[['V','Volume, ρ₀ uniforme'],['S','Surface, σ₀ uniforme'],['sin','Surface, σ = σ₀ sin²θ']],def:'V'},{id:'R',label:'Rayon R',min:0.5,max:3,step:0.05,def:1.4}],
    build(v,p,C){
      if(p.mode==='V'){const g=new THREE.CylinderGeometry(p.R,p.R,11,64,1,false);g.rotateX(Math.PI/2);v.add(new THREE.Mesh(g,MAT.solid(C.pos,0.22)));}
      else{const g=new THREE.CylinderGeometry(p.R,p.R,11,96,1,true);g.rotateX(Math.PI/2);
        if(p.mode==='sin'){const pos=g.attributes.position,col=[],a=new THREE.Color(C.scene),b=new THREE.Color(C.pos);
          for(let i=0;i<pos.count;i++){const t=Math.atan2(pos.getY(i),pos.getX(i)),c=a.clone().lerp(b,Math.sin(t)**2);col.push(c.r,c.g,c.b);}
          g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
          v.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0.6,side:THREE.DoubleSide,depthWrite:false})));}
        else v.add(new THREE.Mesh(g,MAT.solid(C.pos,0.28)));}
      [5.5,-5.5].forEach(z=>v.add(lineOf(arc(V3(0,0,z),UX,UY,p.R,0,2*Math.PI,64),C.pos,0.8)));
      v.label('R',V3(p.R/2,0,5.75),'pos');},
    samples:p=>{const g=rng(7),s=[];for(let i=0;i<500;i++){const t=g()*2*PI,z=-5+10*g();
      if(p.mode==='V'){const r=p.R*Math.sqrt(g());s.push({p:V3(r*Math.cos(t),r*Math.sin(t),z),q:1});}
      else s.push({p:V3(p.R*Math.cos(t),p.R*Math.sin(t),z),q:p.mode==='sin'?Math.sin(t)**2:1});}return s;},
    dens:(P,p)=>{const r=rhoOf(P);if(p.mode==='V')return r<=p.R*(1+1e-9)?1:0;if(!onSurf(r,p.R))return 0;return p.mode==='sin'?(P.y/r)**2:1;},
    E:(P,p)=>{const r=rhoOf(P);if(p.mode!=='V'&&Math.abs(r-p.R)<0.03)return null;
      if(p.mode==='V')return radCyl(P,x=>x<p.R?x/2:p.R*p.R/(2*x));if(p.mode==='S')return radCyl(P,x=>x<p.R?0:p.R/x);
      return Ecylsin(p.R,P).multiplyScalar(p.R/360);},
    gauss:(p,P)=>{if(p.mode==='sin')return null;const r=rhoOf(P),inside=r<p.R;
      return {type:'cyl',r:Math.max(r,0.05),z0:P.z,h:2.2,gtxt:G.cyl,active:inside?0:1,rows:p.mode==='S'?[{c:'r < R',q:'0',e:'0'},{c:'r > R',q:`σ<sub>0</sub> · 2πRh`,e:fr(`σ<sub>0</sub> R`,`${e0} r`)}]
        :[{c:'r < R',q:`ρ<sub>0</sub> πr²h`,e:fr(`ρ<sub>0</sub> r`,`2${e0}`)},{c:'r > R',q:`ρ<sub>0</sub> πR²h`,e:fr(`ρ<sub>0</sub> R²`,`2${e0} r`)}]};},
    nog:`σ₀ sin²θ n'est pas invariante par rotation autour de Oz : le champ dépend de r et de θ et a deux composantes. On ne peut pas l'obtenir par Gauss ; il faudrait le calcul direct de Coulomb.`},
  {id:'coax',group:'Symétrie cylindrique',name:'Câble coaxial',src:'TD2bis Ex 3 (annale 2017-18) · TD2 Ex 10',rec:'cyl',
    params:[{id:'R1',label:'R₁ (âme)',min:0.3,max:1.6,step:0.05,def:0.7},{id:'R2',label:'R₂',min:0.6,max:2.6,step:0.05,def:1.5},{id:'R3',label:'R₃',min:0.9,max:3.2,step:0.05,def:2},
      {id:'k',label:'ρ₂ / ρ₁',min:-3,max:3,step:0.01,def:-0.4},
      {id:'neu',type:'action',label:'Annuler E pour r > R₃',run:p=>{p.R2=Math.max(p.R2,p.R1+0.1);p.R3=Math.max(p.R3,p.R2+0.1);p.k=+(-p.R1*p.R1/(p.R3*p.R3-p.R2*p.R2)).toFixed(2);}}],
    fix(p){p.R2=Math.max(p.R2,p.R1+0.1);p.R3=Math.max(p.R3,p.R2+0.1);},
    build(v,p,C){const L=10;
      const g=new THREE.CylinderGeometry(p.R1,p.R1,L,48);g.rotateX(Math.PI/2);v.add(new THREE.Mesh(g,MAT.solid(C.pos,0.4)));
      const prof=[[p.R2,-L/2],[p.R3,-L/2],[p.R3,L/2],[p.R2,L/2],[p.R2,-L/2]].map(([a,b])=>new THREE.Vector2(a,b));
      const lg=new THREE.LatheGeometry(prof,72);lg.rotateX(Math.PI/2);
      v.add(new THREE.Mesh(lg,MAT.solid(p.k>=0?C.pos:C.neg,Math.abs(p.k)<0.005?0.06:0.2)));
      v.label('ρ₁',V3(0,0,L/2+0.35),'pos');v.label('ρ₂',V3(0,p.R3,L/2+0.35),p.k>=0?'pos':'neg');},
    samples:p=>{const g=rng(11),s=[];for(let i=0;i<300;i++){const t=g()*2*PI,z=-5+10*g(),r=p.R1*Math.sqrt(g());s.push({p:V3(r*Math.cos(t),r*Math.sin(t),z),q:1});}
      if(Math.abs(p.k)>1e-9)for(let i=0;i<300;i++){const t=g()*2*PI,z=-5+10*g(),r=Math.sqrt(p.R2*p.R2+(p.R3*p.R3-p.R2*p.R2)*g());s.push({p:V3(r*Math.cos(t),r*Math.sin(t),z),q:p.k});}return s;},
    dens:(P,p)=>{const r=rhoOf(P);return r<=p.R1*(1+1e-9)?1:(r>=p.R2*(1-1e-9)&&r<=p.R3*(1+1e-9))?p.k:0;},
    E:(P,p)=>{const {R1,R2,R3,k}=p;return radCyl(P,r=>(r<R1?r:r<R2?R1*R1/r:r<R3?(R1*R1+k*(r*r-R2*R2))/r:(R1*R1+k*(R3*R3-R2*R2))/r)/2);},
    gauss:(p,P)=>{const {R1,R2,R3}=p,r=rhoOf(P);return {type:'cyl',r:Math.max(r,0.05),z0:P.z,h:2.2,gtxt:G.cyl,active:r<R1?0:r<R2?1:r<R3?2:3,rows:[
      {c:'r < R₁',q:`ρ<sub>1</sub> πr²h`,e:fr(`ρ<sub>1</sub> r`,`2${e0}`)},
      {c:'R₁ < r < R₂',q:`ρ<sub>1</sub> πR<sub>1</sub>²h`,e:fr(`ρ<sub>1</sub> R<sub>1</sub>²`,`2${e0} r`)},
      {c:'R₂ < r < R₃',q:`πh [ρ<sub>1</sub>R<sub>1</sub>² + ρ<sub>2</sub>(r² − R<sub>2</sub>²)]`,e:fr(`ρ<sub>1</sub>R<sub>1</sub>² + ρ<sub>2</sub>(r² − R<sub>2</sub>²)`,`2${e0} r`)},
      {c:'r > R₃',q:`πh [ρ<sub>1</sub>R<sub>1</sub>² + ρ<sub>2</sub>(R<sub>3</sub>² − R<sub>2</sub>²)]`,e:fr(`ρ<sub>1</sub>R<sub>1</sub>² + ρ<sub>2</sub>(R<sub>3</sub>² − R<sub>2</sub>²)`,`2${e0} r`)}],
      extra:`<p class="note">E = 0 pour r &gt; R₃ ⇔ ρ<sub>1</sub>R<sub>1</sub>² + ρ<sub>2</sub>(R<sub>3</sub>² − R<sub>2</sub>²) = 0, soit ρ₂/ρ₁ = ${fx(-R1*R1/(R3*R3-R2*R2),3)} avec ces rayons.</p>`};}},
  {id:'sphere',group:'Symétrie sphérique',name:'Sphère de rayon R',src:'TD2 Ex 1.3 · TD2bis Ex 1',rec:'sph',
    params:[{id:'mode',type:'select',label:'Répartition',options:Object.entries(SPH_MODES).map(([k,o])=>[k,o.n]),def:'V'},{id:'R',label:'Rayon R',min:0.5,max:3,step:0.05,def:1.6}],
    build(v,p,C){
      if(p.mode==='S')v.add(new THREE.Mesh(new THREE.SphereGeometry(p.R,48,32),MAT.solid(C.pos,0.28)));
      else{const dn={V:()=>1,Rr:x=>Math.min(1/x,4)/4,A1:x=>Math.min(1/(x*x),8)/8,A2:x=>x*x}[p.mode];
        for(let i=1;i<=5;i++){const x=i/5;v.add(new THREE.Mesh(new THREE.SphereGeometry(p.R*x,40,28),MAT.solid(C.pos,0.05+0.14*dn(x-0.1))));}}
      v.label('R',V3(0,0,p.R+0.25),'pos');},
    samples:p=>{const g=rng(5),s=[];for(let i=0;i<500;i++){const z=2*g()-1,f=2*PI*g(),q=Math.sqrt(1-z*z),d=V3(q*Math.cos(f),q*Math.sin(f),z);
      if(p.mode==='S')s.push({p:d.multiplyScalar(p.R),q:1});else{const r=p.R*Math.max(0.05,Math.cbrt(g()));s.push({p:d.multiplyScalar(r),q:SPH_RHO[p.mode](r,p.R)});}}return s;},
    dens:(P,p)=>{const r=P.length();if(p.mode==='S')return onSurf(r,p.R)?1:0;return r>1e-9&&r<=p.R*(1+1e-9)?SPH_RHO[p.mode](r,p.R):0;},
    E:(P,p)=>{const r=P.length();if(p.mode==='S'&&Math.abs(r-p.R)<0.03)return null;if(p.mode==='A1'&&r<0.03)return null;return radSph(P,x=>SPH_E[p.mode](x,p.R));},
    gauss:(p,P)=>({type:'sphere',r:P.length(),gtxt:G.sph,rows:SPH_MODES[p.mode].rows,active:P.length()<p.R?0:1})},
  {id:'sph2',group:'Symétrie sphérique',name:'Deux sphères concentriques',src:'TD2bis Ex 2 (annale 2022) · TD1 Ex 5',rec:'sph',
    params:[{id:'R1',label:'R₁',min:0.4,max:2,step:0.05,def:1},{id:'R2',label:'R₂',min:0.8,max:3.4,step:0.05,def:2.1},{id:'k',label:'σ₂ / σ₁',min:-3,max:3,step:0.01,def:-0.5}],
    fix(p){p.R2=Math.max(p.R2,p.R1+0.1);},
    build(v,p,C){v.add(new THREE.Mesh(new THREE.SphereGeometry(p.R1,40,28),MAT.solid(C.pos,0.35)));
      v.add(new THREE.Mesh(new THREE.SphereGeometry(p.R2,48,32),MAT.solid(p.k>=0?C.pos:C.neg,0.16)));
      v.label('σ₁',V3(0,0,p.R1+0.25),'pos');v.label('σ₂',V3(0,0,p.R2+0.25),p.k>=0?'pos':'neg');},
    samples:p=>{const g=rng(9),s=[];for(let i=0;i<500;i++){const z=2*g()-1,f=2*PI*g(),q=Math.sqrt(1-z*z),d=V3(q*Math.cos(f),q*Math.sin(f),z);
      if(i%2)s.push({p:d.multiplyScalar(p.R1),q:1});else if(Math.abs(p.k)>1e-9)s.push({p:d.multiplyScalar(p.R2),q:p.k});}return s;},
    dens:(P,p)=>{const r=P.length();return onSurf(r,p.R1)?1:onSurf(r,p.R2)?p.k:0;},
    E:(P,p)=>{const r=P.length();if(Math.abs(r-p.R1)<0.03||Math.abs(r-p.R2)<0.03)return null;return radSph(P,x=>x<p.R1?0:x<p.R2?p.R1*p.R1/(x*x):(p.R1*p.R1+p.k*p.R2*p.R2)/(x*x));},
    gauss:(p,P)=>{const r=P.length();return {type:'sphere',r,gtxt:G.sph,active:r<p.R1?0:r<p.R2?1:2,rows:[{c:'r < R₁',q:'0',e:'0'},{c:'R₁ < r < R₂',q:`4πR<sub>1</sub>²σ<sub>1</sub>`,e:fr(`σ<sub>1</sub>R<sub>1</sub>²`,`${e0} r²`)},{c:'r > R₂',q:`4π(R<sub>1</sub>²σ<sub>1</sub> + R<sub>2</sub>²σ<sub>2</sub>)`,e:fr(`σ<sub>1</sub>R<sub>1</sub>² + σ<sub>2</sub>R<sub>2</sub>²`,`${e0} r²`)}]};}},
  {id:'plan',group:'Plans et disques',name:'Plan infini, σ uniforme',src:'TD2 Ex 1.4 et Ex 9',rec:'cart',params:[],
    build(v,p,C){v.add(new THREE.Mesh(new THREE.PlaneGeometry(9,9),MAT.solid(C.pos,0.22)));
      for(let i=-4.5;i<=4.5;i+=1.5){v.add(lineOf([V3(i,-4.5,0),V3(i,4.5,0)],C.pos,0.35));v.add(lineOf([V3(-4.5,i,0),V3(4.5,i,0)],C.pos,0.35));}
      v.label('σ',V3(4.2,4.2,0.25),'pos');},
    samples:()=>{const g=rng(3),s=[];for(let i=0;i<300;i++)s.push({p:V3(-6+12*g(),-6+12*g(),0),q:1});return s;},
    dens:P=>Math.abs(P.z)<1e-9?1:0,
    special:[{key:'z0',html:'plan chargé z = 0',a:UX,b:UY,nrm:UZ,point:V3(0,0,0),size:9}],
    E:P=>Math.abs(P.z)<0.03?null:V3(0,0,0.5*Math.sign(P.z)),
    gauss:(p,P)=>({type:'box',x:P.x,y:P.y,z:Math.abs(P.z),r:0.75,gtxt:G.plan,rows:[{c:'z > 0',q:'σ S',e:'+'+fr('σ',`2${e0}`)},{c:'z < 0',q:'σ S',e:'−'+fr('σ',`2${e0}`)}],active:P.z>0?0:1})},
  {id:'disque',group:'Plans et disques',name:'Disque de rayon R, σ uniforme',src:'TD2 Ex 3 · Ex 4',rec:'cyl',
    params:[{id:'R',label:'Rayon R',min:0.5,max:3,step:0.05,def:1.8}],
    build(v,p,C){v.add(new THREE.Mesh(new THREE.CircleGeometry(p.R,72),MAT.solid(C.pos,0.35)));v.add(lineOf(arc(V3(0,0,0),UX,UY,p.R,0,2*Math.PI,72),C.pos,0.9));v.label('σ',V3(p.R*0.7,-p.R*0.7,0.25),'pos');},
    samples:p=>{const g=rng(13),s=[];for(let i=0;i<400;i++){const r=p.R*Math.sqrt(g()),t=2*PI*g();s.push({p:V3(r*Math.cos(t),r*Math.sin(t),0),q:1});}return s;},
    dens:(P,p)=>Math.abs(P.z)<1e-9&&rhoOf(P)<=p.R*(1+1e-9)?1:0,
    special:[{key:'z0',html:'plan du disque z = 0',a:UX,b:UY,nrm:UZ,point:V3(0,0,0),size:6}],
    E:(P,p)=>{if(Math.abs(P.z)<0.03&&rhoOf(P)<=p.R+0.03)return null;return Edisk(p.R,P).multiplyScalar(p.R/48*(2*PI/96)/(4*PI));},
    nog:`<p>Le champ du disque ne s'obtient pas par Gauss. On fait le calcul direct de Coulomb sur l'axe (z &gt; 0) :</p><p>${Ev}(M) = ${fr('σ',`2${e0}`)} ( 1 − ${fr('z','√(z² + R²)')} ) ${u('z')}</p><p class="note">z ≫ R : charge ponctuelle Q = σπR². R ≫ z : plan infini σ/(2ε<sub>0</sub>). Voir l'onglet Champ E(r).</p>`},
];

/* --- repères --- */
const SYS={
  cart:{name:'Cartésien',adj:'cartésien',names:['x','y','z'],vars:[{k:'x',l:'x',min:-4.5,max:4.5,step:0.05},{k:'y',l:'y',min:-4.5,max:4.5,step:0.05},{k:'z',l:'z',min:-3.5,max:3.5,step:0.05}]},
  cyl:{name:'Cylindrique',adj:'cylindrique',names:['r','θ','z'],vars:[{k:'r',l:'r',min:0,max:4.5,step:0.05},{k:'th',l:'θ',min:0,max:360,step:1,deg:1},{k:'z',l:'z',min:-3.5,max:3.5,step:0.05}]},
  sph:{name:'Sphérique',adj:'sphérique',names:['r','θ','φ'],vars:[{k:'r',l:'r',min:0.1,max:4.5,step:0.05},{k:'th',l:'θ',min:0,max:180,step:1,deg:1},{k:'ph',l:'φ',min:0,max:360,step:1,deg:1}]},
};
function toC(sys,P){
  if(sys==='cart')return {x:P.x,y:P.y,z:P.z};
  const r=rhoOf(P);let a=Math.atan2(P.y,P.x)/DEG;if(a<0)a+=360;
  if(sys==='cyl')return {r,th:a,z:P.z};
  const R=P.length();return {r:R,th:R<1e-12?0:Math.acos(clamp(P.z/R,-1,1))/DEG,ph:a};
}
const clampC=(sys,c)=>{SYS[sys].vars.forEach(v=>c[v.k]=clamp(c[v.k],v.min,v.max));return c;};
function fromC(sys,c){
  if(sys==='cart')return V3(c.x,c.y,c.z);
  if(sys==='cyl'){const t=c.th*DEG;return V3(c.r*Math.cos(t),c.r*Math.sin(t),c.z);}
  const t=c.th*DEG,f=c.ph*DEG;return V3(c.r*Math.sin(t)*Math.cos(f),c.r*Math.sin(t)*Math.sin(f),c.r*Math.cos(t));
}
function basisC(sys,c){
  if(sys==='cart')return [UX.clone(),UY.clone(),UZ.clone()];
  if(sys==='cyl'){const t=c.th*DEG;return [V3(Math.cos(t),Math.sin(t),0),V3(-Math.sin(t),Math.cos(t),0),UZ.clone()];}
  const t=c.th*DEG,f=c.ph*DEG,st=Math.sin(t),ct=Math.cos(t),sf=Math.sin(f),cf=Math.cos(f);
  return [V3(st*cf,st*sf,ct),V3(ct*cf,ct*sf,-st),V3(-sf,cf,0)];
}
const PDESC={
  sph:{2:`plan méridien. Il est vertical et contient l'axe Oz et le point M (c'est le plan φ = constante).`,
       1:`il contient la droite (OM) et la direction horizontale ${u('φ')}. Il passe par O et il est incliné par rapport à l'axe Oz.`,
       0:`plan tangent en M à la sphère de centre O et de rayon r = OM. Il ne passe pas par O.`},
  cyl:{2:`plan horizontal z = constante qui passe par M. Il coupe l'axe Oz à angle droit.`,
       1:`plan vertical qui contient l'axe Oz et le point M (c'est le plan θ = constante).`,
       0:`plan vertical tangent en M au cylindre d'axe Oz et de rayon r. Il ne contient pas l'axe.`},
  cart:{2:`plan horizontal z = constante qui passe par M.`,1:`plan vertical y = constante qui passe par M.`,0:`plan vertical x = constante qui passe par M.`}};
const dirS=V3(0.55,0.4,0.73).normalize();
const sphAt=r=>dirS.clone().multiplyScalar(r);
const cylAt=(r,deg=30,z=1)=>V3(r*Math.cos(deg*DEG),r*Math.sin(deg*DEG),z);
const out_=(R,m=0.9)=>Math.min(R+m,4.4);
const PRESETS={
  point:()=>[['M quelconque',sphAt(2.6),`Position générique : les trois plans passant par M sont bien distincts.`]],
  dipole:()=>[['M quelconque',V3(1.7,1,1),`Hors du plan médiateur : seul le plan vertical contenant l'axe est un plan de symétrie.`],
    ['M dans le plan médiateur',V3(1.8,1,0),`En z = 0, le plan médiateur passe par M. C'est un plan d'antisymétrie : E(M) lui est perpendiculaire.`],
    ['M sur l\'axe Oz',V3(0,0,2.3),`Sur l'axe, tous les plans verticaux contenant Oz passent par M : E(M) est selon u_z.`]],
  fil:()=>[['M quelconque',cylAt(2),`Position générique, hors de l'axe : les trois plans sont bien distincts.`]],
  cyl:p=>p.mode==='sin'?[['M à θ = 30°',cylAt(out_(p.R),30),`θ quelconque : le plan vertical (M, u_r, u_z) n'est pas un plan de symétrie de σ₀ sin²θ.`],
      ['M à θ = 90°',cylAt(out_(p.R),90),`θ = 90° : sin²θ est la même de chaque côté du plan vertical, qui redevient un plan de symétrie.`],
      ['M à θ = 0°',cylAt(out_(p.R),0),`θ = 0° : même chose, le plan vertical est un plan de symétrie.`]]
    :[['M à l\'intérieur',cylAt(p.R*0.55),`r < R`],['M à l\'extérieur',cylAt(out_(p.R)),`r > R`]],
  coax:p=>[['Dans l\'âme',cylAt(p.R1*0.5),`r < R₁`],['Dans l\'isolant',cylAt((p.R1+p.R2)/2),`R₁ < r < R₂`],['Dans la gaine',cylAt((p.R2+p.R3)/2),`R₂ < r < R₃`],['À l\'extérieur',cylAt(out_(p.R3,0.8)),`r > R₃`]],
  sphere:p=>[['M à l\'intérieur',sphAt(p.R*0.55),`r < R`],['M à l\'extérieur',sphAt(out_(p.R)),`r > R`]],
  sph2:p=>[['r < R₁',sphAt(p.R1*0.5),`Région centrale.`],['R₁ < r < R₂',sphAt((p.R1+p.R2)/2),`Entre les deux sphères.`],['r > R₂',sphAt(out_(p.R2,0.8)),`À l'extérieur.`]],
  plan:()=>[['Au-dessus du plan',V3(1.2,0.8,1.6),`z > 0`],['En dessous du plan',V3(1.2,0.8,-1.6),`z < 0 : comparez le sens de E avec z > 0.`]],
  disque:p=>[['M quelconque',V3(1.3,0.8,1.3),`Hors de l'axe : un seul plan de symétrie passe par M, E a deux composantes.`],
    ['M sur l\'axe Oz',V3(0,0,1.5),`Sur l'axe, tous les plans verticaux contenant Oz sont des plans de symétrie : E est selon u_z.`],
    ['M dans le plan du disque',cylAt(out_(p.R,0.8),30,0),`En z = 0, hors du disque : le plan du disque passe par M, E est selon u_r.`]],
};
const akey=pl=>`${sim.dist}|${sim.sys}|${pl.key}`;
const fmtC=(sys,c)=>SYS[sys].vars.map(v=>`${v.l} = ${v.deg?Math.round(c[v.k])+'°':fx(c[v.k],2)}`).join(' · ');
const REC={sph:'la distribution est inchangée par toute rotation autour de O : seule la distance r = OM compte.',
  cyl:'la distribution admet l\'axe Oz comme axe de révolution : on repère M par sa distance r à l\'axe.',
  cart:'la distribution est un plan infini : x et y jouent le même rôle, seule la hauteur z compte.'};

/* --- état --- */
const sim={pIdx:0,pairIdx:0,dist:'sphere',sys:'sph',c:{r:2.6,th:60,ph:35},step:1,params:{},shown:{},focus:null,quiz:false,answers:{},inv:0,tested:{},showE:true,showBasis:true,anim:null};
DIST.forEach(d=>sim.params[d.id]={});
const curDist=()=>DIST.find(d=>d.id===sim.dist);
const simP=()=>fromC(sim.sys,sim.c);
const sampleCache=new Map();
function samplesOf(d,p){const k=d.id+JSON.stringify(p);if(!sampleCache.has(k)){if(sampleCache.size>40)sampleCache.clear();sampleCache.set(k,d.samples(p));}return sampleCache.get(k);}

/* --- analyse --- */
function candidates(d,p,P,B){
  const n=SYS[sim.sys].names, out=[[0,1,2],[0,2,1],[1,2,0]].map(([i,j,k],m)=>({key:sim.sys+i+j,name:'Π'+'₁₂₃'[m],html:`(M, ${u(n[i])}, ${u(n[j])})`,a:B[i],b:B[j],nrm:B[k],point:P.clone(),through:true,k,kn:n[k],desc:PDESC[sim.sys][k]}));
  (d.special||[]).forEach(s=>{const th=Math.abs(P.clone().sub(s.point).dot(s.nrm))<0.03;if(!th)out.push({...s,name:'Π₀',point:s.point.clone(),through:false,desc:`plan particulier de la distribution (${s.html}). Il ne passe pas par M.`});});
  return out;
}

function reflect(Q,pl){const t=Q.clone().sub(pl.point).dot(pl.nrm);return Q.clone().addScaledVector(pl.nrm,-2*t);}
function testPlane(d,p,pl){
  const S=samplesOf(d,p),sc=Math.max(...S.map(s=>Math.abs(s.q))),t=1e-6*sc;let sym=true,anti=true,first=null;const bad=[];
  for(const s of S){const P2=reflect(s.p,pl),q2=d.dens(P2,p);
    if(Math.abs(q2-s.q)>t){sym=false;const pr={P:s.p,P2,q:s.q,q2};if(!first)first=pr;
      if(s.p.length()<=4.4&&bad.length<6&&bad.every(b=>b.P.distanceTo(s.p)>0.6))bad.push(pr);}
    if(Math.abs(q2+s.q)>t)anti=false;}
  if(!sym&&!anti)return {verdict:'N',pairs:bad.length?bad:[first]};
  const cand=S.filter(s=>s.p.length()<=4.2).map(s=>({s,dd:Math.abs(s.p.clone().sub(pl.point).dot(pl.nrm))})).sort((a,b)=>b.dd-a.dd);
  const pairs=[];
  for(const o of cand){if(pairs.length>=6)break;if(o.dd<0.15&&pairs.length)break;
    if(pairs.every(q=>q.P.distanceTo(o.s.p)>0.8)){const P2=reflect(o.s.p,pl);pairs.push({P:o.s.p,P2,q:o.s.q,q2:d.dens(P2,p)});}}
  return {verdict:sym?'S':'AS',pairs};
}
function planeList(){return [...A.cands.filter(p=>p.through),...A.cands.filter(p=>!p.through)];}

function invTransform(sys,i,c){
  const B=basisC(sys,c);
  if(sys==='cart'||i===0||(sys==='cyl'&&i===2)){const e=B[i];return {kind:'T',apply:(Q,s)=>Q.clone().addScaledVector(e,s)};}
  if((sys==='cyl'&&i===1)||(sys==='sph'&&i===2))return {kind:'Rz',apply:(Q,s)=>Q.clone().applyAxisAngle(UZ,s)};
  const ax=B[2].clone();return {kind:'Rm',apply:(Q,s)=>Q.clone().applyAxisAngle(ax,s)};
}
function distInvariant(d,p,T){
  const S=samplesOf(d,p),sc=Math.max(...S.map(s=>Math.abs(s.q)));
  for(const s of [0.37,1.13])for(const x of S){if(Math.abs(d.dens(T.apply(x.p,s),p)-x.q)>1e-6*sc)return false;}
  return true;
}
function analyze(){
  const d=curDist(),p=sim.params[d.id],P=simP(),B=basisC(sim.sys,sim.c);
  const cands=candidates(d,p,P,B);cands.forEach(pl=>Object.assign(pl,testPlane(d,p,pl)));
  const allowed=[true,true,true];
  cands.filter(pl=>pl.through).forEach(pl=>{if(pl.verdict==='S')allowed[pl.k]=false;else if(pl.verdict==='AS')allowed.forEach((v,i)=>allowed[i]=v&&i===pl.k);});
  const keep=[0,1,2].map(i=>!distInvariant(d,p,invTransform(sim.sys,i,sim.c)));
  const E=d.E(P,p);
  return {d,p,P,B,cands,allowed,keep,E,names:SYS[sim.sys].names};
}
function dirText(allowed,names,lead=`${Ev}(M)`){
  const idx=[0,1,2].filter(i=>allowed[i]);
  if(!idx.length)return `${lead} = ${`<span class="vec">0</span>`}`;
  if(idx.length===1)return `${lead} = E ${u(names[idx[0]])} : une seule composante`;
  return `${lead} = ${idx.map(i=>`E<sub>${names[i]}</sub> ${u(names[i])}`).join(' + ')}`;
}
const varsText=(keep,names)=>{const k=[0,1,2].filter(i=>keep[i]).map(i=>names[i]);return k.length?`E(${k.join(', ')})`:'E constant';};

/* --- dessin --- */
function drawPlaneSim(v,pl,C,focus,neutral,withLabel){
  const col=neutral?C.fg:pl.verdict==='S'?C.ps:pl.verdict==='AS'?C.pas:C.muted;
  const a=pl.a.clone().normalize(),b=pl.b.clone().normalize();
  let c,w,h;
  if(pl.size){c=pl.point.clone();w=h=pl.size;}
  else{const O=V3(0,0,0),t=O.clone().sub(pl.point).dot(pl.nrm),H=O.clone().addScaledVector(pl.nrm,-t),d=pl.point.clone().sub(H);
    c=H.clone().lerp(pl.point,0.5);w=Math.min(Math.abs(d.dot(a))+(focus?4.4:3.2),10);h=Math.min(Math.abs(d.dot(b))+(focus?4.4:3.2),10);}
  const P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>c.clone().addScaledVector(a,i*w/2).addScaledVector(b,j*h/2));
  const g=new THREE.BufferGeometry().setFromPoints(P);g.setIndex([0,1,2,0,2,3]);
  const op=neutral?0.1:!pl.through?(focus?0.14:0.06):focus?0.26:0.14;
  const m=new THREE.Mesh(g,MAT.basic(col,op));m.renderOrder=2;v.add(m);
  v.add(lineOf([...P,P[0]],col,focus?0.95:0.5));
  if(withLabel)v.label(pl.name,P[2].clone().lerp(P[1],0.06),neutral?'':pl.verdict==='S'?'ps':pl.verdict==='AS'?'pas':'small');
}

function dashed(a,b,c){const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),new THREE.LineDashedMaterial({color:new THREE.Color(c),dashSize:0.12,gapSize:0.08}));l.computeLineDistances();return l;}
function drawPair(v,pr,M,C,verdict){
  if(!pr)return;
  const colq=q=>q>0?C.pos:C.neg;
  v.add(ball(0.11,colq(pr.q),pr.P));
  const same=pr.P.distanceTo(pr.P2)<1e-6;
  if(!same){v.add(dashed(pr.P,pr.P2,C.fg));
    if(Math.abs(pr.q2)>1e-12)v.add(ball(0.11,colq(pr.q2),pr.P2));
    else{const r=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.025,8,24),MAT.basic(C.fg));r.position.copy(pr.P2);r.quaternion.copy(symView.camera.quaternion);v.add(r);}}
  const qt=x=>Math.abs(x)<1e-12?'0':Math.abs(x-pr.q)<1e-9?'dq':Math.abs(x+pr.q)<1e-9?'−dq':'≠ dq';
  v.label('P (dq)',pr.P.clone().add(V3(0,0,0.32)),pr.q>0?'pos':'neg');
  if(!same)v.label(`P′ (${qt(pr.q2)})`,pr.P2.clone().add(V3(0,0,0.32)),Math.abs(pr.q2)<1e-12?'':pr.q2>0?'pos':'neg');
  if(M.distanceTo(pr.P)<0.05)return;
  v.add(lineOf([pr.P,M],C.muted,0.35));if(!same)v.add(lineOf([pr.P2,M],C.muted,0.35));
  const f=(Q,q)=>{const d=M.clone().sub(Q);return d.multiplyScalar(q/d.length()**3);};
  const e1=f(pr.P,pr.q),e2=same?V3(0,0,0):f(pr.P2,pr.q2),mx=Math.max(e1.length(),e2.length(),1e-12),L=1.3;
  v.add(arrow(M,e1,L*e1.length()/mx,colq(pr.q),0.025));v.label('dE₁',M.clone().addScaledVector(e1,L/mx*1.15),pr.q>0?'pos':'neg');
  if(e2.length()>1e-12){v.add(arrow(M,e2,L*e2.length()/mx,colq(pr.q2),0.025));v.label('dE₂',M.clone().addScaledVector(e2,L/mx*1.15),pr.q2>0?'pos':'neg');
    const s=e1.clone().add(e2);if(s.length()/mx>0.02&&verdict!=='N'){v.add(arrow(M,s,L*s.length()/mx,C.fg,0.032));v.label('dE₁ + dE₂',M.clone().addScaledVector(s,L/mx*1.12));}}
}

function drawGaussSim(v,g,M,C){
  const add=(geo,eg)=>{const me=new THREE.Mesh(geo,MAT.basic(C.gauss,0.1));me.renderOrder=3;v.add(me);v.add(new THREE.LineSegments(eg,MAT.line(C.gauss,0.55)));};
  if(g.type==='sphere'){
    add(new THREE.SphereGeometry(g.r,48,32),new THREE.WireframeGeometry(new THREE.SphereGeometry(g.r,18,10)));
    const q=M.clone().applyAxisAngle(UZ,Math.PI/2.4),n=q.clone().normalize();
    v.add(arrow(q,n,0.7,C.gauss,0.022));v.label('dS',q.clone().addScaledVector(n,0.95),'g');
  }else{
    const z0=g.type==='box'?0:g.z0,h=g.type==='box'?2*g.z:g.h,x=g.x||0,y=g.y||0;
    const mk=s=>{const c=new THREE.CylinderGeometry(g.r,g.r,h,s,1,false);c.rotateX(Math.PI/2);c.translate(x,y,z0);return c;};
    add(mk(48),new THREE.EdgesGeometry(mk(20),10));
    const top=V3(x,y,z0+h/2),bot=V3(x,y,z0-h/2);
    v.add(arrow(top,UZ,0.6,C.gauss,0.022));v.label('dS',top.clone().add(V3(0,0,0.85)),'g');v.add(arrow(bot,V3(0,0,-1),0.6,C.gauss,0.022));
    if(g.type==='cyl'){const t=Math.atan2(M.y,M.x)+2.1,side=V3(g.r*Math.cos(t),g.r*Math.sin(t),z0),n=V3(Math.cos(t),Math.sin(t),0);
      v.add(arrow(side,n,0.6,C.gauss,0.022));v.label('dS',side.clone().addScaledVector(n,0.85),'g');}
  }
}
function drawConstruction(v,C,P,full){
  const c=sim.c;
  if(sim.sys==='sph'){const h=V3(Math.cos(c.ph*DEG),Math.sin(c.ph*DEG),0),H=V3(P.x,P.y,0);
    v.add(lineOf([V3(0,0,0),P],C.fg,0.85));if(!full)return;
    v.add(dashed(V3(0,0,0),H,C.muted));v.add(dashed(H,P,C.muted));
    v.add(lineOf(arc(V3(0,0,0),UZ,h,1.1,0,c.th*DEG),C.c1,1));v.label(`θ = ${Math.round(c.th)}°`,UZ.clone().multiplyScalar(1.45*Math.cos(c.th*DEG/2)).addScaledVector(h,1.45*Math.sin(c.th*DEG/2)),'');
    v.add(lineOf(arc(V3(0,0,0),UX,UY,0.9,0,c.ph*DEG),C.c3,1));v.label(`φ = ${Math.round(c.ph)}°`,V3(1.3*Math.cos(c.ph*DEG/2),1.3*Math.sin(c.ph*DEG/2),0),'');
    v.label(`r = ${fx(c.r,2)}`,P.clone().multiplyScalar(0.55).add(V3(0,0,0.25)),'');
    v.add(lineOf(arc(V3(0,0,0),UZ,h,c.r,0,Math.PI,60),C.muted,0.35));
    const zc=c.r*Math.cos(c.th*DEG),rc=c.r*Math.sin(c.th*DEG);if(rc>0.02)v.add(lineOf(arc(V3(0,0,zc),UX,UY,rc,0,2*Math.PI,72),C.muted,0.35));
    if(H.length()>0.05)v.label('H',H.clone().add(V3(0,0,-0.25)),'small');
  }else if(sim.sys==='cyl'){const t=c.th*DEG,H=V3(P.x,P.y,0);
    v.add(lineOf([V3(0,0,P.z),P],C.fg,0.85));if(!full)return;
    v.add(dashed(V3(0,0,0),H,C.muted));v.add(dashed(H,P,C.muted));
    v.add(lineOf(arc(V3(0,0,0),UX,UY,0.9,0,t),C.c1,1));v.label(`θ = ${Math.round(c.th)}°`,V3(1.3*Math.cos(t/2),1.3*Math.sin(t/2),0),'');
    v.label(`r = ${fx(c.r,2)}`,V3(P.x/2,P.y/2,P.z+0.28),'');v.label(`z = ${fx(c.z,2)}`,H.clone().add(V3(0,0,P.z/2)).addScaledVector(urOf(P),0.35),'');
    if(c.r>0.02)[P.z].forEach(z=>v.add(lineOf(arc(V3(0,0,z),UX,UY,c.r,0,2*Math.PI,72),C.muted,0.35)));
    if(H.length()>0.05)v.label('H',H.clone().add(V3(0,0,-0.25)),'small');
  }else{
    v.add(dashed(V3(P.x,P.y,0),P,C.muted));if(!full)return;
    v.add(dashed(V3(P.x,0,0),V3(P.x,P.y,0),C.muted));v.add(dashed(V3(0,P.y,0),V3(P.x,P.y,0),C.muted));
    v.label(`x = ${fx(P.x,2)}`,V3(P.x,-0.35,0),'');v.label(`y = ${fx(P.y,2)}`,V3(-0.4,P.y,0),'');v.label(`z = ${fx(P.z,2)}`,V3(P.x,P.y,P.z/2).add(V3(0.45,0,0)),'');
  }
}
function drawPath(v,C){
  const vd=SYS[sim.sys].vars[sim.inv],pts=[];
  for(let k=0;k<=120;k++){const c2={...sim.c,[vd.k]:vd.min+(vd.max-vd.min)*k/120};pts.push(fromC(sim.sys,c2));}
  v.add(lineOf(pts,C.c1,0.9));
  const n=pts.length-1;v.add(arrow(pts[n-3],pts[n].clone().sub(pts[n-3]),0.35,C.c1,0.02));
  v.label(`${vd.l} varie`,pts[Math.round(n*0.82)].clone().add(V3(0,0,0.3)),'');
}

/* --- construction scène --- */
let A=null;
function buildStatic(){const d=curDist(),C=tokens();symView.clear('main');symView.setBg(C.scene);drawAxes(symView,C);d.build(symView,sim.params[d.id],C);}
function buildDyn(){
  A=analyze();const C=tokens(),P=A.P,v=DYN;
  symView.clear('dyn');
  drawConstruction(v,C,P,sim.step===1);
  let fp=null;
  if(sim.step===2){const L=planeList();
    if(sim.pIdx>=L.length)L.filter(p=>p.through&&sim.shown[p.key]!==false).forEach(pl=>drawPlaneSim(v,pl,C,false,false,true));
    else{fp=L[sim.pIdx];const hide=sim.quiz&&!sim.answers[akey(fp)];drawPlaneSim(v,fp,C,true,hide,true);
      if(!hide&&fp.pairs&&fp.pairs.length)drawPair(v,fp.pairs[sim.pairIdx%fp.pairs.length],P,C,fp.verdict);}}
  if(sim.step===3)drawPath(v,C);
  if(sim.step===4){const ok=gaussOk(A);if(ok&&A.d.gauss){const g=A.d.gauss(A.p,P);if(g&&A.E)drawGaussSim(v,g,P,C);}}
  const m=ball(0.09,C.fg,P);v.add(m);
  const hit=new THREE.Mesh(new THREE.SphereGeometry(0.3,12,8),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.copy(P);v.add(hit);
  symView.setDraggable(hit,onDragM,()=>renderStep());
  v.label('M',P.clone().add(V3(0.22,0.22,0.3)));
  if(sim.showBasis){const tp=fp&&fp.through?fp:null,hid=tp&&sim.quiz&&!sim.answers[akey(tp)],pc=!tp||hid?C.fg:tp.verdict==='S'?C.ps:tp.verdict==='AS'?C.pas:C.fg;
    A.B.forEach((b,i)=>{const isN=tp&&i===tp.k,col=!tp?C.muted:isN?C.muted:pc;
      v.add(arrow(P,b,isN?0.95:0.75,col,tp?0.022:0.014));
      v.label(`u<sub>${A.names[i]}</sub>${isN?' · normale':''}`,P.clone().addScaledVector(b,isN?1.2:0.98),'small');});}
  if(sim.showE&&A.E){const thin=sim.step===2;
    if(A.E.length()>1e-9){v.add(arrow(P,A.E,1.5,C.e,thin?0.02:0.045));if(!thin)v.label('E(M)',P.clone().addScaledVector(A.E.clone().normalize(),1.8),'e');}
    else v.label('E = 0',P.clone().add(V3(0,0,-0.4)),'e');}
  // lecture
  const En=A.E?A.E.length():NaN;
  $('#mRead').innerHTML=`M · ${fmtC(sim.sys,sim.c)}<br>${A.E?`|E| = ${sci(En,3)} u.a.`:'E non défini en M'}`;
}
function onDragM(h){
  h.x=clamp(h.x,-4.5,4.5);h.y=clamp(h.y,-4.5,4.5);h.z=clamp(h.z,-3.5,3.5);
  const c=clampC(sim.sys,toC(sim.sys,h));
  if(sim.sys==='sph'&&c.r<0.1)c.r=0.1;
  ['th','ph'].forEach(k=>{if(k in c)c[k]=Math.round(c[k]);});
  Object.assign(sim.c,c);syncM();buildDyn();renderStepLight();
}
function syncM(){SYS[sim.sys].vars.forEach(v=>{const i=$(`#m-${sim.sys}-${v.k}`);if(!i)return;i.value=sim.c[v.k];i.dispatchEvent(new CustomEvent('sync'));});}

/* --- panneau --- */
function setupSim(){
  const d=curDist(),p=sim.params[d.id];
  $('#symSrc').textContent=d.src+' · repère conseillé : '+SYS[d.rec].adj;
  buildControls($('#symParams'),'sp-'+d.id,d.params,p,(id,act)=>{if(d.fix)d.fix(p);if(act||id==='mode')setupSim();else{buildStatic();buildDyn();renderStep();}});
  $('#symParams').hidden=!d.params.length;
  if(d.fix)d.fix(p);
  buildM();renderPresets();buildStatic();buildDyn();renderStep();
}
function renderPresets(){
  const d=curDist(),list=(PRESETS[d.id]||(()=>[]))(sim.params[d.id]);
  $('#presets').innerHTML=`<p class="eyebrow" style="margin:0">Positions conseillées pour M</p>
    <div class="pbtns">${list.map((x,i)=>`<button class="btn" type="button" data-pre="${i}">${x[0]}</button>`).join('')}<button class="btn" type="button" id="viewAll">Vue d'ensemble</button></div>
    <p class="note" id="presetWhy">Commencez par une position générique : M hors des axes, avec des angles différents de 0° et de 90°. Les trois plans sont alors bien distincts. Essayez ensuite les positions particulières.</p>`;
  ROOT.querySelectorAll('#presets [data-pre]').forEach(b=>b.onclick=()=>{
    const it=(PRESETS[d.id])(sim.params[d.id])[+b.dataset.pre],c=clampC(sim.sys,toC(sim.sys,it[1]));
    if(sim.sys==='sph'&&c.r<0.1)c.r=0.1;['th','ph'].forEach(k=>{if(k in c)c[k]=Math.round(c[k]*10)/10;});
    Object.assign(sim.c,c);syncM();buildDyn();renderStep();if(sim.step===2)autoView();
    $('#presetWhy').innerHTML=`<b>${it[0]}.</b> ${it[2]}`;});
  $('#viewAll').onclick=overview;
}
function viewPlane(pl,mode){
  const cur=symView.viewDir(),a=pl.a.clone().normalize(),b=pl.b.clone().normalize(),nn=pl.nrm.clone().normalize();
  const e=Math.abs(a.z)<=Math.abs(b.z)?a.clone():b.clone();if(e.dot(cur)<0)e.negate();if(nn.dot(cur)<0)nn.negate();
  const d=mode==='face'?nn:mode==='edge'?e:e.clone().multiplyScalar(0.8).addScaledVector(nn,0.5).add(V3(0,0,0.3)).normalize();
  const h=Math.hypot(d.x,d.y);
  symView.flyTo(h>1e-4?Math.atan2(d.y,d.x):symView.az,clamp(Math.asin(clamp(d.z,-1,1)),-1.45,1.45),mode==='face'?14:13,pl.point.clone());
}
function autoView(){const L=planeList();if(sim.pIdx<L.length)viewPlane(L[sim.pIdx],'oblique');else overview();}
function buildM(){
  ROOT.querySelectorAll('#sysSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===sim.sys));
  const defs=SYS[sim.sys].vars.map(v=>({id:v.k,label:v.l,min:v.min,max:v.max,step:v.step,unit:v.deg?'°':'',fmt:v.deg?(x=>Math.round(x).toString()):(x=>fx(x,2)),def:sim.c[v.k]}));
  buildControls($('#symM'),'m-'+sim.sys,defs,sim.c,()=>{buildDyn();renderStepLight();});
  SYS[sim.sys].vars.forEach(v=>{const i=$(`#m-${sim.sys}-${v.k}`),out=i.parentElement.querySelector('output');
    i.addEventListener('sync',()=>{out.innerHTML=(v.deg?Math.round(+i.value):fx(+i.value,2))+(v.deg?' <span class="cl">°</span>':'');});});
}
function setSys(s){if(s===sim.sys)return;const P=simP();sim.sys=s;sim.c=clampC(s,toC(s,P));if(s==='sph'&&sim.c.r<0.1)sim.c.r=0.1;sim.tested={};sim.pIdx=0;sim.pairIdx=0;sim.inv=0;stopAnim();buildM();buildDyn();renderStep();}
ROOT.querySelectorAll('#sysSeg button').forEach(b=>b.onclick=()=>setSys(b.dataset.v));
function overview(){symView.flyTo(0.75,0.42,15,V3(0,0,0));}
function goStep(n){sim.step=n;stopAnim();buildDyn();renderStep();if(n===2)autoView();else if(symView.target.lengthSq()>1e-9)overview();}
ROOT.querySelectorAll('#stepper button').forEach(b=>b.onclick=()=>goStep(+b.dataset.s));
$('#tgE').onchange=e=>{sim.showE=e.target.checked;buildDyn();};
$('#tgBasis').onchange=e=>{sim.showBasis=e.target.checked;buildDyn();};
(function(){const s=$('#symDist');let og=null,cur='';
  DIST.forEach(d=>{if(d.group!==cur){og=document.createElement('optgroup');og.label=d.group;s.append(og);cur=d.group;}og.append(new Option(d.name,d.id));});
  s.value=sim.dist;s.onchange=()=>{sim.dist=s.value;sim.tested={};sim.pIdx=0;sim.pairIdx=0;sim.answers={};stopAnim();setupSim();};})();

const navHTML=()=>`<div class="navsteps">${sim.step>1?`<button class="btn" type="button" data-go="${sim.step-1}">← Étape ${sim.step-1}</button>`:'<span></span>'}${sim.step<4?`<button class="btn" type="button" data-go="${sim.step+1}">Étape ${sim.step+1} →</button>`:''}</div>`;
function wireNav(){ROOT.querySelectorAll('#stepBody [data-go]').forEach(b=>b.onclick=()=>goStep(+b.dataset.go));}
function renderStepLight(){if(sim.step===3&&sim.anim){updateInvChart();return;}renderStep();}
function renderStep(){
  ROOT.querySelectorAll('#stepper button').forEach(b=>b.toggleAttribute('aria-current',false));
  const sb=ROOT.querySelector(`#stepper button[data-s="${sim.step}"]`);if(sb)sb.setAttribute('aria-current','step');
  if(!A)A=analyze();
  const body=$('#stepBody');
  body.innerHTML=[null,step1,step2,step3,step4][sim.step]()+navHTML();
  wireNav();
  ({2:wire2,3:wire3,1:wire1,4:wire1})[sim.step]?.();
}
function warnUndef(){return A.E?'':`<p class="warn">M est sur la distribution chargée : le champ n'y est pas défini. Déplacez M.</p>`;}

/* étape 1 */
function step1(){
  const d=A.d,s=sim.sys,c=sim.c,ok=s===d.rec;
  const T={
    sph:{def:[`r = OM : distance de O à M, r ∈ [0 ; +∞[ (m)`,`θ : angle entre l'axe Oz et OM, θ ∈ [0 ; π]`,`φ : angle entre Ox et OH, où H est le projeté de M sur le plan xOy, φ ∈ [0 ; 2π]`],
      conv:'x = r sinθ cosφ · y = r sinθ sinφ · z = r cosθ',
      base:[`${u('r')} : selon OM, vers l'extérieur`,`${u('θ')} : tangent au méridien (cercle passant par les pôles), vers les θ croissants`,`${u('φ')} : tangent au parallèle (cercle horizontal), vers les φ croissants`],
      dl:`dr ${u('r')} + r dθ ${u('θ')} + r sinθ dφ ${u('φ')}`,draw:'Sur la scène : l\'angle θ en bleu, l\'angle φ en cyan, le méridien et le parallèle passant par M en pointillés.'},
    cyl:{def:[`r : distance de M à l'axe Oz, r ∈ [0 ; +∞[ (m)`,`θ : angle entre Ox et OH, où H est le projeté de M sur xOy, θ ∈ [0 ; 2π]`,`z : cote de M (m)`],
      conv:'x = r cosθ · y = r sinθ · z = z. (r, θ) sont les coordonnées polaires de H dans le plan xOy.',
      base:[`${u('r')} : horizontal, s'éloigne de l'axe`,`${u('θ')} : horizontal, tangent au cercle d'axe Oz, vers les θ croissants`,`${u('z')} : selon l'axe`],
      dl:`dr ${u('r')} + r dθ ${u('θ')} + dz ${u('z')}`,draw:'Sur la scène : l\'angle θ en bleu, le cercle d\'axe Oz passant par M en pointillés.'},
    cart:{def:['x, y, z ∈ ℝ (m) : projections de M sur les trois axes'],conv:'La base (u_x, u_y, u_z) est la même en tout point.',
      base:[`${u('x')}, ${u('y')}, ${u('z')} : fixes, ne dépendent pas de M`],dl:`dx ${u('x')} + dy ${u('y')} + dz ${u('z')}`,draw:'Sur la scène : les projections de M sur les axes.'}}[s];
  return `<h3>Repère ${SYS[s].adj}</h3>
    <div class="rec"><span class="chip ${ok?'ok':'no'}">${ok?'Repère adapté':'Repère peu adapté'}</span><span class="small">Repère conseillé : <b>${SYS[d.rec].adj}</b>, car ${REC[d.rec]}</span>${ok?'':`<button class="btn" type="button" id="goRec">Passer en ${SYS[d.rec].adj}</button>`}</div>
    <dl class="formlist">
      <dt>M</dt><dd>${fmtC(s,c)}</dd>
      <dt>Définitions</dt><dd><ul style="margin:0;padding-left:18px">${T.def.map(x=>`<li>${x}</li>`).join('')}</ul></dd>
      <dt>Passage</dt><dd>${T.conv}</dd>
      <dt>Base locale</dt><dd><ul style="margin:0;padding-left:18px">${T.base.map(x=>`<li>${x}</li>`).join('')}</ul></dd>
      <dt>dl</dt><dd><span class="vec">dl</span> = ${T.dl}</dd>
    </dl>
    <p class="note">${T.draw} Attrapez M dans la scène pour le déplacer : les coordonnées suivent.</p>`;
}
function wire1(){const b=$('#goRec');if(b)b.onclick=()=>setSys(A.d.rec);const g=$('#goRec4');if(g)g.onclick=()=>setSys(A.d.rec);}

/* étape 2 */
function step2(){
  const L=planeList(),n=L.length;if(sim.pIdx>n)sim.pIdx=n;
  const known=pl=>!sim.quiz||!!sim.answers[akey(pl)];
  const lab={S:'Plan de symétrie',AS:'Plan d\'antisymétrie',N:'Ni symétrie ni antisymétrie'};
  const head=`<div class="steptop"><h3>Symétries, plan par plan</h3><label class="toggles"><input type="checkbox" id="quizTg" ${sim.quiz?'checked':''}>Mode entraînement</label></div>
    <p class="note">On teste les plans qui passent par M, formés par M et deux vecteurs de la base ${SYS[sim.sys].adj}. Seul un plan passant par M impose une direction à ${Ev}(M).</p>`;
  const tabs=`<div class="ptabs">${L.map((pl,i)=>`<button type="button" data-pi="${i}" aria-pressed="${i===sim.pIdx}">${pl.name}<i class="dot ${known(pl)?pl.verdict:'Q'}"></i></button>`).join('')}<button type="button" data-pi="${n}" aria-pressed="${sim.pIdx===n}">Bilan</button></div>`;
  if(sim.pIdx===n)return head+tabs+warnUndef()+bilan2(L,known);
  const pl=L[sim.pIdx],ans=sim.answers[akey(pl)],hide=!known(pl);
  const onAxis=pl.through&&((sim.sys==='cyl'&&sim.c.r<0.02)||(sim.sys==='sph'&&(sim.c.th<0.5||sim.c.th>179.5)));
  let ex='';
  if(hide)ex=`<p>Regardez la distribution de chaque côté du plan (la vue de profil aide). Est-ce un plan de symétrie (S), d'antisymétrie (AS) ou ni l'un ni l'autre (∅) ?</p>`;
  else if(pl.verdict==='S'&&pl.pairs.length&&pl.pairs[0].P.distanceTo(pl.pairs[0].P2)<1e-6)ex=`<p>Toutes les charges sont dans ${pl.name} : chacune est sa propre image dans le miroir. Le champ dE créé en M par une charge du plan est donc lui aussi dans le plan.</p>`;
  else if(pl.verdict==='S')ex=`<p>Chaque charge dq en P a une jumelle identique dq en P′, symétrique de P par rapport à ${pl.name}. En M, les composantes de dE₁ et dE₂ perpendiculaires au plan se compensent : leur somme reste dans le plan.</p>`;
  else if(pl.verdict==='AS')ex=`<p>À dq en P correspond −dq en P′. Les composantes de dE₁ et dE₂ parallèles au plan se compensent : leur somme est perpendiculaire au plan.</p>`;
  else{const pr=pl.pairs&&pl.pairs[sim.pairIdx%pl.pairs.length];ex=`<p>Contre-exemple sur la scène : P porte une charge, mais son symétrique P′ ${pr&&Math.abs(pr.q2)<1e-12?'n\'est pas chargé':'porte une charge différente'}. La distribution n'est pas la même de chaque côté du plan.</p>`;}
  let conseq='';
  if(!hide){if(!pl.through)conseq=`${pl.name} ne passe pas par M : il ne fixe pas la direction de ${Ev}(M). Il relie seulement le champ en M à celui au point symétrique M′${pl.key==='z0'&&pl.verdict==='S'?' (ici : E<sub>z</sub>(−z) = −E<sub>z</sub>(z))':''}.`;
    else conseq=pl.verdict==='S'?`${Ev}(M) appartient à ${pl.name} ⇒ pas de composante selon la normale : E<sub>${pl.kn}</sub> = 0.`
      :pl.verdict==='AS'?`${Ev}(M) est perpendiculaire à ${pl.name} ⇒ ${Ev}(M) = E<sub>${pl.kn}</sub> ${u(pl.kn)}.`:`${pl.name} ne donne aucune information sur ${Ev}(M).`;}
  const np=pl.pairs?pl.pairs.length:0;
  const prBtn=!hide&&np>1?`<button class="btn" type="button" data-view="pair">Autre paire de charges (${sim.pairIdx%np+1}/${np})</button>`:'';
  const quiz=sim.quiz?`<div class="quizrow"><span class="small">Votre réponse :</span><span class="quiz">${['S','AS','N'].map(v=>`<button type="button" data-ans="${v}" aria-pressed="${ans===v}">${{S:'S',AS:'AS',N:'∅'}[v]}</button>`).join('')}</span>${ans?`<span class="chip ${ans===pl.verdict?'ok':'no'}">${ans===pl.verdict?'Correct':'Faux'}</span>`:''}</div>`:'';
  const nxt=sim.pIdx+1<n?L[sim.pIdx+1].name:'Bilan';
  return head+tabs+warnUndef()+`<div class="pcard">
    <p class="pt"><b>${pl.name}</b> = ${pl.html}${pl.through?` <span class="note">· normale ${u(pl.kn)}</span>`:''}</p>
    <p><b>Où est-il ?</b> C'est le ${pl.desc}</p>
    ${onAxis?`<p class="warn">M est sur l'axe Oz : ${u('r')} et ${u('θ')} ne sont pas définis de façon unique. Une infinité de plans verticaux contenant Oz passent par M ; la scène en montre un.</p>`:''}
    <div class="pbtns"><button class="btn" type="button" data-view="edge">Vue de profil</button><button class="btn" type="button" data-view="face">Vue de face</button><button class="btn" type="button" data-view="oblique">Vue 3/4</button>${prBtn}</div>
    <p class="note">De profil, le plan se réduit à une droite : pour un plan de symétrie, la distribution est la même de chaque côté, comme dans un miroir.</p>
    ${quiz}
    ${hide?`<div class="explain">${ex}</div>`:`<div class="explain ${pl.verdict}"><p><span class="chip ${pl.verdict}">${lab[pl.verdict]}</span></p>${ex}</div><p class="concl">${conseq}</p>`}
    ${pl.through?`<label class="toggles"><input type="checkbox" data-show="${pl.key}" ${sim.shown[pl.key]!==false?'checked':''}>Utiliser ${pl.name} dans le bilan</label>`:''}
    <div class="pnav">${sim.pIdx>0?`<button class="btn" type="button" data-pi="${sim.pIdx-1}">← ${L[sim.pIdx-1].name}</button>`:'<span></span>'}<button class="btn" type="button" data-pi="${sim.pIdx+1}">${nxt} →</button></div>
  </div>`;
}
function bilan2(L,known){
  const thr=L.filter(p=>p.through),used=thr.filter(p=>sim.shown[p.key]!==false),allowedU=[true,true,true];
  used.forEach(pl=>{if(pl.verdict==='S')allowedU[pl.k]=false;else if(pl.verdict==='AS')allowedU.forEach((v,i)=>allowedU[i]=v&&i===pl.k);});
  const lab={S:'Symétrie',AS:'Antisymétrie',N:'Aucune'};
  const rows=thr.map(pl=>`<li class="prow"><input type="checkbox" data-show="${pl.key}" ${sim.shown[pl.key]!==false?'checked':''} aria-label="Utiliser ${pl.name}">
    <button class="pname" type="button" data-pi="${L.indexOf(pl)}">${pl.name} = ${pl.html}</button>${known(pl)?`<span class="chip ${pl.verdict}">${lab[pl.verdict]}</span>`:'<span class="chip q">à faire</span>'}</li>`).join('');
  const answeredAll=used.every(known),missing=JSON.stringify(allowedU)!==JSON.stringify(A.allowed);
  let concl;
  if(!used.length)concl=`<p class="note">Cochez au moins un plan pour conclure.</p>`;
  else if(!answeredAll)concl=`<p class="note">Répondez pour chaque plan coché pour voir la conclusion.</p>`;
  else concl=`<p class="concl">Avec les plans cochés : ${dirText(allowedU,A.names)}</p>${missing?`<p class="note">Un plan non coché apporte encore une information.</p>`:''}`;
  let num='';
  if(A.E&&answeredAll&&used.length){const nm=A.E.length(),comps=A.B.map(b=>A.E.dot(b));
    num=`<p class="check">Champ calculé en M : ${comps.map((x,i)=>`E<sub>${A.names[i]}</sub> ${Math.abs(x)<1e-4*Math.max(nm,1e-12)?'≈ 0':'= '+sci(x,3)}`).join(' · ')}</p>`;}
  return `<div class="pcard"><p class="small">Les plans cochés sont superposés sur la scène. Chaque plan de symétrie supprime la composante selon sa normale ; un plan d'antisymétrie ne garde que celle-là.</p><ul class="prows">${rows}</ul>${concl}${num}</div>`;
}

function wire2(){
  $('#quizTg').onchange=e=>{sim.quiz=e.target.checked;buildDyn();renderStep();};
  ROOT.querySelectorAll('#stepBody [data-pi]').forEach(b=>b.onclick=()=>{sim.pIdx=+b.dataset.pi;sim.pairIdx=0;buildDyn();renderStep();autoView();});
  ROOT.querySelectorAll('#stepBody [data-show]').forEach(i=>i.onchange=()=>{sim.shown[i.dataset.show]=i.checked;buildDyn();renderStep();});
  ROOT.querySelectorAll('#stepBody [data-ans]').forEach(b=>b.onclick=()=>{sim.answers[akey(planeList()[sim.pIdx])]=b.dataset.ans;buildDyn();renderStep();});
  ROOT.querySelectorAll('#stepBody [data-view]').forEach(b=>b.onclick=()=>{const v=b.dataset.view;if(v==='pair'){sim.pairIdx++;buildDyn();renderStep();}else viewPlane(planeList()[sim.pIdx],v);});
}

/* étape 3 */
function invCurve(){
  const vd=SYS[sim.sys].vars[sim.inv],xs=[],ys=[];
  for(let k=0;k<=90;k++){const x=vd.min+(vd.max-vd.min)*k/90,E=A.d.E(fromC(sim.sys,{...sim.c,[vd.k]:x}),A.p);xs.push(x);ys.push(E?E.length():NaN);}
  return {vd,xs,ys};
}
let invCache=null;
function step3(){
  const n=A.names,i=sim.inv,vd=SYS[sim.sys].vars[i];sim.tested[sim.sys+i]=true;
  invCache=invCurve();
  const kind=invTransform(sim.sys,i,sim.c).kind;
  const tdesc=kind==='T'?(sim.sys==='sph'?'M glisse le long de la demi-droite (OM) : translation selon '+u('r'):sim.sys==='cyl'&&i===0?'M s\'éloigne de l\'axe : translation selon '+u('r'):`translation de M selon ${u(n[i])}`)
    :kind==='Rz'?'rotation de M autour de l\'axe Oz':'rotation de M autour d\'un axe passant par O, perpendiculaire au plan méridien : M glisse le long du méridien';
  const inv=!A.keep[i],word=kind==='T'?'translation':'rotation';
  const ys=invCache.ys.filter(isFinite),mn=Math.min(...ys),mx=Math.max(...ys),flat=ys.length&&(mx-mn)<=5e-3*Math.max(mx,1e-12);
  const btn=j=>{const t=sim.tested[sim.sys+j],st=!t?'<span class="chip q">à tester</span>':A.keep[j]?'<span class="chip no">dépend</span>':'<span class="chip ok">invariant</span>';
    return `<button type="button" data-var="${j}" aria-pressed="${j===i}">${n[j]} varie ${st}</button>`;};
  const allT=[0,1,2].every(j=>sim.tested[sim.sys+j]);
  return `<h3>Invariances</h3>
    <p class="note" style="margin-top:4px">On fait varier une seule coordonnée de M, les deux autres restent fixes. Si la distribution est inchangée par ce déplacement, M « voit » toujours la même chose et la norme de E ne varie pas.</p>
    ${warnUndef()}<div class="varbtns">${[0,1,2].map(btn).join('')}</div>
    <div class="explain ${inv?'S':'AS'}"><p><b>${vd.l} varie</b> : ${tdesc}.</p>
      <p>${inv?`La distribution est inchangée par cette ${word} ⇒ E ne dépend pas de ${n[i]}.`:`Cette ${word} change la position de M par rapport aux charges ⇒ on garde ${n[i]} : E dépend de ${n[i]}.`}</p>
      ${!inv&&flat?`<p class="note">Cas particulier : sur ce trajet |E| ne varie pas (champ nul ou constant dans cette région), mais la distribution n'est pas invariante. Par la méthode, on garde ${n[i]}.</p>`:''}</div>
    <div><canvas id="invChart" height="150" aria-label="Norme de E le long du trajet"></canvas>
    <p class="note" style="margin:4px 0 0">|E| le long du trajet bleu de la scène ; le point marque la position actuelle de M. ${flat?'Mesure : |E| constant ✓':`Mesure : |E| varie de ${sci(mn,3)} à ${sci(mx,3)} u.a.`}</p></div>
    <button class="btn" type="button" id="animBtn">${sim.anim?'■ Arrêter':'▶ Faire varier '+vd.l+' (animation)'}</button>
    ${allT?`<p class="concl">Bilan dans le repère ${SYS[sim.sys].adj} : ${varsText(A.keep,n)}</p>`:`<p class="note">Testez les trois coordonnées pour obtenir le bilan.</p>`}`;
}
function updateInvChart(){
  const cv=$('#invChart');if(!cv||!invCache)return;const C=tokens(),W=cv.clientWidth,H=150,dpr=Math.min(window.devicePixelRatio||1,2);
  cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+'px';const ctx=cv.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  const {vd,xs,ys}=invCache,fy=ys.filter(isFinite),mx=Math.max(...fy,1e-12)*1.12,m={l:12,r:12,t:12,b:24},pw=W-m.l-m.r,ph=H-m.t-m.b;
  const X=x=>m.l+(x-vd.min)/(vd.max-vd.min)*pw,Y=y=>m.t+ph-(y/mx)*ph;
  ctx.strokeStyle=C.line;ctx.beginPath();ctx.moveTo(m.l,m.t+ph);ctx.lineTo(m.l+pw,m.t+ph);ctx.stroke();
  ctx.fillStyle=C.muted;ctx.font='11px "JetBrains Mono", monospace';ctx.textBaseline='top';ctx.textAlign='left';ctx.fillText(`${vd.l} = ${vd.deg?vd.min+'°':fx(vd.min,1)}`,m.l,m.t+ph+6);ctx.textAlign='right';ctx.fillText(`${vd.deg?vd.max+'°':fx(vd.max,1)}`,m.l+pw,m.t+ph+6);
  ctx.textAlign='left';ctx.fillText('|E|',m.l+2,0);
  ctx.strokeStyle=C.c1;ctx.lineWidth=2;ctx.beginPath();let st=false;xs.forEach((x,k)=>{const y=ys[k];if(!isFinite(y)){st=false;return;}if(!st){ctx.moveTo(X(x),Y(y));st=true;}else ctx.lineTo(X(x),Y(y));});ctx.stroke();
  const cur=sim.c[vd.k],E=A.E;if(E){ctx.fillStyle=C.fg;ctx.beginPath();ctx.arc(X(cur),Y(E.length()),4.5,0,7);ctx.fill();}
  ctx.strokeStyle=C.fg;ctx.globalAlpha=0.35;ctx.beginPath();ctx.moveTo(X(cur),m.t);ctx.lineTo(X(cur),m.t+ph);ctx.stroke();ctx.globalAlpha=1;
}
function wire3(){
  ROOT.querySelectorAll('[data-var]').forEach(b=>b.onclick=()=>{stopAnim();sim.inv=+b.dataset.var;buildDyn();renderStep();});
  $('#animBtn').onclick=()=>{if(sim.anim){stopAnim();renderStep();}else startAnim();};
  updateInvChart();
}
function startAnim(){
  const vd=SYS[sim.sys].vars[sim.inv],from=sim.c[vd.k],t0=performance.now(),dur=4500;
  sim.anim={k:vd.k,from};renderStep();
  const tick=now=>{if(!sim.anim)return;const f=(now-t0)/dur;
    if(f>=1){sim.c[vd.k]=from;stopAnim();syncM();buildDyn();renderStep();return;}
    const s=0.5-0.5*Math.cos(2*Math.PI*f);sim.c[vd.k]=vd.min+(vd.max-vd.min)*s;
    syncM();buildDyn();updateInvChart();requestAnimationFrame(tick);};
  requestAnimationFrame(tick);
}
function stopAnim(){if(sim.anim){sim.anim=null;}}

/* étape 4 */
function gaussOk(a){const dirs=[0,1,2].filter(i=>a.allowed[i]),vars=[0,1,2].filter(i=>a.keep[i]);return dirs.length===1&&vars.length===1&&dirs[0]===vars[0];}
function step4(){
  const a=A,n=a.names,dirs=[0,1,2].filter(i=>a.allowed[i]),vars=[0,1,2].filter(i=>a.keep[i]),ok=gaussOk(a);
  const c1=dirs.length===1,c2=vars.length===1,c3=c1&&c2&&dirs[0]===vars[0];
  const li=(b,t)=>`<li><span class="chip ${b?'ok':'no'}">${b?'✓':'✗'}</span><span>${t}</span></li>`;
  let out=`<h3>Théorème de Gauss</h3>${warnUndef()}
    <p class="note" style="margin-top:4px">Gauss n'est utilisable que si le champ a une seule direction et ne dépend que d'une seule variable, la même que celle de son vecteur unitaire.</p>
    <ul class="conds">${li(c1,`Une seule direction : ${dirText(a.allowed,n)}`)}${li(c2,`Une seule variable : ${varsText(a.keep,n)}`)}${li(c3,c3?`La variable ${n[vars[0]]} correspond à ${u(n[dirs[0]])}`:'La variable doit correspondre à la direction')}</ul>`;
  if(!a.E)return out;
  if(ok){const g=a.d.gauss&&a.d.gauss(a.p,a.P);
    if(!g)return out+`<p class="note">Cas non traité ici.</p>`;
    out+=`<p class="verdict ok">Gauss utilisable : ${Ev}(M) = E(${n[vars[0]]}) ${u(n[dirs[0]])}</p><p>${g.gtxt}</p>
      <div class="tablewrap"><table class="regions"><thead><tr><th>Région</th><th>Q<sub>int</sub></th><th>E</th></tr></thead><tbody>${g.rows.map((r,i)=>`<tr class="${i===g.active?'on':''}"><td>${r.c}</td><td>${r.q}</td><td>${r.e}</td></tr>`).join('')}</tbody></table></div>${g.extra||''}
      <p class="note">On égalise le flux Φ et Q<sub>int</sub>/ε<sub>0</sub>. La ligne surlignée est la région où se trouve M : déplacez M pour changer de région.</p>`;
  }else{
    out+=`<p class="verdict no">Gauss non utilisable ici</p>`;
    if(sim.sys!==a.d.rec)out+=`<p>Dans le repère ${SYS[sim.sys].adj}, le champ n'a pas une forme assez simple. <button class="btn" type="button" id="goRec4">Passer en ${SYS[a.d.rec].adj}</button></p>`;
    else if(a.d.nog)out+=`<div>${a.d.nog}</div>`;
  }
  return out;
}

/* ================= ONGLET 2 : coordonnées ================= */
const coordView=new View3D($('#coordView'),{az:0.55,el:0.5,dist:13});
const CS={
  cart:{pos:[{id:'a',label:'x',min:-3,max:3,step:0.1,def:1.2},{id:'b',label:'y',min:-3,max:3,step:0.1,def:1.4},{id:'c',label:'z',min:-2,max:3,step:0.1,def:1}],
    inc:[{id:'da',label:'dx',min:0.2,max:1.6,step:0.05,def:0.8},{id:'db',label:'dy',min:0.2,max:1.6,step:0.05,def:0.6},{id:'dc',label:'dz',min:0.2,max:1.6,step:0.05,def:0.7}],
    P:(x,y,z)=>V3(x,y,z),conv:s=>[s.a,s.b,s.c,s.da,s.db,s.dc],
    edges:['dx','dy','dz'],basis:(x,y,z)=>[[V3(1,0,0),'x'],[V3(0,1,0),'y'],[V3(0,0,1),'z']],
    faces:[['dS₃ = dy dz u_x (x fixé)',0],['dS₂ = dx dz u_y (y fixé)',1],['dS₁ = dx dy u_z (z fixé)',2]],
    forms:{om:`x ${u('x')} + y ${u('y')} + z ${u('z')}`,dl:`dx ${u('x')} + dy ${u('y')} + dz ${u('z')}`,dt:'dx dy dz',
      ds:`dx dy ${u('z')} ; dx dz ${u('y')} ; dy dz ${u('x')}`,dom:'x, y, z ∈ ℝ, en m'},
    vol:(x,y,z,dx,dy,dz)=>[dx*dy*dz,dx*dy*dz]},
  cyl:{pos:[{id:'a',label:'r',min:0.5,max:3.5,step:0.05,def:2},{id:'b',label:'θ',min:0,max:360,step:1,def:30,unit:'°',fmt:v=>v.toFixed(0)},{id:'c',label:'z',min:-2,max:3,step:0.1,def:0.8}],
    inc:[{id:'da',label:'dr',min:0.2,max:1.6,step:0.05,def:0.7},{id:'db',label:'dθ',min:3,max:70,step:1,def:25,unit:'°',fmt:v=>v.toFixed(0)},{id:'dc',label:'dz',min:0.2,max:1.6,step:0.05,def:0.8}],
    P:(r,t,z)=>V3(r*Math.cos(t),r*Math.sin(t),z),conv:s=>[s.a,s.b*DEG,s.c,s.da,s.db*DEG,s.dc],
    edges:['dr','r dθ','dz'],basis:(r,t)=>[[V3(Math.cos(t),Math.sin(t),0),'r'],[V3(-Math.sin(t),Math.cos(t),0),'θ'],[V3(0,0,1),'z']],
    faces:[['dS = r dθ dz u_r (r fixé)',0],['dS = dr dz u_θ (θ fixé)',1],['dS = r dr dθ u_z (z fixé)',2]],
    forms:{om:`r ${u('r')} + z ${u('z')}`,dl:`dr ${u('r')} + r dθ ${u('θ')} + dz ${u('z')}`,dt:'r dr dθ dz',
      ds:`r dr dθ ${u('z')} ; dr dz ${u('θ')} ; r dθ dz ${u('r')}`,dom:'r ∈ [0 ; +∞[ (m), θ ∈ [0 ; 2π] (rad), z ∈ ℝ (m)'},
    vol:(r,t,z,dr,dt,dz)=>[r*dr*dt*dz,((r+dr)**2-r*r)/2*dt*dz]},
  sph:{pos:[{id:'a',label:'r',min:0.8,max:3.5,step:0.05,def:2.6},{id:'b',label:'θ',min:10,max:140,step:1,def:50,unit:'°',fmt:v=>v.toFixed(0)},{id:'c',label:'φ',min:0,max:360,step:1,def:30,unit:'°',fmt:v=>v.toFixed(0)}],
    inc:[{id:'da',label:'dr',min:0.2,max:1.4,step:0.05,def:0.7},{id:'db',label:'dθ',min:3,max:40,step:1,def:20,unit:'°',fmt:v=>v.toFixed(0)},{id:'dc',label:'dφ',min:3,max:70,step:1,def:28,unit:'°',fmt:v=>v.toFixed(0)}],
    P:(r,t,p)=>V3(r*Math.sin(t)*Math.cos(p),r*Math.sin(t)*Math.sin(p),r*Math.cos(t)),conv:s=>[s.a,s.b*DEG,s.c*DEG,s.da,s.db*DEG,s.dc*DEG],
    edges:['dr','r dθ','r sinθ dφ'],basis:(r,t,p)=>[[V3(Math.sin(t)*Math.cos(p),Math.sin(t)*Math.sin(p),Math.cos(t)),'r'],[V3(Math.cos(t)*Math.cos(p),Math.cos(t)*Math.sin(p),-Math.sin(t)),'θ'],[V3(-Math.sin(p),Math.cos(p),0),'φ']],
    faces:[['dS = r² sinθ dθ dφ u_r (r fixé)',0],['dS = r sinθ dr dφ u_θ (θ fixé)',1],['dS = r dr dθ u_φ (φ fixé)',2]],
    forms:{om:`r ${u('r')}`,dl:`dr ${u('r')} + r dθ ${u('θ')} + r sinθ dφ ${u('φ')}`,dt:'r² sinθ dr dθ dφ',
      ds:`r² sinθ dθ dφ ${u('r')} ; r sinθ dr dφ ${u('θ')} ; r dr dθ ${u('φ')}`,dom:'r ∈ [0 ; +∞[ (m), θ ∈ [0 ; π], φ ∈ [0 ; 2π] (rad)'},
    vol:(r,t,p,dr,dt,dp)=>[r*r*Math.sin(t)*dr*dt*dp,((r+dr)**3-r**3)/3*(Math.cos(t)-Math.cos(t+dt))*dp]},
};
const coordState={sys:'cyl',vals:{cart:{},cyl:{},sph:{}},face:-1};
function blockGeom(P,lo,d,n=14){
  const pos=[],idx=[];
  for(let ax=0;ax<3;ax++)for(const s of [0,1]){
    const o=[0,1,2].filter(k=>k!==ax), base=pos.length/3;
    for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const t=[0,0,0];t[ax]=s;t[o[0]]=i/n;t[o[1]]=j/n;const p=P(lo[0]+t[0]*d[0],lo[1]+t[1]*d[1],lo[2]+t[2]*d[2]);pos.push(p.x,p.y,p.z);}
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=base+i*(n+1)+j;idx.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2);}
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;
}
function faceGeom(P,lo,d,ax,n=14){
  const pos=[],idx=[],o=[0,1,2].filter(k=>k!==ax);
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const t=[0,0,0];t[ax]=1;t[o[0]]=i/n;t[o[1]]=j/n;const p=P(lo[0]+t[0]*d[0],lo[1]+t[1]*d[1],lo[2]+t[2]*d[2]);pos.push(p.x,p.y,p.z);}
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=i*(n+1)+j;idx.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);return g;
}
function edgeCurve(P,lo,d,ax,fixed,n=30){const p=[];for(let i=0;i<=n;i++){const t=[...fixed];t[ax]=i/n;p.push(P(lo[0]+t[0]*d[0],lo[1]+t[1]*d[1],lo[2]+t[2]*d[2]));}return p;}
function setupCoord(){
  const s=CS[coordState.sys], v=coordState.vals[coordState.sys];
  ROOT.querySelectorAll('#coordSys button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===coordState.sys));
  buildControls($('#coordPos'),'cp-'+coordState.sys,s.pos,v,buildCoord);
  buildControls($('#coordInc'),'ci-'+coordState.sys,s.inc,v,buildCoord);
  const f=$('#coordFace'); f.innerHTML=''; f.add(new Option('Aucune','-1')); s.faces.forEach(([l,i])=>f.add(new Option(l,i)));
  f.value=String(coordState.face); buildCoord();
}
ROOT.querySelectorAll('#coordSys button').forEach(b=>b.onclick=()=>{coordState.sys=b.dataset.v;setupCoord();});
$('#coordFace').onchange=e=>{coordState.face=+e.target.value;buildCoord();};
function buildCoord(){
  const s=CS[coordState.sys], v=coordState.vals[coordState.sys], C=tokens(), V=coordView;
  const [a,b,c,da,db,dc]=s.conv(v), lo=[a,b,c], d=[da,db,dc], P=s.P;
  V.clear(); V.setBg(C.scene); drawAxes(V,C,4.2);
  const M=P(a,b,c);
  // constructions
  if(coordState.sys==='cart'){V.add(lineOf([V3(a,b,0),M],C.muted,0.6));V.add(lineOf([V3(a,0,0),V3(a,b,0),V3(0,b,0)],C.muted,0.6));}
  if(coordState.sys==='cyl'){V.add(lineOf([V3(0,0,0),V3(a*Math.cos(b),a*Math.sin(b),0),M],C.muted,0.6));V.add(lineOf([V3(0,0,c),M],C.muted,0.4));
    V.add(lineOf(arc(V3(0,0,0),V3(1,0,0),V3(0,1,0),0.9,0,b),C.fg,0.8));V.label('θ',V3(1.15*Math.cos(b/2),1.15*Math.sin(b/2),0));}
  if(coordState.sys==='sph'){const h=V3(Math.cos(c),Math.sin(c),0);
    V.add(lineOf([V3(0,0,0),M],C.muted,0.7));V.add(lineOf([V3(0,0,0),h.clone().multiplyScalar(a*Math.sin(b)),M],C.muted,0.45));
    V.add(lineOf(arc(V3(0,0,0),V3(0,0,1),h,1,0,b),C.fg,0.8));V.label('θ',V3(0,0,1).multiplyScalar(1.25*Math.cos(b/2)).addScaledVector(h,1.25*Math.sin(b/2)));
    V.add(lineOf(arc(V3(0,0,0),V3(1,0,0),V3(0,1,0),0.8,0,c),C.fg,0.8));V.label('φ',V3(1.05*Math.cos(c/2),1.05*Math.sin(c/2),0));}
  // bloc
  const blk=new THREE.Mesh(blockGeom(P,lo,d),MAT.solid(C.c1,0.22)); blk.renderOrder=2; V.add(blk);
  for(let ax=0;ax<3;ax++){const o=[0,1,2].filter(k=>k!==ax);[[0,0],[0,1],[1,0],[1,1]].forEach(([i,j])=>{const f=[0,0,0];f[o[0]]=i;f[o[1]]=j;if(i||j)V.add(lineOf(edgeCurve(P,lo,d,ax,f),C.c1,0.45));});}
  const ec=[C.pos,C.c3,C.gauss];
  for(let ax=0;ax<3;ax++){const pts=edgeCurve(P,lo,d,ax,[0,0,0]);const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,0.03,8,false);V.add(new THREE.Mesh(g,MAT.basic(ec[ax])));
    const mid=pts[15], out=mid.clone().sub(P(lo[0]+d[0]/2,lo[1]+d[1]/2,lo[2]+d[2]/2)).normalize();V.label(s.edges[ax],mid.clone().addScaledVector(out,0.38),'');
  }
  if(coordState.face>=0){const ax=coordState.face, fm=new THREE.Mesh(faceGeom(P,lo,d,ax),MAT.basic(C.gauss,0.55));fm.renderOrder=3;V.add(fm);
    const t=[0.5,0.5,0.5];t[ax]=1;const ctr=P(lo[0]+t[0]*d[0],lo[1]+t[1]*d[1],lo[2]+t[2]*d[2]);const n=s.basis(lo[0]+t[0]*d[0],lo[1]+t[1]*d[1],lo[2]+t[2]*d[2])[ax][0];
    V.add(arrow(ctr,n,0.8,C.gauss,0.025));V.label('dS',ctr.clone().addScaledVector(n,1.05),'g');}
  V.add(ball(0.07,C.fg,M)); V.label('M',M.clone().add(V3(0,0,-0.3)));
  s.basis(a,b,c).forEach(([e,n])=>{V.add(arrow(M,e,0.6,C.muted,0.013));});
  // formules
  const F=s.forms;
  $('#coordForms').innerHTML=`<dt>Position</dt><dd><span class="vec">OM</span> = ${F.om}</dd><dt>Déplacement</dt><dd><span class="vec">dl</span> = ${F.dl}</dd>
    <dt>Volume</dt><dd>dτ = ${F.dt} <span class="note">(m³)</span></dd><dt>Surfaces</dt><dd>${F.ds} <span class="note">(m²)</span></dd><dt>Domaines</dt><dd>${F.dom}</dd>`;
  const [ap,ex]=s.vol(a,b,c,da,db,dc), err=(ap-ex)/ex*100;
  $('#coordStats').innerHTML=`<div class="stat"><div class="k">dτ (formule)</div><div class="v">${fx(ap,4)}</div></div><div class="stat"><div class="k">Bloc exact</div><div class="v">${fx(ex,4)}</div></div><div class="stat"><div class="k">Écart</div><div class="v">${fx(err,2)} %</div></div>`;
  $('#coordNote').innerHTML=coordState.sys==='cart'?'En cartésien le bloc est un vrai pavé : la formule est exacte.':'La formule suppose des accroissements infiniment petits. Réduisez dr, dθ, dφ : l\'écart tend vers 0, c\'est ce que fait l\'intégrale.';
}
['cart','cyl','sph'].forEach(k=>[...CS[k].pos,...CS[k].inc].forEach(d=>coordState.vals[k][d.id]=d.def));

/* ================= ONGLET 3 : calculs de charges ================= */
function integ(f,A,B=[0,1],Cc=[0,1],n=[80,80,80]){
  const [na,nb,nc]=n, da=(A[1]-A[0])/na, db=(B[1]-B[0])/nb, dc=(Cc[1]-Cc[0])/nc; let s=0;
  for(let i=0;i<na;i++){const x=A[0]+(i+.5)*da;for(let j=0;j<nb;j++){const y=B[0]+(j+.5)*db;for(let k=0;k<nc;k++)s+=f(x,y,Cc[0]+(k+.5)*dc);}}
  return s*da*db*dc;
}
const N1=[400,1,1],N2=[200,200,1];
const PI=Math.PI;
const EX=[
  {id:'fil',src:'TD1 · Ex 1',title:'Charge d\'un fil fini',enonce:'Fil de longueur 2a, chargé uniformément avec λ (C·m⁻¹).',
    variants:[{key:'forme',label:'Forme',opts:[['rect','Rectiligne'],['plie','Plié à angle droit']]}],
    params:()=>[{id:'a',l:'a',u:'m',def:0.1},{id:'lam',l:'λ',u:'C·m⁻¹',def:2e-9}],
    solve(p,v){const Q=2*p.a*p.lam;
      const steps=v.forme==='rect'?[`Élément de charge : dq = λ dl, avec dl = dz le long du fil.`,`Bornes : le fil est centré sur O, z ∈ [−a ; a].`,`Q = ${iL('−a','a')} λ dz = λ [z]<sub>−a</sub><sup>a</sup> = 2aλ`]
        :[`Le fil plié donne deux segments de longueur a, l'un sur Ox, l'autre sur Oy.`,`dq = λ dx sur le premier, λ dy sur le second.`,`Q = ${iL('0','a')} λ dx + ${iL('0','a')} λ dy = aλ + aλ = 2aλ`];
      return {steps,res:[{f:'Q = 2aλ',v:Q,u:'C'}],chk:[['Q',Q,v.forme==='rect'?integ(()=>p.lam,[-p.a,p.a],...[[0,1],[0,1],N1]):2*integ(()=>p.lam,[0,p.a],[0,1],[0,1],N1)]],
        concl:'Même charge dans les deux cas : Q ne dépend que de la longueur de fil chargé, pas de sa forme.'};}},
  {id:'pave',src:'TD1 · Ex 2',title:'Charge d\'un pavé',enonce:'Pavé de côtés a (Ox), b (Oy), c (Oz), densité ρ(x,y,z).',
    variants:[{key:'dens',label:'Densité',opts:[['u','ρ₀ uniforme'],['n','A [2x/a − 1] cos(πy/b) z²/c²']]},{key:'orig',label:'Origine',opts:[['c','Au centre'],['k','À un coin']]}],
    params:v=>[{id:'a',l:'a',u:'m',def:0.2},{id:'b',l:'b',u:'m',def:0.1},{id:'c',l:'c',u:'m',def:0.3},v.dens==='u'?{id:'rho',l:'ρ₀',u:'C·m⁻³',def:1e-6}:{id:'A',l:'A',u:'C·m⁻³',def:1e-6}],
    solve(p,v){const {a,b,c}=p, cen=v.orig==='c';
      const X=cen?[-a/2,a/2]:[0,a],Y=cen?[-b/2,b/2]:[0,b],Z=cen?[-c/2,c/2]:[0,c];
      const bx=cen?['−a/2','a/2']:['0','a'],by=cen?['−b/2','b/2']:['0','b'],bz=cen?['−c/2','c/2']:['0','c'];
      if(v.dens==='u'){const Q=p.rho*a*b*c;return {steps:[`dτ = dx dy dz, bornes x ∈ [${bx}], y ∈ [${by}], z ∈ [${bz}].`.replace(/,(?=[^\s])/g,' ; '),`Q = ∭ ρ<sub>0</sub> dx dy dz = ρ<sub>0</sub> · a · b · c`,`Unité de ρ<sub>0</sub> : C·m⁻³.`],
        res:[{f:'Q = ρ₀ abc',v:Q,u:'C'}],chk:[['Q',Q,integ(()=>p.rho,X,Y,Z,[20,20,20])]],concl:'Avec une densité uniforme, la position de l\'origine ne change rien.'};}
      const rho=(x,y,z)=>p.A*(2*x/a-1)*Math.cos(PI*y/b)*z*z/(c*c);
      const Ix=cen?-a:0, Iy=cen?2*b/PI:0, Iz=cen?c/12:c/3, Q=p.A*Ix*Iy*Iz;
      return {steps:[`Les variables sont séparées : Q = A · I<sub>x</sub> · I<sub>y</sub> · I<sub>z</sub>. Unité de A : C·m⁻³ (crochet, cosinus et z²/c² sont sans dimension).`,
        `I<sub>x</sub> = ${iL(bx[0],bx[1])} (${fr('2x','a')} − 1) dx = [${fr('x²','a')} − x] = ${cen?'−a':'0'}`,
        `I<sub>y</sub> = ${iL(by[0],by[1])} cos(${fr('πy','b')}) dy = ${fr('b','π')} [sin(${fr('πy','b')})] = ${cen?fr('2b','π'):'0'}`,
        `I<sub>z</sub> = ${iL(bz[0],bz[1])} ${fr('z²','c²')} dz = [${fr('z³','3c²')}] = ${cen?fr('c','12'):fr('c','3')}`,
        `Q = A · ${cen?`(−a) · ${fr('2b','π')} · ${fr('c','12')}`:'0 · 0 · c/3'}`],
        res:[{f:cen?`Q = −${fr('Aabc','6π')}`:'Q = 0',v:Q,u:'C'}],chk:[['Q',Q,integ(rho,X,Y,Z,[40,40,40])]],
        concl:'L\'expression ρ(x,y,z) est attachée à un repère. Déplacer l\'origine change la distribution décrite par la même formule, donc la charge : un modèle non uniforme doit toujours être donné avec son repère.'};}},
  {id:'disque',src:'TD1 · Ex 3 · TD2 · Ex 4',title:'Charge d\'un disque',enonce:'Disque sans épaisseur d\'axe Oz, de rayon a, centré en O. dS = r dr dθ.',
    variants:[{key:'m',label:'Densité',opts:[['u','σ₀ uniforme'],['r','σ₀ a / r'],['s','σ₀ sin²θ']]}],
    params:()=>[{id:'a',l:'a',u:'m',def:0.05},{id:'s',l:'σ₀',u:'C·m⁻²',def:1e-6}],
    solve(p,v){const {a,s}=p;const B=`r ∈ [0 ; a], θ ∈ [0 ; 2π], dS = r dr dθ`;
      if(v.m==='u'){const Q=s*PI*a*a;return {steps:[B,`Q = σ<sub>0</sub> ${iL('0','a')} r dr ${iL('0','2π')} dθ = σ<sub>0</sub> · ${fr('a²','2')} · 2π`,`Unité de σ<sub>0</sub> : C·m⁻².`],res:[{f:'Q = πa²σ₀',v:Q,u:'C'}],chk:[['Q',Q,integ((r)=>s*r,[0,a],[0,2*PI],[0,1],N2)]]};}
      if(v.m==='r'){const Q=2*PI*a*a*s;return {steps:[B,`Q = ${iL('0','a')}${iL('0','2π')} σ<sub>0</sub> ${fr('a','r')} · r dr dθ : le r de dS compense le 1/r.`,`Q = σ<sub>0</sub> a · [r]<sub>0</sub><sup>a</sup> · 2π = 2πa²σ<sub>0</sub>`],res:[{f:'Q = 2πa²σ₀',v:Q,u:'C'}],chk:[['Q',Q,integ((r)=>s*a/r*r,[0,a],[0,2*PI],[0,1],N2)]],concl:'La densité diverge en r = 0, mais la charge reste finie.'};}
      const Q=s*PI*a*a/2;return {steps:[B,`Q = σ<sub>0</sub> ${iL('0','a')} r dr · ${iL('0','2π')} sin²θ dθ`,`sin²θ = ${fr('1 − cos 2θ','2')} ⇒ ${iL('0','2π')} sin²θ dθ = π`,`Q = σ<sub>0</sub> · ${fr('a²','2')} · π`],res:[{f:`Q = ${fr('πa²σ₀','2')}`,v:Q,u:'C'}],chk:[['Q',Q,integ((r,t)=>s*Math.sin(t)**2*r,[0,a],[0,2*PI],[0,1],N2)]]};}},
  {id:'cyl',src:'TD1 · Ex 4',title:'Cylindre plein, Q mesurée',enonce:'Cylindre d\'axe Oz, de rayon R, de hauteur h, de charge mesurée Q. On en déduit la densité pour chaque modèle.',
    variants:[{key:'m',label:'Modèle',opts:[['s','En surface, σ₀'],['v','En volume, ρ₀']]}],
    params:()=>[{id:'R',l:'R',u:'m',def:0.02},{id:'h',l:'h',u:'m',def:0.5},{id:'Q',l:'Q mesurée',u:'C',def:1e-9}],
    solve(p,v){const {R,h,Q}=p;
      if(v.m==='s'){const S=2*PI*R*h+2*PI*R*R, s=Q/S;return {steps:[`Surface totale = surface latérale + deux bases : S = 2πRh + 2πR²`,`Q = ∬ σ<sub>0</sub> dS = σ<sub>0</sub> (2πRh + 2πR²)`,`σ<sub>0</sub> = ${fr('Q','2πR(h + R)')}, en C·m⁻²`],res:[{f:'σ₀ = Q / [2πR(h + R)]',v:s,u:'C·m⁻²'}],
        chk:[['Q recalculée',Q,integ(()=>s*R,[0,2*PI],[0,h],[0,1],N2)+2*integ(r=>s*r,[0,R],[0,2*PI],[0,1],N2)]]};}
      const r0=Q/(PI*R*R*h);return {steps:[`dτ = r dr dθ dz`,`Q = ${iL('0','R')}${iL('0','2π')}${iL('0','h')} ρ<sub>0</sub> r dr dθ dz = ρ<sub>0</sub> · ${fr('R²','2')} · 2π · h`,`ρ<sub>0</sub> = ${fr('Q','πR²h')}, en C·m⁻³`],res:[{f:'ρ₀ = Q / (πR²h)',v:r0,u:'C·m⁻³'}],chk:[['Q recalculée',Q,integ(r=>r0*r,[0,R],[0,2*PI],[0,h],[60,60,4])]]};}},
  {id:'conc',src:'TD1 · Ex 5',title:'Sphères (ou cylindres) concentriques',enonce:'Deux objets concentriques de rayons R₁ < R₂, plongés dans le vide.',
    variants:[{key:'part',label:'Partie',opts:[['A','A : surfaces σ et −σ'],['B','B : volumes']]},{key:'geo',label:'Géométrie',opts:[['s','Sphères'],['c','Cylindres (hauteur h)']]}],
    params:v=>[...(v.part==='A'?[{id:'s',l:'σ',u:'C·m⁻²',def:1e-6}]:[{id:'rho',l:'ρ₀',u:'C·m⁻³',def:1e-6}]),{id:'R1',l:'R₁',u:'m',def:0.05},{id:'R2',l:'R₂',u:'m',def:0.1},...(v.geo==='c'?[{id:'h',l:'h',u:'m',def:0.3}]:[])],
    solve(p,v){const {R1,R2}=p;
      if(v.part==='A'&&v.geo==='s'){const Q=4*PI*p.s*(R1*R1-R2*R2);return {steps:[`Sphère creuse de rayon R : Q = σ · 4πR² (dS = R² sinθ dθ dφ, et ∬ sinθ dθ dφ = 4π).`,`Q = σ · 4πR<sub>1</sub>² + (−σ) · 4πR<sub>2</sub>²`],res:[{f:'Q = 4πσ (R₁² − R₂²)',v:Q,u:'C'}],chk:[['Q',Q,integ((t)=>p.s*R1*R1*Math.sin(t),[0,PI],[0,2*PI],[0,1],N2)-integ((t)=>p.s*R2*R2*Math.sin(t),[0,PI],[0,2*PI],[0,1],N2)]],concl:'Comme R₂ > R₁, la sphère extérieure l\'emporte : Q a le signe de −σ.'};}
      if(v.part==='A'){const Q=2*PI*p.s*p.h*(R1-R2);return {steps:[`Cylindre creux (surface latérale) : Q = σ · 2πRh (dS = R dθ dz).`,`Q = σ · 2πR<sub>1</sub>h − σ · 2πR<sub>2</sub>h`],res:[{f:'Q = 2πσh (R₁ − R₂)',v:Q,u:'C'}],chk:[['Q',Q,integ(()=>p.s*(R1-R2),[0,2*PI],[0,p.h],[0,1],N2)]]};}
      if(v.geo==='s'){const Q1=PI*p.rho*R1**3,Q2=4/3*PI*p.rho*(R2**3-R1**3);return {steps:[`dτ = r² sinθ dr dθ dφ ; l'intégrale angulaire vaut 4π.`,`Q<sub>1</sub> = ${iL('0','R₁')} ρ<sub>0</sub> ${fr('r','R₁')} · 4πr² dr = ${fr('4πρ₀','R₁')} · ${fr('R₁⁴','4')} = πρ<sub>0</sub>R<sub>1</sub>³`,`Q<sub>2</sub> = ρ<sub>0</sub> · ${fr('4','3')}π (R<sub>2</sub>³ − R<sub>1</sub>³)`,`Q = Q<sub>1</sub> + Q<sub>2</sub>`],
        res:[{f:'Q₁ = πρ₀R₁³',v:Q1,u:'C'},{f:'Q₂ = (4/3)πρ₀(R₂³ − R₁³)',v:Q2,u:'C'},{f:'Q = Q₁ + Q₂',v:Q1+Q2,u:'C'}],chk:[['Q',Q1+Q2,integ(r=>4*PI*r*r*(r<R1?p.rho*r/R1:p.rho),[0,R2],[0,1],[0,1],[4000,1,1])]]};}
      const Q1=2/3*PI*p.rho*R1*R1*p.h,Q2=p.rho*PI*(R2*R2-R1*R1)*p.h;return {steps:[`dτ = r dr dθ dz`,`Q<sub>1</sub> = ${iL('0','R₁')} ρ<sub>0</sub> ${fr('r','R₁')} · 2πr h dr = ${fr('2','3')}πρ<sub>0</sub>R<sub>1</sub>²h`,`Q<sub>2</sub> = ρ<sub>0</sub> π (R<sub>2</sub>² − R<sub>1</sub>²) h`],
        res:[{f:'Q₁ = (2/3)πρ₀R₁²h',v:Q1,u:'C'},{f:'Q₂ = πρ₀(R₂² − R₁²)h',v:Q2,u:'C'},{f:'Q = Q₁ + Q₂',v:Q1+Q2,u:'C'}],chk:[['Q',Q1+Q2,integ(r=>2*PI*r*p.h*(r<R1?p.rho*r/R1:p.rho),[0,R2],[0,1],[0,1],[4000,1,1])]]};}},
  {id:'demi',src:'TD1 · Ex 6 (DM)',title:'Demi-sphère, ρ = ρ₀ (r/R₀) cosθ φ/π',enonce:'Demi-sphère de centre O et de rayon R₀. dτ = r² sinθ dr dθ dφ.',
    variants:[{key:'h',label:'Demi-sphère',opts:[['inf','Inférieure (figure, z < 0)'],['sup','Supérieure (z > 0)']]}],
    params:()=>[{id:'R',l:'R₀',u:'m',def:0.1},{id:'rho',l:'ρ₀',u:'C·m⁻³',def:1e-6}],
    solve(p,v){const inf=v.h==='inf',R=p.R,sg=inf?-1:1,Q=sg*PI*p.rho*R**3/4;
      return {steps:[`Bornes : r ∈ [0 ; R<sub>0</sub>], φ ∈ [0 ; 2π], θ ∈ ${inf?'[π/2 ; π]':'[0 ; π/2]'}.`,`Q = ${fr('ρ₀','πR₀')} ${iL('0','R₀')} r³ dr · ${iL(inf?'π/2':'0',inf?'π':'π/2')} cosθ sinθ dθ · ${iL('0','2π')} φ dφ`,
        `${iL('0','R₀')} r³ dr = ${fr('R₀⁴','4')} ; ${iL(inf?'π/2':'0',inf?'π':'π/2')} cosθ sinθ dθ = [${fr('sin²θ','2')}] = ${inf?'−':''}${fr('1','2')} ; ${iL('0','2π')} φ dφ = 2π²`,
        `Q = ${fr('ρ₀','πR₀')} · ${fr('R₀⁴','4')} · (${inf?'−':''}${fr('1','2')}) · 2π²`],
        res:[{f:`Q = ${inf?'−':''}${fr('πρ₀R₀³','4')}`,v:Q,u:'C'}],chk:[['Q',Q,integ((r,t,f)=>p.rho*r/R*Math.cos(t)*f/PI*r*r*Math.sin(t),[0,R],inf?[PI/2,PI]:[0,PI/2],[0,2*PI],[60,60,60])]],
        concl:'cosθ change de signe entre les deux hémisphères : le choix du demi-espace donne le signe de Q.'};}},
  {id:'quart',src:'TD1 · Ex 7 (DM)',title:'Quart de cylindre, ρ = ρ₀ (r/R₀) cosθ (z/h)',enonce:'Quart de cylindre d\'axe Oz, rayon R₀, hauteur h, θ ∈ [0 ; π/2]. dτ = r dr dθ dz.',
    variants:[{key:'o',label:'Origine O',opts:[['c','Au milieu de la hauteur'],['b','En bas']]}],
    params:()=>[{id:'R',l:'R₀',u:'m',def:0.1},{id:'h',l:'h',u:'m',def:0.4},{id:'rho',l:'ρ₀',u:'C·m⁻³',def:1e-6}],
    solve(p,v){const c=v.o==='c',{R,h}=p,Q=c?0:p.rho*R*R*h/6,Z=c?[-h/2,h/2]:[0,h];
      return {steps:[`Q = ${fr('ρ₀','R₀ h')} ${iL('0','R₀')} r² dr · ${iL('0','π/2')} cosθ dθ · ${iL(c?'−h/2':'0',c?'h/2':'h')} z dz`,`${iL('0','R₀')} r² dr = ${fr('R₀³','3')} ; ${iL('0','π/2')} cosθ dθ = 1 ; ${iL(c?'−h/2':'0',c?'h/2':'h')} z dz = ${c?'0 (fonction impaire)':fr('h²','2')}`],
        res:[{f:c?'Q = 0':`Q = ${fr('ρ₀R₀²h','6')}`,v:Q,u:'C'}],chk:[['Q',Q,integ((r,t,z)=>p.rho*r/R*Math.cos(t)*z/h*r,[0,R],[0,PI/2],Z,[50,50,50])]],
        concl:c?'Charges positives en haut, négatives en bas : elles se compensent exactement.':'Avec l\'origine en bas, z ≥ 0 partout : la charge est positive.'};}},
  {id:'mod',src:'TD2bis · Ex 1',title:'Trois modèles de sphère, même Q',enonce:'Sphère de rayon R et de charge totale Q. On exprime la constante de chaque modèle en fonction de Q et R.',
    variants:[],params:()=>[{id:'Q',l:'Q',u:'C',def:1e-9},{id:'R',l:'R',u:'m',def:0.05}],
    solve(p){const {Q,R}=p,r0=3*Q/(4*PI*R**3),A1=Q/(4*PI*R),A2=5*Q/(4*PI*R**5),n=[6000,1,1];
      return {steps:[`a. ρ uniforme : Q = ρ<sub>0</sub> · ${fr('4','3')}πR³ ⇒ ρ<sub>0</sub> = ${fr('3Q','4πR³')}`,`b. ρ = A<sub>1</sub>/r² : Q = ${iL('0','R')} ${fr('A₁','r²')} 4πr² dr = 4πA<sub>1</sub>R ⇒ A<sub>1</sub> = ${fr('Q','4πR')}`,`c. ρ = A<sub>2</sub>r² : Q = ${iL('0','R')} A<sub>2</sub>r² · 4πr² dr = ${fr('4π','5')}A<sub>2</sub>R⁵ ⇒ A<sub>2</sub> = ${fr('5Q','4πR⁵')}`],
        res:[{f:'ρ₀ = 3Q / (4πR³)',v:r0,u:'C·m⁻³'},{f:'A₁ = Q / (4πR)',v:A1,u:'C·m⁻¹'},{f:'A₂ = 5Q / (4πR⁵)',v:A2,u:'C·m⁻⁵'}],
        chk:[['Q (modèle a)',Q,integ(r=>r0*4*PI*r*r,[0,R],[0,1],[0,1],n)],['Q (modèle b)',Q,integ(()=>A1*4*PI,[0,R],[0,1],[0,1],n)],['Q (modèle c)',Q,integ(r=>A2*4*PI*r**4,[0,R],[0,1],[0,1],n)]],
        concl:'Les trois champs sont identiques hors de la sphère (seule Q compte) et différents à l\'intérieur : comparez-les dans l\'onglet Champ E(r).'};}},
  {id:'ds22',src:'TD2bis · Ex 2 (annale 2022)',title:'Deux sphères concentriques',enonce:'Sphères de rayons R₁ < R₂ dans le vide.',
    variants:[{key:'part',label:'Partie',opts:[['A','A : σ₁ et σ₂ en surface'],['B','B : ρ₀ puis ρ₀(R₁ − r)/(R₁ − R₂)']]}],
    params:v=>v.part==='A'?[{id:'s1',l:'σ₁',u:'C·m⁻²',def:1e-6},{id:'s2',l:'σ₂',u:'C·m⁻²',def:-2e-7},{id:'R1',l:'R₁',u:'m',def:0.05},{id:'R2',l:'R₂',u:'m',def:0.1}]:[{id:'rho',l:'ρ₀',u:'C·m⁻³',def:1e-6},{id:'R1',l:'R₁',u:'m',def:0.05},{id:'R2',l:'R₂',u:'m',def:0.1}],
    solve(p,v){const {R1,R2}=p;
      if(v.part==='A'){const Q=4*PI*(p.s1*R1*R1+p.s2*R2*R2);return {steps:[`Chaque sphère creuse porte σ · 4πR².`,`Q = σ<sub>1</sub> · 4πR<sub>1</sub>² + σ<sub>2</sub> · 4πR<sub>2</sub>²`],res:[{f:'Q = 4π (σ₁R₁² + σ₂R₂²)',v:Q,u:'C'}],chk:[['Q',Q,4*PI*(p.s1*R1*R1+p.s2*R2*R2)]],concl:'Directions et variables (q. 2) : E(M) = E(r) u_r par les plans contenant (OM) et les rotations θ, φ.'};}
      const Q1=4/3*PI*p.rho*R1**3, br=R1*(R2**3-R1**3)/3-(R2**4-R1**4)/4, Q2=4*PI*p.rho/(R1-R2)*br;
      return {steps:[`Q<sub>1</sub> = ρ<sub>0</sub> · ${fr('4','3')}πR<sub>1</sub>³`,`Q<sub>2</sub> = ${fr('4πρ₀','R₁ − R₂')} ${iL('R₁','R₂')} (R<sub>1</sub> − r) r² dr`,`${iL('R₁','R₂')} (R<sub>1</sub>r² − r³) dr = ${fr('R₁(R₂³ − R₁³)','3')} − ${fr('R₂⁴ − R₁⁴','4')}`,`Q = Q<sub>1</sub> + Q<sub>2</sub>. La densité vaut 0 en R<sub>1</sub> et ρ<sub>0</sub> en R<sub>2</sub>.`],
        res:[{f:'Q₁ = (4/3)πρ₀R₁³',v:Q1,u:'C'},{f:'Q₂',v:Q2,u:'C'},{f:'Q = Q₁ + Q₂',v:Q1+Q2,u:'C'}],chk:[['Q',Q1+Q2,integ(r=>4*PI*r*r*(r<R1?p.rho:p.rho/(R1-R2)*(R1-r)),[0,R2],[0,1],[0,1],[6000,1,1])]]};}},
  {id:'coax',src:'TD2bis · Ex 3 (annale 2017-18)',title:'Câble coaxial : charge et neutralité',enonce:'Âme de rayon R₁ (ρ₁), isolant entre R₁ et R₂, gaine entre R₂ et R₃ (ρ₂). On calcule la charge sur une longueur h.',
    variants:[],params:()=>[{id:'r1',l:'ρ₁',u:'C·m⁻³',def:1e-3},{id:'r2',l:'ρ₂',u:'C·m⁻³',def:-2e-4},{id:'R1',l:'R₁',u:'m',def:0.001},{id:'R2',l:'R₂',u:'m',def:0.003},{id:'R3',l:'R₃',u:'m',def:0.0035},{id:'h',l:'h',u:'m',def:1}],
    solve(p){const {r1,r2,R1,R2,R3,h}=p,lam=PI*(r1*R1*R1+r2*(R3*R3-R2*R2)),r2n=-r1*R1*R1/(R3*R3-R2*R2);
      return {steps:[`Âme : Q<sub>âme</sub> = ρ<sub>1</sub> πR<sub>1</sub>² h`,`Gaine : Q<sub>gaine</sub> = ρ<sub>2</sub> π (R<sub>3</sub>² − R<sub>2</sub>²) h`,`Pour r ≥ R<sub>3</sub>, Gauss donne E(r) · 2πrh = (Q<sub>âme</sub> + Q<sub>gaine</sub>)/ε<sub>0</sub>. Champ nul ⇔ charge totale nulle.`,`ρ<sub>2</sub> = −ρ<sub>1</sub> ${fr('R₁²','R₃² − R₂²')}`],
        res:[{f:'Q = πh [ρ₁R₁² + ρ₂(R₃² − R₂²)]',v:lam*h,u:'C'},{f:'ρ₂ pour E = 0 si r ≥ R₃',v:r2n,u:'C·m⁻³'}],chk:[['Q',lam*h,integ(r=>2*PI*r*h*(r<R1?r1:r<R2?0:r<R3?r2:0),[0,R3],[0,1],[0,1],[7000,1,1])]]};}},
];
const exState={cur:'pave',vals:{},vars:{}};
EX.forEach(e=>{exState.vals[e.id]={};exState.vars[e.id]={};e.variants.forEach(v=>exState.vars[e.id][v.key]=v.opts[0][0]);});
(function(){const L=$('#exList');EX.forEach(e=>{const b=el('button','',`<span class="src">${e.src}</span><span class="t">${e.title}</span>`);b.type='button';b.dataset.id=e.id;b.onclick=()=>{exState.cur=e.id;renderEx();};L.append(b);});})();
function renderEx(){
  const e=EX.find(x=>x.id===exState.cur), vars=exState.vars[e.id], vals=exState.vals[e.id];
  ROOT.querySelectorAll('#exList button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===e.id));
  const ps=e.params(vars); ps.forEach(q=>{if(vals[q.id]===undefined)vals[q.id]=q.def;});
  const D=$('#exDetail');
  D.innerHTML=`<div class="card"><p class="eyebrow">${e.src}</p><h3>${e.title}</h3><p class="enonce">${e.enonce}</p>
    ${e.variants.length?`<div class="variants" style="margin-top:12px">${e.variants.map(v=>`<div><span class="vl">${v.label}</span><span class="seg" data-key="${v.key}">${v.opts.map(([k,l])=>`<button type="button" data-v="${k}" aria-pressed="${vars[v.key]===k}">${l}</button>`).join('')}</span></div>`).join('')}</div>`:''}
    <div class="numgrid" style="margin-top:14px">${ps.map(q=>`<label for="ex-${e.id}-${q.id}">${q.l} (${q.u})<input type="number" step="any" id="ex-${e.id}-${q.id}" data-id="${q.id}" value="${vals[q.id]}"></label>`).join('')}</div></div>
    <div class="card"><p class="eyebrow">Calcul</p><ol class="steps" id="exSteps"></ol></div>
    <div class="card result" id="exRes"></div>`;
  D.querySelectorAll('.seg').forEach(s=>s.querySelectorAll('button').forEach(b=>b.onclick=()=>{vars[s.dataset.key]=b.dataset.v;renderEx();}));
  D.querySelectorAll('input[type=number]').forEach(i=>i.oninput=()=>{const x=parseFloat(i.value);if(isFinite(x)){vals[i.dataset.id]=x;solveEx();}});
  solveEx();
}
function solveEx(){
  const e=EX.find(x=>x.id===exState.cur), vars=exState.vars[e.id], vals=exState.vals[e.id];
  let out; try{out=e.solve(vals,vars);}catch(err){$('#exRes').innerHTML='<p class="warn">Paramètres invalides.</p>';return;}
  $('#exSteps').innerHTML=out.steps.map(s=>`<li>${s}</li>`).join('');
  const chk=out.chk.map(([l,a,n])=>{const d=a===0?Math.abs(n):Math.abs((n-a)/a);const ok=a===0?Math.abs(n)<1e-6*Math.max(...Object.values(vals).map(Math.abs)):d<2e-3;
    return `<div class="check">Intégration numérique (${l}) : ${sci(n,4)} · ${ok?'<b>✓ accord avec le calcul</b>':'écart '+fx(d*100,2)+' %'}</div>`;}).join('');
  $('#exRes').innerHTML=`<p class="eyebrow" style="margin:0">Résultat</p>${out.res.map(r=>`<div class="res"><span class="f">${r.f}</span><span class="n">${sci(r.v,4)}</span><span class="u">${r.u}</span></div>`).join('')}${chk}${out.concl?`<p style="margin:4px 0 0">${out.concl}</p>`:''}`;
}

/* ================= ONGLET 4 : champ E(r) ================= */
const cm=0.01;
const sR=(id,l,def,min=1,max=12)=>({id,label:l,min,max,step:0.1,def,unit:'cm'});
const sD=(id,l,def,unit,min=-10,max=10,step=0.1)=>({id,label:l,min,max,step,def,unit});
const PL=[
  {id:'point',name:'Charge ponctuelle q',src:'Cours VII.1 · TD2 Ex 6',x:'r',params:()=>[sD('q','q',5,'nC')],dom:()=>[1,20],bnd:()=>[],
    series:p=>[{n:'E(r)',f:x=>K*p.q*1e-9/(x*cm)**2}],gauss:G.sph,rows:()=>[{c:'r > 0',q:'q',e:fr('q',`4π${e0} r²`)}]},
  {id:'fil',name:'Fil infini λ',src:'TD2 Ex 2 et 7',x:'r',params:()=>[sD('l','λ',5,'nC/m')],dom:()=>[0.5,20],bnd:()=>[],
    series:p=>[{n:'E(r)',f:x=>p.l*1e-9/(2*PI*EPS0*x*cm)}],gauss:G.cyl,rows:()=>[{c:'r > 0',q:'λh',e:fr('λ',`2π${e0} r`)}]},
  {id:'cylV',name:'Cylindre infini, ρ₀ en volume',src:'TD2 Ex 8',x:'r',params:()=>[sD('rho','ρ₀',5,'µC/m³'),sR('R','R',4)],dom:p=>[0,4*p.R],bnd:p=>[[p.R,'R']],
    series:p=>[{n:'E(r)',f:x=>{const r=x*cm,R=p.R*cm,q=p.rho*1e-6;return r<R?q*r/(2*EPS0):q*R*R/(2*EPS0*r);}}],gauss:G.cyl,rows:()=>[{c:'r < R',q:'ρ₀πr²h',e:fr('ρ₀ r',`2${e0}`)},{c:'r > R',q:'ρ₀πR²h',e:fr('ρ₀ R²',`2${e0} r`)}]},
  {id:'cylS',name:'Cylindre infini, σ₀ en surface',src:'TD2 Ex 1.1',x:'r',params:()=>[sD('s','σ₀',1,'µC/m²',-5,5),sR('R','R',4)],dom:p=>[0,4*p.R],bnd:p=>[[p.R,'R']],
    series:p=>[{n:'E(r)',f:x=>{const r=x*cm,R=p.R*cm;return r<R?0:p.s*1e-6*R/(EPS0*r);}}],gauss:G.cyl,rows:()=>[{c:'r < R',q:'0',e:'0'},{c:'r > R',q:'σ₀ 2πRh',e:fr('σ₀ R',`${e0} r`)}],
    note:'Le champ saute de σ₀/ε₀ en traversant la surface chargée.'},
  {id:'sphS',name:'Sphère, σ₀ en surface',src:'TD2 Ex 1.3',x:'r',params:()=>[sD('s','σ₀',1,'µC/m²',-5,5),sR('R','R',4)],dom:p=>[0,4*p.R],bnd:p=>[[p.R,'R']],
    series:p=>[{n:'E(r)',f:x=>{const r=x*cm,R=p.R*cm;return r<R?0:p.s*1e-6*R*R/(EPS0*r*r);}}],gauss:G.sph,rows:()=>SPH_MODES.S.rows,note:'Champ nul à l\'intérieur, saut de σ₀/ε₀ sur la surface.'},
  {id:'sphV',name:'Sphère, ρ₀ uniforme',src:'TD2 Ex 1.3 · TD2bis Ex 1a',x:'r',params:()=>[sD('rho','ρ₀',5,'µC/m³'),sR('R','R',4)],dom:p=>[0,4*p.R],bnd:p=>[[p.R,'R']],
    series:p=>[{n:'E(r)',f:x=>{const r=x*cm,R=p.R*cm,q=p.rho*1e-6;return r<R?q*r/(3*EPS0):q*R**3/(3*EPS0*r*r);}}],gauss:G.sph,rows:()=>SPH_MODES.V.rows,note:'Linéaire dedans, en 1/r² dehors, continu en r = R.'},
  {id:'sphRr',name:'Sphère, ρ = ρ₀ R / r',src:'TD2 Ex 1.3',x:'r',params:()=>[sD('rho','ρ₀',5,'µC/m³'),sR('R','R',4)],dom:p=>[0,4*p.R],bnd:p=>[[p.R,'R']],
    series:p=>[{n:'E(r)',f:x=>{const r=x*cm,R=p.R*cm,q=p.rho*1e-6;return r<R?q*R/(2*EPS0):q*R**3/(2*EPS0*r*r);}}],gauss:G.sph,rows:()=>SPH_MODES.Rr.rows,note:'Q<sub>int</sub> ∝ r² compense exactement le 1/r² de Gauss : le champ est constant à l\'intérieur.'},
  {id:'sph3',name:'Trois modèles de sphère, même Q',src:'TD2bis Ex 1',x:'r',params:()=>[sD('Q','Q',5,'nC'),sR('R','R',4)],dom:p=>[0,3*p.R],bnd:p=>[[p.R,'R']],
    series:p=>{const R=p.R*cm,Q=p.Q*1e-9;return [{n:'ρ₀ uniforme',f:x=>{const r=x*cm;return r<R?K*Q*r/R**3:K*Q/(r*r);}},{n:'A₁ / r²',f:x=>{const r=x*cm;return r<R?K*Q/(R*r):K*Q/(r*r);}},{n:'A₂ r²',f:x=>{const r=x*cm;return r<R?K*Q*r**3/R**5:K*Q/(r*r);}}];},
    cap:p=>2.2*K*p.Q*1e-9/(p.R*cm)**2,gauss:G.sph,
    rows:()=>[{c:'r < R (a)',q:'Q r³/R³',e:fr('Q r',`4π${e0} R³`)},{c:'r < R (b)',q:'Q r/R',e:fr('Q',`4π${e0} R r`)},{c:'r < R (c)',q:'Q r⁵/R⁵',e:fr('Q r³',`4π${e0} R⁵`)},{c:'r > R',q:'Q',e:fr('Q',`4π${e0} r²`)}],
    region:(x,p)=>x<p.R?-1:3,note:'Avec ρ₀ = 3Q/(4πR³), A₁ = Q/(4πR), A₂ = 5Q/(4πR⁵). Les trois courbes se rejoignent en r = R puis coïncident.'},
  {id:'sph2',name:'Deux sphères, σ₁ et σ₂',src:'TD2bis Ex 2 · partie A',x:'r',params:()=>[sD('s1','σ₁',1,'µC/m²',-5,5),sD('s2','σ₂',-0.5,'µC/m²',-5,5),sR('R1','R₁',3),sR('R2','R₂',6,1,15)],
    fix:p=>{p.R2=Math.max(p.R2,p.R1+0.5);},dom:p=>[0,2.2*p.R2],bnd:p=>[[p.R1,'R₁'],[p.R2,'R₂']],
    series:p=>[{n:'E(r)',f:x=>{const r=x*cm,R1=p.R1*cm,R2=p.R2*cm;return r<R1?0:r<R2?p.s1*1e-6*R1*R1/(EPS0*r*r):(p.s1*R1*R1+p.s2*R2*R2)*1e-6/(EPS0*r*r);}}],gauss:G.sph,
    rows:()=>[{c:'r < R₁',q:'0',e:'0'},{c:'R₁ < r < R₂',q:'4πR₁²σ₁',e:fr('σ₁R₁²',`${e0} r²`)},{c:'r > R₂',q:'4π(R₁²σ₁ + R₂²σ₂)',e:fr('σ₁R₁² + σ₂R₂²',`${e0} r²`)}]},
  {id:'coax',name:'Câble coaxial ρ₁, ρ₂',src:'TD2bis Ex 3 (annale 2017-18)',x:'r',
    params:()=>[sD('r1','ρ₁',5,'µC/m³'),sD('r2','ρ₂',-2,'µC/m³'),sR('R1','R₁',1,0.3,6),sR('R2','R₂',3,0.5,10),sR('R3','R₃',4,0.8,12),
      {id:'neu',type:'action',label:'Ajuster ρ₂ pour E = 0 si r ≥ R₃',run:p=>{PL_FIX.coax(p);p.r2=+(-p.r1*p.R1**2/(p.R3**2-p.R2**2)).toFixed(3);}}],
    fix:p=>PL_FIX.coax(p),dom:p=>[0,2.4*p.R3],bnd:p=>[[p.R1,'R₁'],[p.R2,'R₂'],[p.R3,'R₃']],
    series:p=>[{n:'E(r)',f:x=>{const r=x*cm,R1=p.R1*cm,R2=p.R2*cm,R3=p.R3*cm,a=p.r1*1e-6,b=p.r2*1e-6;
      return r<R1?a*r/(2*EPS0):r<R2?a*R1*R1/(2*EPS0*r):r<R3?(a*R1*R1+b*(r*r-R2*R2))/(2*EPS0*r):(a*R1*R1+b*(R3*R3-R2*R2))/(2*EPS0*r);}}],gauss:G.cyl,
    rows:()=>[{c:'r < R₁',q:'ρ₁πr²h',e:fr('ρ₁ r',`2${e0}`)},{c:'R₁ < r < R₂',q:'ρ₁πR₁²h',e:fr('ρ₁R₁²',`2${e0} r`)},{c:'R₂ < r < R₃',q:'πh[ρ₁R₁² + ρ₂(r² − R₂²)]',e:fr('ρ₁R₁² + ρ₂(r² − R₂²)',`2${e0} r`)},{c:'r > R₃',q:'πh[ρ₁R₁² + ρ₂(R₃² − R₂²)]',e:fr('ρ₁R₁² + ρ₂(R₃² − R₂²)',`2${e0} r`)}]},
  {id:'cyl2',name:'Deux cylindres coaxiaux',src:'TD2 Ex 10',x:'r',
    params:p=>[{id:'mode',type:'select',label:'Partie',options:[['A','A : σ₁ et σ₂ en surface'],['B','B : ρ₁ en volume, σ₂ en surface']],def:'A'},
      p.mode==='B'?sD('r1','ρ₁ (cylindre plein)',5,'µC/m³'):sD('s1','σ₁ (cylindre central)',1,'µC/m²',-5,5),sD('s2','σ₂ (cylindre creux)',-0.5,'µC/m²',-5,5),sR('Ri','R₂ (central)',2,0.5,8),sR('Ro','R₁ (creux)',5,1,14)],
    fix:p=>{p.Ro=Math.max(p.Ro,p.Ri+0.5);},dom:p=>[0,2.5*p.Ro],bnd:p=>[[p.Ri,'R₂'],[p.Ro,'R₁']],
    series:p=>[{n:'E(r)',f:x=>{const r=x*cm,a=p.Ri*cm,b=p.Ro*cm,s2=p.s2*1e-6;
      if(p.mode==='B'){const q=(p.r1??5)*1e-6;return r<a?q*r/(2*EPS0):r<b?q*a*a/(2*EPS0*r):(q*a*a/2+s2*b)/(EPS0*r);}
      const s1=(p.s1??1)*1e-6;return r<a?0:r<b?s1*a/(EPS0*r):(s1*a+s2*b)/(EPS0*r);}}],gauss:G.cyl,
    rows:p=>p.mode==='B'?[{c:'r < R₂',q:'ρ₁πr²h',e:fr('ρ₁ r',`2${e0}`)},{c:'R₂ < r < R₁',q:'ρ₁πR₂²h',e:fr('ρ₁R₂²',`2${e0} r`)},{c:'r > R₁',q:'πR₂²hρ₁ + 2πR₁hσ₂',e:fr('ρ₁R₂²/2 + σ₂R₁',`${e0} r`)}]
      :[{c:'r < R₂',q:'0',e:'0'},{c:'R₂ < r < R₁',q:'2πR₂hσ₁',e:fr('σ₁R₂',`${e0} r`)},{c:'r > R₁',q:'2πh(R₂σ₁ + R₁σ₂)',e:fr('σ₁R₂ + σ₂R₁',`${e0} r`)}],
    note:'Notation de l\'énoncé : R₁ > R₂, le cylindre central (plein) a pour rayon R₂.'},
  {id:'plan',name:'Plan infini σ',src:'TD2 Ex 9',x:'z',params:()=>[sD('s','σ',1,'µC/m²',-5,5)],dom:()=>[-10,10],bnd:()=>[[0,'plan']],
    series:p=>[{n:'E_z(z)',f:x=>Math.sign(x)*p.s*1e-6/(2*EPS0)}],gauss:G.plan,rows:()=>[{c:'z < 0',q:'σS',e:'−'+fr('σ',`2${e0}`)},{c:'z > 0',q:'σS',e:'+'+fr('σ',`2${e0}`)}],
    note:'Champ uniforme de chaque côté, de sens opposés : E(−z) = −E(z). Comparez avec le disque quand R ≫ z.'},
  {id:'disque',name:'Disque σ uniforme, sur l\'axe',src:'TD2 Ex 3 · questions 6 à 8',x:'z',params:()=>[sD('s','σ',1,'µC/m²',0.1,5),sR('R','R',4)],dom:p=>[0,7*p.R],bnd:()=>[],
    series:p=>{const s=p.s*1e-6,R=p.R*cm;return [{n:'Disque',f:x=>{const z=x*cm;return s/(2*EPS0)*(1-z/Math.sqrt(z*z+R*R));}},{n:'Plan infini σ/2ε₀',f:()=>s/(2*EPS0),dash:true},{n:'Charge ponctuelle Q = σπR²',f:x=>K*s*PI*R*R/(x*cm)**2,dash:true}];},
    cap:p=>1.25*p.s*1e-6/(2*EPS0),gauss:`Gauss inutilisable hors de l'axe (deux composantes, deux variables) : calcul direct de Coulomb sur l'axe.`,
    rows:()=>[{c:'z > 0',q:'—',e:fr('σ',`2${e0}`)+' ( 1 − '+fr('z','√(z² + R²)')+' )'}],note:'Près du disque (z ≪ R) la courbe suit le plan infini ; loin (z ≫ R) elle suit la charge ponctuelle.'},
  {id:'disqueR',name:'Disque σ = σ₀ R / r, sur l\'axe',src:'TD2 Ex 4 (DM, annale 2021)',x:'z',params:()=>[sD('s','σ₀',1,'µC/m²',0.1,5),sR('R','R',4)],dom:p=>[0,7*p.R],bnd:()=>[],
    series:p=>{const s=p.s*1e-6,R=p.R*cm;return [{n:'Disque',f:x=>{const z=x*cm;return s*R/(2*EPS0*z)*Math.sin(Math.atan(R/z));}},{n:'Charge ponctuelle Q = 2πR²σ₀',f:x=>K*2*PI*R*R*s/(x*cm)**2,dash:true}];},
    cap:p=>{const s=p.s*1e-6,R=p.R*cm,z=0.35*R;return 1.1*s*R/(2*EPS0*z)*Math.sin(Math.atan(R/z));},gauss:`Calcul direct de Coulomb sur l'axe : E(M) = σ₀R/(2ε₀z) · sin(arctan(R/z)).`,
    rows:()=>[{c:'z > 0',q:'—',e:fr('σ₀R',`2${e0} z`)+' sin(arctan '+fr('R','z')+')'}],note:'Pour z ≫ R, sin(arctan(R/z)) ≈ R/z : on retrouve Q/(4πε₀z²) avec Q = 2πR²σ₀ (question 7).'},
];
const PL_FIX={coax:p=>{p.R2=Math.max(p.R2,p.R1+0.3);p.R3=Math.max(p.R3,p.R2+0.3);}};
const plotState={cur:'sph3',vals:{},hover:null};
PL.forEach(d=>plotState.vals[d.id]={mode:'A'});
(function(){const s=$('#plotDist');PL.forEach(d=>s.add(new Option(d.name,d.id)));s.value=plotState.cur;s.onchange=()=>{plotState.cur=s.value;setupPlot();};})();
const curP=()=>PL.find(d=>d.id===plotState.cur);
function setupPlot(){
  const d=curP(),p=plotState.vals[d.id];
  $('#plotSrc').textContent=d.src;
  buildControls($('#plotParams'),'pp-'+d.id,d.params(p),p,(id,act)=>{if(d.fix)d.fix(p);if(act||id==='mode')setupPlot();else drawPlot();});
  if(d.fix)d.fix(p);
  $('#plotNote').innerHTML=d.note||'';
  drawPlot();
}
function niceTicks(a,b,n=6){const span=b-a;if(!(span>0))return [a];const s0=span/n,mag=10**Math.floor(Math.log10(s0)),r=s0/mag,st=(r<1.5?1:r<3?2:r<7?5:10)*mag,t=[];for(let v=Math.ceil(a/st)*st;v<=b+st*1e-9;v+=st)t.push(Math.abs(v)<st*1e-9?0:v);return t;}
let plotGeom=null;
function drawPlot(){
  const d=curP(),p=plotState.vals[d.id],C=tokens(),cv=$('#plot'),W=cv.parentElement.clientWidth-20;
  if(W<=0) return;
  const H=Math.round(clamp(W*0.62,260,440)),dpr=Math.min(window.devicePixelRatio||1,2);
  cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+'px';
  const ctx=cv.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  const [x0,x1]=d.dom(p),bnd=d.bnd(p).filter(b=>b[0]>x0&&b[0]<x1),ser=d.series(p),cols=[C.c1,C.c2,C.c3];
  // échantillonnage par morceaux
  const cuts=[x0,...bnd.map(b=>b[0]),x1],data=ser.map(()=>[]);
  for(let s=0;s<cuts.length-1;s++){const a=cuts[s],b=cuts[s+1],dl=(b-a)*1e-6;
    ser.forEach((S,i)=>{const seg=[];for(let k=0;k<=160;k++){const x=a+dl+(b-a-2*dl)*k/160,y=S.f(x);seg.push([x,isFinite(y)?y:NaN]);}data[i].push(seg);});}
  let ys=[0];data.forEach((sd,i)=>{if(ser[i].dash&&d.cap)return;sd.forEach(seg=>seg.forEach(([,y])=>{if(isFinite(y))ys.push(y);}));});
  let ymin=Math.min(...ys),ymax=Math.max(...ys);
  if(d.cap){const c=Math.abs(d.cap(p));ymax=Math.min(Math.max(ymax,0),c);ymin=Math.max(ymin,-c);}
  if(ymax-ymin<1e-12){ymax+=1;ymin-=1;}
  const pad=(ymax-ymin)*0.08;ymax+=pad;if(ymin<0)ymin-=pad;
  const mx=Math.max(Math.abs(ymin),Math.abs(ymax)),[us,un]=mx>=1e6?[1e6,'MV/m']:mx>=1e3?[1e3,'kV/m']:[1,'V/m'];
  ctx.font='12px "JetBrains Mono", ui-monospace, monospace';
  const yt=niceTicks(ymin/us,ymax/us,6),lw=Math.max(...yt.map(t=>ctx.measureText(fx(t,Math.abs(yt[1]-yt[0])<1?(Math.abs(yt[1]-yt[0])<0.1?2:1):0)).width));
  const m={l:Math.ceil(lw)+18,r:14,t:20,b:42},pw=W-m.l-m.r,ph=H-m.t-m.b;
  const X=x=>m.l+(x-x0)/(x1-x0)*pw,Y=y=>m.t+(1-(y-ymin)/(ymax-ymin))*ph;
  // régions
  cuts.slice(0,-1).forEach((a,i)=>{if(i%2){ctx.fillStyle=C.line;ctx.globalAlpha=0.28;ctx.fillRect(X(a),m.t,X(cuts[i+1])-X(a),ph);ctx.globalAlpha=1;}});
  // grille
  ctx.strokeStyle=C.line;ctx.lineWidth=1;ctx.fillStyle=C.muted;ctx.textAlign='right';ctx.textBaseline='middle';
  const yd=Math.abs((yt[1]??1)-(yt[0]??0))<1?(Math.abs(yt[1]-yt[0])<0.1?2:1):0;
  yt.forEach(t=>{const y=Y(t*us);ctx.beginPath();ctx.moveTo(m.l,y);ctx.lineTo(m.l+pw,y);ctx.stroke();ctx.fillText(fx(t,yd),m.l-8,y);});
  const xt=niceTicks(x0,x1,7);ctx.textAlign='center';ctx.textBaseline='top';
  xt.forEach(t=>{const x=X(t);ctx.beginPath();ctx.moveTo(x,m.t+ph);ctx.lineTo(x,m.t+ph+4);ctx.stroke();ctx.fillText(fx(t,Number.isInteger(t)?0:1),x,m.t+ph+7);});
  if(ymin<0&&ymax>0){ctx.strokeStyle=C.muted;ctx.beginPath();ctx.moveTo(m.l,Y(0));ctx.lineTo(m.l+pw,Y(0));ctx.stroke();}
  ctx.strokeStyle=C.muted;ctx.beginPath();ctx.moveTo(m.l,m.t);ctx.lineTo(m.l,m.t+ph);ctx.lineTo(m.l+pw,m.t+ph);ctx.stroke();
  ctx.fillStyle=C.muted;ctx.textAlign='right';ctx.fillText(`${d.x} (cm)`,m.l+pw,m.t+ph+24);
  ctx.textAlign='left';ctx.textBaseline='bottom';ctx.fillText(`${d.x==='z'?'E_z':'E_r'} (${un})`,m.l+4,m.t-4);
  // frontières
  ctx.setLineDash([4,4]);ctx.strokeStyle=C.fg;ctx.globalAlpha=0.5;
  bnd.forEach(([x,l])=>{ctx.beginPath();ctx.moveTo(X(x),m.t);ctx.lineTo(X(x),m.t+ph);ctx.stroke();});
  ctx.setLineDash([]);ctx.globalAlpha=1;ctx.fillStyle=C.fg;ctx.textAlign='center';ctx.textBaseline='bottom';
  bnd.forEach(([x,l])=>ctx.fillText(l,X(x),m.t-2));
  // courbes
  ctx.save();ctx.beginPath();ctx.rect(m.l,m.t,pw,ph);ctx.clip();
  data.forEach((sd,i)=>{const S=ser[i];ctx.strokeStyle=S.dash?C.muted:cols[i%3];ctx.lineWidth=S.dash?1.5:2.5;ctx.setLineDash(S.dash?[6,5]:[]);
    sd.forEach(seg=>{ctx.beginPath();let st=false;seg.forEach(([x,y])=>{if(!isFinite(y)){st=false;return;}const py=clamp(Y(y),-1e4,1e4);if(!st){ctx.moveTo(X(x),py);st=true;}else ctx.lineTo(X(x),py);});ctx.stroke();});});
  ctx.setLineDash([]);ctx.restore();
  plotGeom={X,Y,x0,x1,m,pw,ph,us,un,ser,cols,d,p,bnd,W,H};
  let ci=0;$('#plotLegend').innerHTML=ser.map(S=>`<span><i class="${S.dash?'d':''}" style="border-color:${S.dash?C.muted:cols[(ci++)%3]}"></i>${S.n}</span>`).join('');
  $('#plotGauss').innerHTML=d.gauss;
  renderRows();
}
function regionOf(x){const g=plotGeom;if(!g)return -1;if(g.d.region)return g.d.region(x,g.p);let i=0;g.bnd.forEach(([b])=>{if(x>b)i++;});return i;}
function renderRows(){
  const d=curP(),p=plotState.vals[d.id],rows=d.rows(p),act=plotState.hover==null?-2:regionOf(plotState.hover);
  $('#plotRows').innerHTML=`<thead><tr><th>Région</th><th>Q<sub>int</sub></th><th>E</th></tr></thead><tbody>${rows.map((r,i)=>`<tr class="${i===act||(act===-1&&i<3&&d.id==='sph3')?'on':''}"><td>${r.c}</td><td>${r.q}</td><td>${r.e}</td></tr>`).join('')}</tbody>`;
}
(function(){
  const cv=$('#plot'),ro=$('#readout');
  const move=e=>{const g=plotGeom;if(!g)return;const rc=cv.getBoundingClientRect(),px=e.clientX-rc.left;
    if(px<g.m.l||px>g.m.l+g.pw){leave();return;}
    const x=g.x0+(px-g.m.l)/g.pw*(g.x1-g.x0);plotState.hover=x;drawPlot();
    const ctx=cv.getContext('2d'),C=tokens();ctx.strokeStyle=C.fg;ctx.globalAlpha=0.4;ctx.beginPath();ctx.moveTo(px,g.m.t);ctx.lineTo(px,g.m.t+g.ph);ctx.stroke();ctx.globalAlpha=1;
    const lines=g.ser.map((S,i)=>{const y=S.f(x);if(isFinite(y)){const py=g.Y(y);if(py>=g.m.t&&py<=g.m.t+g.ph){ctx.fillStyle=S.dash?C.muted:g.cols[i%3];ctx.beginPath();ctx.arc(px,py,4,0,7);ctx.fill();}}
      return `${g.ser.length>1?S.n+' : ':'E = '}${isFinite(y)?fx(y/g.us,2):'—'} ${g.un}`;});
    ro.innerHTML=`${g.d.x} = ${fx(x,2)} cm<br>${lines.join('<br>')}`;ro.hidden=false;
    const w=ro.offsetWidth;ro.style.left=Math.min(px+24,g.W-w)+'px';ro.style.top='18px';};
  const leave=()=>{ro.hidden=true;if(plotState.hover!=null){plotState.hover=null;drawPlot();}};
  cv.addEventListener('pointermove',move);cv.addEventListener('pointerleave',leave);cv.addEventListener('pointerdown',move);
  new ResizeObserver(()=>{if(!$('#p-champ').hidden)drawPlot();}).observe($('#plotWrap'));
})();

/* ================= onglets + thème ================= */
const TABS=['symetries','coordonnees','charges','champ','conducteurs','condensateurs','symb','biot','ampere','hall'];
function openTab(t){
  if(!TABS.includes(t))t='symetries';
  CUR=t;
  try{const tb=$('#t-'+t),bar=tb.parentNode;bar.scrollLeft+=tb.getBoundingClientRect().left-bar.getBoundingClientRect().left-bar.clientWidth/2+tb.offsetWidth/2;}catch(e){}
  TABS.forEach(k=>{$('#p-'+k).hidden=k!==t;$('#t-'+k).setAttribute('aria-selected',k===t);});
  try{localStorage.setItem('es-tab',t);}catch(e){}
  if(t==='champ')drawPlot();
  symView.dirty=true;coordView.dirty=true;
  if(window.EMOpen)window.EMOpen(t);
}
ROOT.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>openTab(b.dataset.tab));
function rebuildAll(){buildStatic();buildDyn();buildCoord();drawPlot();if(window.EMRedraw)window.EMRedraw();}

setupSim(); setupCoord(); renderEx(); setupPlot();

let start=OPTS&&OPTS.tab;
if(!TABS.includes(start)){try{start=localStorage.getItem('es-tab')||'symetries';}catch(e){start='symetries';}}
openTab(start);
return {open(t){openTab(TABS.includes(t)?t:CUR);},tabs:TABS};
};
