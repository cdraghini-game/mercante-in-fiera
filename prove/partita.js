// Mercante in fiera: partite intere con un tabellone e più telefoni, rete finta.  node prove/partita.js [1|2|3|4], anche insieme   (le foto vanno nella cartella OUT)
// Controlla che i fiorini siano sempre 100 a testa, che ogni carta abbia un padrone e che tutti gli schermi dicano la stessa cosa.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),OUT=process.env.OUT||require('os').tmpdir();
const src=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8'),URL0='https://x.github.io/mercante/',A={'access-control-allow-origin':'*'},ko=(c,m)=>{if(!c)throw Error(m)};
(async()=>{const b=await chromium.launch(),errs=[];let maxB=0,post=0;
const SOLO=+process.argv[2]||0;for(const [G,N,sp,q] of [[1,4,0,0],[2,6,1,200],[3,2,1,500],[4,9,1,0]].filter(x=>!SOLO||x[0]===SOLO)){
 const msgs={};let t=0;
 const pag=async(url,vp)=>{const c=await b.newContext({viewport:vp,hasTouch:true,reducedMotion:'reduce'});await c.route('**/*',async r=>{const u=r.request().url();
  if(u.startsWith(URL0))return /\.(png|webmanifest)$/.test(u)?r.abort():r.fulfill({body:src,contentType:'text/html'});if(/fonts\.g/.test(u))return r.continue();
  const h=u.match(/^https:\/\/(ntfy[^/]*)\/([^/?]+)/);if(!h)return r.abort();const k=h[0];
  if(r.request().method()==='POST'){post++;const d=r.request().postData();maxB=Math.max(maxB,Buffer.byteLength(d));(msgs[k]=msgs[k]||[]).push(JSON.stringify({id:'m'+(++t),event:'message',message:d}));return r.fulfill({body:'{}',headers:A})}
  if(u.includes('/json'))return r.fulfill({body:(msgs[k]||[]).join('\n'),headers:A});
  return r.fulfill({body:'retry: 150\n\n'+(msgs[k]||[]).map(x=>'data: '+x+'\n\n').join(''),headers:{...A,'content-type':'text/event-stream'}})});
  const p=await c.newPage();p.setDefaultTimeout(12000);p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);return p};
 const foto=(p,n)=>p.screenshot({path:`${OUT}/m${G}-${n}.png`});
 const tv=await pag(URL0,{width:1280,height:720});if(G===1)await foto(tv,'home');await tv.click('[data-a=apri]');const code=await tv.evaluate(()=>S.code);
 const nomi=['Marta','Ugo','Nonna Pina','Luca','Zio Alfredo','Bea','Gio','Tina','Massimiliano X'].slice(0,N),tel=[];
 for(const n of nomi.slice(0,4)){const p=await pag(URL0+'#'+code,{width:390,height:844});if(n==='Marta')await foto(p,'entra');await p.fill('[name=n]',n);await p.click('#fe button');tel.push(p)}
 await tv.waitForFunction(n=>ids().length===n,tel.length);for(const [k,n] of nomi.slice(4).entries())await tv.evaluate(([n,i])=>ricevi({k:'j',i,n,t:1}),[n,'BOT'+(100+k)]);
 await tv.waitForFunction(n=>ids().length===n,N);await tv.click(`[data-sp="${sp}"]`);await tv.selectOption('#oq',String(q));await tv.selectOption('#om','1');await foto(tv,'sala');
 const pronti=async()=>{const ts=await tv.evaluate(()=>S.ts);for(const p of tel)await p.waitForFunction(t=>S&&S.ts>=t&&visto&&visto.ts>=t,ts)};
 const conti=async()=>{const r=await tv.evaluate(()=>[ids().reduce((a,_,x)=>a+bor(x),0)+(S.f==='asta'?S.P:S.pr.filter((_,k)=>!S.x.some(x=>x[1]===k)).reduce((a,b)=>a+b,0)),ids().length*100,Math.min(...ids().map((_,x)=>bor(x)))]);ko(r[0]===r[1]&&r[2]>=0,'fiorini sbagliati '+r)};
 const segreto=async()=>{for(const m of Object.values(msgs).flat()){const s=JSON.parse(JSON.parse(m).message);ko(!('H' in s)&&!('win' in s)&&!('ord' in s),'segreti in rete')}};
 await tv.click('[data-a=inizia]');let regali=0,aff=0,furti=0;const visti=new Set;
 for(;;){await pronti();const a=await tv.evaluate(()=>S.a);
  if(a.t===2)ko(!await tel[0].evaluate(()=>S.a.v.length||S.a.q),'il buio si vede');
  if(a.n<2||a.t===2)await foto(tv,'asta'+a.t);
  if(a.n===1){regali++}else for(let r=0;r<3;r++){const p=tel[(a.n+r)%tel.length];await pronti();const o=p.locator('.off button:not([disabled])');if(await o.count()){if(!r)await foto(p,'offro'+a.t);const v=await tv.evaluate(()=>S.a.b);await o.nth(r%await o.count()).click();await tv.waitForFunction(v=>S.a.b>v,v).catch(async e=>{throw Error('offerta persa '+v+' '+JSON.stringify([await tv.evaluate(()=>[S.a,S.p]),await p.evaluate(()=>[S.a,mio(),bor(mio()),invioKo,$('.off')&&$('.off').outerHTML])]))})}}
  // un'offerta troppo alta o vecchia non passa
  ko(await tv.evaluate(()=>{const s=JSON.stringify(S.a);offerta(0,S.a.n,9999);offerta(1,S.a.n+5,50);offerta(1,S.a.n,S.a.b);return s===JSON.stringify(S.a)}),'offerta sbagliata accettata');
  for(let i=0;i<3;i++){await tv.waitForFunction(()=>Date.now()>=fermo);await tv.click('.cmd [data-a=batti]')}await pronti();if(a.t)await foto(tv,'venduto');await conti();
  if(a.n+1<a.d)await tv.click('.cmd [data-a=lotto]');else break}
 ko(await tv.evaluate(()=>S.c.every(x=>x>=0)),'carte senza padrone');await tv.click('.cmd [data-a=giro]');await pronti();await foto(tel[0],'mercato');
 let giro=0;while(await tv.evaluate(()=>S.f)==='giro'){giro++;
  if(giro%2){ // un affare: uno vende, un altro compra; poi un'offerta con scambio
   const vv=await tv.evaluate(n=>ids().map((_,x)=>x).filter(x=>x<n&&viveDi(x).length),tel.length);
   if(vv.length){const A1=tel[vv[0]],B1=tel[(vv[0]+1)%tel.length];await A1.locator('[data-ve]').first().click();await A1.click('.ov [data-pi="-1"]');if(giro===1)await foto(A1,'vendo');const u=await tv.evaluate(()=>S.m.map(m=>m[0]));await A1.click('.ov [data-a=affare]');await tv.waitForFunction(u=>S.m.some(m=>m[1]==='v'&&!u.includes(m[0])),u);await pronti();
    if(giro===1){await foto(B1,'vendita');await foto(tv,'giro-inizio')}const c=B1.locator('.mer [data-si]:not([disabled])').first();if(await c.count()){const k=await tv.evaluate(()=>S.k.flat().join());await c.click();await tv.waitForFunction(k=>S.k.flat().join()!==k,k).catch(async()=>{throw Error('compera persa '+JSON.stringify([await tv.evaluate(()=>[S.f,S.m,S.p,S.o.length,S.x,S.e]),await B1.evaluate(()=>[S.m,mio(),S.f,document.querySelector('#ov').innerText]),await B1.locator('.mer').allInnerTexts()]))});aff++}
    await pronti();const C=B1.locator('[data-vo]');if(await C.count()){let i=0;const un=await tv.evaluate(()=>S.m.map(m=>m[0]));
     const chi=await B1.evaluate(n=>[...document.querySelectorAll('[data-vo]')].findIndex(e=>S.c[+e.dataset.vo]<n),tel.length);
     if(chi>=0){await C.nth(chi).click();if(await B1.locator('#sca').count())await B1.selectOption('#sca',{index:1});if(giro===1)await foto(B1,'scambio');
      const vale=await B1.evaluate(()=>af.p>0||$('#sca')&&+$('#sca').value>=0);
      if(vale){await B1.click('.ov [data-a=affare]');await tv.waitForFunction(u=>S.m.some(m=>m[1]==='o'&&!u.includes(m[0])),un);await pronti();const a=await tv.evaluate(()=>S.m[S.m.length-1][6]);await tel[a].waitForSelector('[data-si]');if(giro===1)await foto(tel[a],'proposta');const id=await tv.evaluate(()=>S.m[S.m.length-1][0]);
       await tel[a].click(`[data-${giro%4===1?'si':'no'}="${id}"]`);await tv.waitForFunction(id=>!S.m.some(m=>m[0]===id),id);if(giro%4===1)aff++}
      else await B1.click('.ov [data-a=chiudi]')}}
    await pronti();await conti()}}
  await tv.evaluate(()=>{fermo=0});await tv.click('.cmd [data-a=gira]');await pronti();if(giro===8)await foto(tv,'giro');
  const e=await tv.evaluate(()=>S.e);
  if(e){visti.add(e.n);if(e.a>=0){const p=tel[e.a];if(p){await p.waitForSelector('.ov [data-sc]');await foto(p,'scelta'+e.n);await p.click('.ov [data-sc]')}else await tv.click('[data-a=acaso]');await tv.waitForFunction(c=>S.e.c!==c,e.c);furti++;await pronti()}await foto(tv,'evento')}
  if(e&&e.n===2){const x=await tv.evaluate(()=>[S.s[0],S.s[1].some(c=>H.win.includes(c))]);ko(x[1],'soffiata falsa');if(tel[x[0]])await foto(tel[x[0]],'soffiata')}
  if(await tv.locator('.ov').count()){if(await tv.evaluate(()=>S.x.length))await foto(tv,'premio');await tv.click('.ov [data-a=chiudi],.ov [data-a=conti]')}
  for(const p of tel)for(let i=0;i<3&&await p.locator('.ov [data-a=chiudi]').count();i++)await p.click('.ov [data-a=chiudi]');
  await conti();ko(await tv.evaluate(()=>S.c.every(x=>x>=0&&x<ids().length)),'padroni sbagliati');
  const s=await tv.evaluate(()=>JSON.stringify([S.c,S.p,S.o]));for(const p of tel)ko(await p.evaluate(()=>JSON.stringify([S.c,S.p,S.o]))===s,'schermi diversi')}
 await foto(tv,'conti');
 const r=await tv.evaluate(()=>({x:S.x.length,o:S.o.length,w:S.pr.length,s:S.q?saldi():[0],t:Object.values(titoli())}));ko(r.x+r.o===40&&r.s.reduce((a,b)=>a+b,0)===0&&new Set(r.t).size===N,'fine sbagliata '+JSON.stringify(r));
 for(const [k,p] of tel.entries()){await p.waitForSelector('.pagella');ko(!/undefined|NaN|null/.test(await p.innerText('.pagella')),'pagella rotta');if(k<2)await foto(p,'pagella'+k)}
 await segreto();
 // chi riapre la pagina ritrova tutto, e i messaggi vecchi non rifanno gli affari
 const prima=await tv.evaluate(()=>JSON.stringify([S.p,S.c]));await tv.reload();await tv.click('[data-a=riprendi]');await tv.waitForTimeout(700);ko(prima===await tv.evaluate(()=>JSON.stringify([S.p,S.c])),'ripresa sbagliata');
 await tv.click('.cmd [data-a=nuova]');await tel[0].waitForFunction(()=>S.f==='sala');
 console.log(`partita ${G}: ${N} giocatori, giri ${giro}, affari ${aff}, scelte ${furti}, speciali ${[...visti].sort()}`);for(const p of [tv,...tel])await p.context().close()}
console.log('messaggi',post/3|0,'il più grande',maxB,'errori',errs);await b.close();process.exit(errs.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
