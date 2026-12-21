{
/* ======================= CONFIG — Davide, modifica qui ======================= */
const CONFIG = {
  padrinoWA: '393408763821', // numero WhatsApp der Padrino (con 39 davanti)

  eta: 15, // ← ogni anno cambia solo questo numero

  prizes: [ // solo roba da magnà: il ristorante preciso lo scegliete insieme
    { id:'romana',    e:'🍝', title:'Trattoria Romana', desc:'Carbonara, amatriciana, supplì. Senza panna, ovviamente.' },
    { id:'pizza',     e:'🍕', title:'Pizzeria', desc:'Pizza romana bassa e scrocchiarella. O napoletana, se proprio devi.' },
    { id:'burger',    e:'🍔', title:'Hamburgeria (nuova apertura)', desc:'L\'ultima hamburgeria aperta a Roma. Smash burger e patatine a volontà.' },
    { id:'americano', e:'🇺🇸', title:'Ristorante Americano', desc:'Ribs, alette, pancake. Porzioni da Texas.' },
    { id:'cinese',    e:'🥟', title:'Ristorante Cinese', desc:'Ravioli al vapore, anatra, involtini. Quello vero, non quello sotto casa.' },
    { id:'coreano',   e:'🇰🇷', title:'Ristorante Sudcoreano', desc:'Barbecue coreano, kimchi e pollo fritto. Come negli anime (quasi).' },
    { id:'messicano', e:'🌮', title:'Ristorante Messicano', desc:'Tacos, burritos e nachos. Occhio ar piccante.' },
    { id:'arabo',     e:'🧆', title:'Ristorante Arabo', desc:'Falafel, hummus, shawarma. Se magna co\' le mani.' },
    { id:'greco',     e:'🇬🇷', title:'Ristorante Greco', desc:'Gyros, souvlaki, tzatziki. Opa!' },
    { id:'ucraino',   e:'🇺🇦', title:'Ristorante Ucraino', desc:'Borscht, varenyky e pampushky. Roba che scalda.' },
    { id:'georgiano', e:'🇬🇪', title:'Ristorante Georgiano', desc:'Khachapuri: pane, formaggio e uovo. Er pane e merda de lusso.' },
    { id:'etiope',    e:'🇪🇹', title:'Ristorante Etiope', desc:'Injera e zighinì, tutto da condividere. Niente posate.' }
  ],
  ranks: [
    { min:0,    name:'Picciotto',              bonus:'Solo er premio. E ringrazia er Padrino.' },
    { min:1200, name:'Coatto Certificato',     bonus:'+ bibita grande offerta' },
    { min:1700, name:"Er Mejo der Quartiere",  bonus:'+ dolce offerto' },
    { min:2200, name:'LEGGENDA DE ROMA',       bonus:'+ dolce + bibita + gelato dopo' }
  ]
};

/* ======================= UTIL ======================= */
const $=s=>document.querySelector(s);
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const mtof=m=>440*Math.pow(2,(m-69)/12);
let seed=7; const srand=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};

/* ======================= ASSET ======================= */
const IMGN=['s_pigiama_fronte','s_pigiama_schiena','s_pigiama_profilo','s_cresima_fronte','s_cresima_schiena','s_cresima_profilo','s_coatto_fronte','s_coatto_schiena','s_coatto_profilo','s_karate_fronte','s_karate_schiena','s_karate_profilo','s_baba_fronte','s_baba_schiena','s_baba_profilo','s_padrino_fronte','s_padrino_schiena','s_padrino_profilo','p_fronte','p_schiena','p_profilo','p_ritratto','d_fronte','d_schiena','d_profilo','d_ritratto','l_ritratto','l_seduto','l_corsa','l_triste',
 'b_casa','b_bar','b_fastfood','b_trattoria','b_termini','b_colosseo','b_piscina','b_castello',
 'm_pagnotto','m_piccione','m_gabbiano','m_squalo','m_kebab','m_patatina','m_suppli','m_carbonardo','m_monopattino','m_treno','m_wifi','m_cesso','m_b1','m_b2','m_b3',
 'g_fronte','g_ritratto','n_tuk1','n_tuk2','n_gel1','n_gel2','n_chef','n_sora','n_controllore','n_barista','n_fornaro','n_gamer','n_influencer','n_coatto','n_mono','n_vecchio','n_turista','n_mewing','n_signora','n_arbitro'];
const IMG={};
function loadAll(){ let n=0; return Promise.all(IMGN.map(k=>new Promise(res=>{ const im=new Image(); im.onload=im.onerror=()=>{n++; $('#lp').textContent=Math.round(n/IMGN.length*100)+'%'; res();}; im.src='a/'+k+'.webp'; IMG[k]=im; }))); }

/* ======================= MAPPA ======================= */
const MW=60,MH=58,TS=40;
const T={G:0,TALL:1,ROAD:2,WATER:3,BRIDGE:4,FENCE:5,SAND:6,PATH:7,HILL:8,BLOCK:9,FLOWER:10,GATE:11,PAVE:12,BORGO:13};
const BLDS=[
 {draw:'garba',x:2,y:1,w:5,h:5},
 {draw:'tuktuk',x:9,y:2,w:5,h:4},
 {draw:'gelato',x:12,y:9,w:4,h:3},
 {draw:'bianchi',x:16,y:9,w:3,h:3},
 {k:'b_fastfood',x:46,y:4,w:6,h:5,dw:6.6},
 {k:'b_trattoria',x:3,y:16,w:5,h:5,dw:5.6},
 {k:'b_termini',x:45,y:17,w:9,h:6,dw:9.6},
 {k:'b_colosseo',x:26,y:19,w:9,h:6,dw:9.4},
 {k:'b_piscina',x:42,y:40,w:7,h:4,dw:7.4,flat:1},
 {k:'b_castello',x:50,y:32,w:6,h:5,dw:6.4},
 {draw:'dojo',x:41,y:48,w:6,h:4},
 {draw:'pipolo',x:47,y:48,w:5,h:4},
 {draw:'sidis',x:54,y:48,w:5,h:4}
];
const TREES=[[2,46],[10,46],[24,46],[28,47],[37,46],[6,55],[20,55],[34,55],[38,50],[11,50],[25,51],[11,8],[7,2],[8,1],[19,10],[22,2],[22,3],[38,12],[16,25],[17,27],[19,23],[27,44],[28,44],[15,42],[16,43],[42,33],[43,33],[57,31],[58,32],[2,14+1],[9,15],[25,14+1],[35,15],[55,13],[52,10],[41,24],[57,23],[24,31],[38,31],[11,44],[1,40],[2,41],[48,30],[44,29]];
const LAMPS=[];
const PAGS=[[1,1],[19,6],[10,12],[38,2],[57,1],[57,12],[2,29],[21,44],[36,43],[25,26],[55,22],[58,44]];
const LSPOT=[[9,31],[57,29],[57,44]];
const ZONES=[
 {n:'Garbatella',t:(x,y)=>x<20&&y<14},{n:'Er Parchetto',t:(x,y)=>x>20&&x<40&&y<14},{n:'Zona Fast Food',t:(x,y)=>x>40&&y<14},
 {n:'Trastevere',t:(x,y)=>x<15&&y>14&&y<30},{n:'Colosseo',t:(x,y)=>x>=21&&x<40&&y>14&&y<30},{n:'Stazione Termini',t:(x,y)=>x>40&&y>14&&y<30},
 {n:'Periferia',t:(x,y)=>x<40&&y>30&&y<46},{n:'Monte San Giovanni Campano',t:(x,y)=>x>40&&y>30&&y<46},{n:'Campagna Ciociara',t:(x,y)=>x<40&&y>=46},{n:'Boville Ernica · Il Giglio',t:(x,y)=>x>=40&&y>=46}
];
const UNDER=[];
function buildMap(){
 const m=[...Array(MH)].map(()=>Array(MW).fill(T.PAVE));
 const R=(x,y,w,h,t)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<MW&&j<MH)m[j][i]=t;};
 R(41,31,19,15,T.BORGO); R(1,46,39,11,T.G); R(40,46,19,11,T.BORGO);
 const park=(x,y,w,h)=>{R(x-1,y-1,w+2,h+2,T.G); R(x,y,w,h,T.TALL);};
 park(2,9,9,4); park(23,3,15,9); park(53,2,5,8); park(42,2,3,7); park(2,24,9,5); park(42,25,15,4); park(16,32,9,9); park(29,35,9,8); park(52,39,6,4); park(16,47,8,4); park(30,48,6,3); park(3,48,6,4);
 R(1,14,58,1,T.ROAD); R(20,1,1,30,T.ROAD); R(40,1,1,38,T.ROAD); R(1,30,40,1,T.ROAD); R(30,29,1,1,T.ROAD);
 R(21,8,19,1,T.ROAD); R(1,36,39,1,T.ROAD); R(27,31,1,23,T.ROAD); R(8,31,1,23,T.ROAD); R(1,53,58,1,T.ROAD); R(53,39,1,15,T.ROAD); R(41,38,17,1,T.ROAD); R(52,37,1,1,T.ROAD);
 R(13,15,2,42,T.WATER); R(13,30,2,1,T.BRIDGE); R(13,22,2,1,T.BRIDGE); R(13,36,2,1,T.BRIDGE); R(13,53,2,1,T.BRIDGE);
 R(23,17,15,1,T.FENCE); R(23,28,15,1,T.FENCE); R(23,17,1,12,T.FENCE); R(37,17,1,12,T.FENCE); R(24,18,13,10,T.SAND); m[28][30]=T.GATE;
 for(let j=0;j<MH;j++){UNDER[j]=m[j].slice();}
 BLDS.forEach(b=>R(b.x,b.y,b.w,b.h,T.BLOCK));
 TREES.forEach(([x,y])=>{ if(m[y]&&m[y][x]!==undefined) m[y][x]=T.BLOCK; });
 const busy=new Set(NPCS.map(n=>n.x+','+n.y).concat(PAGS.map(p=>p.join(',')),LSPOT.map(p=>p.join(','))));
 const lamp=(x,y)=>{ if((m[y][x]===T.PAVE||m[y][x]===T.BORGO)&&!busy.has(x+','+y)){ m[y][x]=T.BLOCK; LAMPS.push([x,y]); } };
 for(let x=3;x<58;x+=6){ lamp(x,13); lamp(x+3,15); } for(let x=3;x<40;x+=6){ lamp(x,29); lamp(x+3,31); }
 for(let y=3;y<30;y+=6){ lamp(19,y); lamp(41,y+3); } for(let x=44;x<58;x+=6) lamp(x,37);
 R(0,0,MW,1,T.BLOCK);R(0,MH-1,MW,1,T.BLOCK);R(0,0,1,MH,T.BLOCK);R(MW-1,0,1,MH,T.BLOCK);
 return m;
}

/* ======================= PERSONAGGI ======================= */
const NPCS=[
 {id:'davide',x:6,y:8,img:'d_fronte',name:'Il Padrino',por:'d_ritratto'},
 {id:'fornaro',x:17,y:12,img:'n_fornaro',name:'Er Fornaro de Bianchi'},
 {id:'tuk1',x:10,y:6,img:'n_tuk1',name:'Proprietaria der Tuk Tuk'},
 {id:'tuk2',x:13,y:6,img:'n_tuk2',name:"L'artra proprietaria der Tuk Tuk"},
 {id:'gel1',x:13,y:12,img:'n_gel1',name:'Commessa de Gelato Baciato'},
 {id:'gel2',x:15,y:12,img:'n_gel2',name:'Commessa de Gelato Baciato'},
 {id:'signora',x:8,y:5,img:'n_signora',name:'Signora coi bigodini',lines:["PIETRO! Hai mangiato?? Sei sciupato!","E Lolli? L'ho visto passà de corsa verso Trastevere co' 'na ciabatta in bocca!"]},
 {id:'mewing',x:57,y:15,img:'n_mewing',name:'Tizio in canotta',lines:["Faccio mewing da sei mesi.","La mascella? Uguale. Er collo? Me fa male. Mortacci."]},
 {id:'vecchio',x:22,y:29,img:'n_vecchio',name:'Vecchietto',lines:["Io guardo 'sto Colosseo dar 1952.","Le creature brainrot c'erano pure ai tempi mia. Se chiamavano 'cognati'."]},
 {id:'turista',x:33,y:29,img:'n_turista',name:'Turista confuso',lines:["Excuse me... where is the Colosseum?","...ah no, scusa, so' de Frosinone. Me so' perso pure io."]},
 {id:'arbitro',x:49,y:39,img:'n_arbitro',name:"L'Arbitro",lines:["Benvenuto alla piscina de Monte San Giovanni Campano!","Oggi se gioca PISE (bianco-azzurri) contro BABA BOYS (giallo-verdi).","Rigori: scegli l'angolo, poi ferma la barra nel verde. In porta, tocca dove pensi che tira Davide.","Parla col Padrino qui accanto pe' comincià. Fischio quando volete."]},
 {id:'davidePool',x:50,y:40,img:'d_fronte',name:'Il Padrino',por:'d_ritratto'},
 {id:'nasone1',x:19,y:15,type:'nasone'},{id:'nasone2',x:41,y:15,type:'nasone'},{id:'nasone3',x:39,y:31,type:'nasone'},{id:'nasone4',x:45,y:37,type:'nasone'},
 {id:'s1',x:2,y:7,type:'sign',lines:["GARBATELLA","Er palazzo rosso cor giardino: casa der Padrino. Attenti ar cane. Anzi no: er cane è scappato."]},
 {id:'s2',x:21,y:13,type:'sign',lines:["↗ ZONA FAST FOOD · Capopalestra: ER PANINO SUPREMO","↘ COLOSSEO · ↓ TRASTEVERE"]},
 {id:'s3',x:12,y:16,type:'sign',lines:["TRASTEVERE (de là dar fiume)","Capopalestra: LA SORA CARBONARA. Se dici 'panna' te mena."]},
 {id:'s4',x:39,y:16,type:'sign',lines:["→ STAZIONE TERMINI","Capopalestra: ER CONTROLLORE. Tenete pronto er bijetto."]},
 {id:'s5',x:31,y:29,type:'sign',lines:["COLOSSEO","Ingresso solo con 4 TROFEI: 3 medaglie + la Coppa de pallanuoto.","Firmato: Il Padrino."]},
 {id:'s6',x:39,y:37,type:'sign',lines:["→ MONTE SAN GIOVANNI CAMPANO","Castello, piscina e aria bona de Ciociaria."]},
 {id:'gamer',x:30,y:12,img:'n_gamer',name:'Il Gamer Tossico',trainer:{mon:'wifi',pre:["Ez. Sei un bot.","Te faccio uninstall, bro. Combatti!"],post:["...Lag. Era lag. Giuro sulla mia scheda video."],after:["Nun parlo co' te. Sto in ranked."]}},
 {id:'tiktoker',x:44,y:11,img:'n_influencer',name:"L'Influencer",trainer:{mon:'patatina',pre:["Aspè che sto in live... ragazzi, guardate 'sto pischello.","Se perdo smetto co' i social. Combatti!"],post:["Ok... nessuno ha visto. Eravamo in due in live: io e mi' madre."],after:["Nun smetto co' i social. Ovviamente."]}},
 {id:'coatto',x:9,y:23,img:'n_coatto',name:'Er Coatto',trainer:{mon:'gabbiano',pre:["AÒ! Che c'hai da guardà?","Mo' te faccio vedè io. Vai Gabbianone!"],post:["Va be', sei forte. Rispetto, fratè."],after:["Tutto apposto fratè? Saluta er Padrino."]}},
 {id:'mono',x:55,y:24,img:'n_mono',name:'Il Monopattinaro',trainer:{mon:'monopattino',pre:["Vado a quaranta all'ora sul marciapiede.","Le regole? Mai sentite. Combatti!"],post:["...Da domani vado a piedi. Forse."],after:["Er monopattino s'è rotto. Pure la dignità."]}},
 {id:'panino',x:49,y:9,img:'n_chef',name:'Er Panino Supremo',gym:{boss:'panino',medal:0,
   pre:["Benvenuto ner tempio der grasso saturo.","Prima de combatte, famme vedè se sai fa' 'n panino.","Tre ordini. Ne devi completà almeno due."],
   ready:["Mica male, regazzì. Mo' però se mena!"],
   post:["Impossibile... battuto da 'n quindicenne a stomaco vuoto.","Tiè, la MEDAGLIA PANINO 🍔. Te la sei guadagnata."],
   after:["Torna quando vuoi. Er menù maxi c'ha sempre posto pe' te."]}},
 {id:'sora',x:5,y:21,img:'n_sora',name:'La Sora Carbonara',gym:{boss:'sora',medal:1,
   pre:["A regazzì. Te devo fà 'na domanda.","Ma tu, nella carbonara... ce metti la PANNA?","...Nun risponne. Tanto se vede. COMBATTI!"],
   post:["Bravo fijo mio. Hai fatto onore a Roma.","Tiè, la MEDAGLIA CARBONARA 🍝. E magna, che sei sciupato."],
   after:["Torna a magnà quando te pare. Pure senza combatte."]}},
 {id:'controllore',x:49,y:23,img:'n_controllore',name:'Er Controllore',gym:{boss:'controllore',medal:2,
   pre:["Bijetto, prego.","...Nun ce l'hai? Lo sapevo.","Allora so' domande. Se sbaji, multa."],
   post:["Va bene, va bene. Pe' 'sta vorta chiudo 'n occhio.","Tiè, la MEDAGLIA BIJETTO 🎫. Mo' poi pure annà in Ciociaria."],
   after:["Er treno è in ritardo. Come sempre. Ma tu hai vinto."]}},
 {id:'giusy',x:51,y:40,img:'g_fronte',name:'Giusi (la Patata)',por:'g_ritratto'},
 {id:'sensei',x:44,y:52,img:'n_mewing',name:'Sensei Mortazza'},
 {id:'pipolo',x:49,y:52,img:'n_barista',name:'Er Paninaro de Pipolo'},
 {id:'sidis',x:56,y:52,img:'n_signora',name:'Cassiera der Sidis'},
 {id:'s7',x:52,y:45,type:'sign',lines:["↓ BOVILLE ERNICA · IL GIGLIO","Dojo de karate, Pipolo e Sidis. Tutto quello che serve a 'n omo."]},
 {id:'boss',x:30,y:26,img:'d_fronte',name:'Il Padrino',por:'d_ritratto'}
];
const MAP=buildMap();
const BOSSES={
 panino:{id:'b1',name:'Burgerone Imperatore',e:'🍔👑',img:'m_b1',hp:160,atk:13,mv:['Doppio Cheese Nucleare','Rutto Imperiale'],say:'INCHINATI AL GRASSO SATURO!',z:'food'},
 sora:{id:'b2',name:'Mestolo Nucleare',e:'👵🥄',img:'m_b2',hp:170,atk:14,mv:['Mestolata Nucleare','"Hai Mangiato?" Infinito'],say:"Mo' te faccio vedè io che vor dì cucinà!",z:'tras'},
 controllore:{id:'b3',name:'Obliteratrice Infernale',e:'👮🎫',img:'m_b3',hp:180,atk:15,mv:['Multa da 50 Euro','Verifica Bijetto'],say:'Documento, prego.',z:'term'},
 davide1:{id:'d1',name:'IL PADRINO',img:'d_fronte',hp:200,atk:16,mv:['Battuta da Boomer','Pane e Merda Supremo','Coro della Curva Nord','Corsetta da Cretino'],say:'Pane e merda, figlioccio. Pane e merda.'},
 davide2:{id:'d2',name:'PADRINO SCORREGGIONE',img:'d_fronte',ph2:1,hp:220,atk:19,mv:['Scorreggia de Collo','Rutto da 15 Birre','Nube Tossica Ciociara','Spiegone sur Gelato'],say:'Due giorni senza annà ar bagno. Quindici birre. Preparate, figlioccio.'}
};
MONS.forEach(m=>{ m.img='m_'+m.id; });
const SKINS=[
 {id:'felpa',n:'Felpa arancione',d:'Er classico. Sa de casa.'},
 {id:'pigiama',n:'Pigiama che puzza de merda',d:'Scoreggia er doppio. Le mosche lo seguono.'},
 {id:'cresima',n:'Vestito della Cresima',d:'Gel, candela e faccia da bravo ragazzo.'},
 {id:'coatto',n:'Coatto',d:'Tuta, catenazza e cappello ar contrario.'},
 {id:'karate',n:'Karateka de Borgata',d:'Cintura nera de pane.',lock:()=>G.s.belt>=3,how:'Prendi la cintura NERA ar dojo de Boville'},
 {id:'baba',n:'Baba Boys',d:'Giallo-verde da campione de pallanuoto.',lock:()=>!!G.s.trofei[3],how:'Vinci la Coppa Ciociara a pallanuoto'},
 {id:'padrino',n:'Padrino Junior',d:'Gessato, rosa e panino a mo\' de sigaro.',lock:()=>!!G.s.davide,how:'Batti il Padrino ar Colosseo'}
];
const skinPre=()=>{ const k=G.s&&G.s.skin; return (!k||k==='felpa')?'p':'s_'+k; };
const BGS={roma:'bg_roma',food:'bg_food',tras:'bg_tras',term:'bg_term',boss:'bg_boss',msgc:'bg_msgc',camp:'bg_campagna',boville:'bg_boville'};
const TROFEI=[{e:'🍔',n:'Medaglia Panino'},{e:'🍝',n:'Medaglia Carbonara'},{e:'🎫',n:'Medaglia Bijetto'},{e:'🏆',n:'Coppa Ciociara'}];
const SKEY='paneemerda2_pietro_v1';

/* ======================= AUDIO ======================= */
const SND={ctx:null,on:true,master:null,mus:null,cur:null,timer:null,step:0,next:0,sig:null,
 init(){ if(!this.sig){ this.sig=new Audio('a/sigla.mp3'); this.sig.loop=true; this.sig.volume=.5; }
  if(this.ctx){ if(this.ctx.state==='suspended')this.ctx.resume(); return; }
  try{ const AC=window.AudioContext||window.webkitAudioContext; this.ctx=new AC(); this.master=this.ctx.createGain(); this.master.gain.value=this.on?1:0; this.master.connect(this.ctx.destination); this.mus=this.ctx.createGain(); this.mus.gain.value=.5; this.mus.connect(this.master);}catch(e){} },
 tone(f,d,type,v,t0,slide,dest){ if(!this.ctx)return; const t=this.ctx.currentTime+(t0||0); const o=this.ctx.createOscillator(),g=this.ctx.createGain(); o.type=type||'square'; o.frequency.setValueAtTime(f,t); if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+d); g.gain.setValueAtTime(v||.05,t); g.gain.exponentialRampToValueAtTime(.0001,t+d); o.connect(g); g.connect(dest||this.master); o.start(t); o.stop(t+d+.02); },
 noise(d,v){ if(!this.ctx)return; const c=this.ctx,b=c.createBuffer(1,Math.floor(c.sampleRate*d),c.sampleRate),dt=b.getChannelData(0); for(let i=0;i<dt.length;i++)dt[i]=Math.random()*2-1; const s=c.createBufferSource(); s.buffer=b; const g=c.createGain(); g.gain.setValueAtTime(v,c.currentTime); g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d); s.connect(g); g.connect(this.master); s.start(); },
 sfx(n){ if(!this.ctx)return; const T=(...a)=>this.tone(...a);
  if(n==='blip')T(880,.03,'square',.012);
  else if(n==='ok'){T(660,.08,'square',.05);T(880,.08,'square',.05,.08);T(1320,.15,'square',.05,.16);}
  else if(n==='bad')T(220,.3,'sawtooth',.05,0,-120);
  else if(n==='hit'){T(160,.15,'square',.07,0,-100);this.noise(.12,.07);}
  else if(n==='crit'){T(200,.1,'square',.07,0,-120);this.noise(.2,.09);T(1200,.25,'triangle',.05,.1);}
  else if(n==='enc')[523,659,784,1046,784,1046].forEach((f,i)=>T(f,.07,'square',.04,i*.06));
  else if(n==='lvl')[523,659,784,1046].forEach((f,i)=>T(f,.12,'triangle',.07,i*.1));
  else if(n==='win')[784,784,784,1046].forEach((f,i)=>T(f,i==3?.45:.1,'square',.045,i*.12));
  else if(n==='heal')[440,554,659,880].forEach((f,i)=>T(f,.1,'triangle',.06,i*.07));
  else if(n==='item')[988,1319,1568].forEach((f,i)=>T(f,.12,'square',.04,i*.09));
  else if(n==='bump')T(90,.06,'square',.03);
  else if(n==='whistle'){T(2200,.25,'sine',.06);T(2400,.25,'sine',.04,.05);}
  else if(n==='splash')this.noise(.35,.12);
  else if(n==='eat'){ if(Math.random()<.6)setTimeout(()=>this.burp(),900); [0,.13,.26].forEach(t=>{ this.burst(.07,.35,3200,t); }); T(300,.12,'triangle',.05,.38,120); T(420,.1,'triangle',.05,.5,-100); }
  else if(n==='menu'){T(660,.05,'square',.03);T(990,.07,'square',.03,.05);}
  else if(n==='bark'){T(500,.08,'sawtooth',.06,0,-250);T(420,.1,'sawtooth',.06,.15,-200);}
 },
 burst(d,v,freq,t0){ const c=this.ctx,b=c.createBuffer(1,Math.floor(c.sampleRate*d),c.sampleRate),x=b.getChannelData(0); for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length); const s=c.createBufferSource(); s.buffer=b; const f=c.createBiquadFilter(); f.type='bandpass'; f.frequency.value=freq; f.Q.value=1.2; const g=c.createGain(); g.gain.value=v; s.connect(f); f.connect(g); g.connect(this.master); s.start(c.currentTime+(t0||0)); },
 step(kind){ if(!this.ctx||!this.on)return; const P={pave:[.045,.22,2200],road:[.05,.2,1500],grass:[.06,.14,900],tall:[.13,.3,2600],wood:[.06,.35,420],sand:[.07,.18,1100]}[kind]||[.05,.2,1800]; this.burst(P[0],P[1],P[2]*(0.9+Math.random()*.2)); if(kind==='wood')this.tone(130,.06,'sine',.05); },
 fart(dur){ if(!this.ctx||!this.on)return; const c=this.ctx,t=c.currentTime; dur=dur||(.35+Math.random()*.6);
  const o=c.createOscillator(); o.type='sawtooth'; const f0=65+Math.random()*55; o.frequency.setValueAtTime(f0,t); o.frequency.linearRampToValueAtTime(f0*(.55+Math.random()*.6),t+dur);
  const lfo=c.createOscillator(); lfo.frequency.value=16+Math.random()*24; const lg=c.createGain(); lg.gain.value=.6; const amp=c.createGain(); amp.gain.value=.5; lfo.connect(lg); lg.connect(amp.gain);
  const f=c.createBiquadFilter(); f.type='lowpass'; f.frequency.value=380+Math.random()*320; f.Q.value=5;
  const env=c.createGain(); env.gain.setValueAtTime(.0001,t); env.gain.linearRampToValueAtTime(.45,t+.03); env.gain.setValueAtTime(.38,t+dur*.75); env.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(amp); amp.connect(f); f.connect(env); env.connect(this.master); o.start(t); lfo.start(t); o.stop(t+dur+.05); lfo.stop(t+dur+.05); this.burst(dur*.7,.1,220); },
 burp(){ if(!this.ctx||!this.on)return; const c=this.ctx,t=c.currentTime,dur=.45+Math.random()*.45;
  const o=c.createOscillator(); o.type='sawtooth'; o.frequency.setValueAtTime(120+Math.random()*30,t); o.frequency.exponentialRampToValueAtTime(70,t+dur);
  const lfo=c.createOscillator(); lfo.frequency.value=26+Math.random()*10; const lg=c.createGain(); lg.gain.value=.5; const amp=c.createGain(); amp.gain.value=.55; lfo.connect(lg); lg.connect(amp.gain);
  const f=c.createBiquadFilter(); f.type='bandpass'; f.frequency.setValueAtTime(750,t); f.frequency.linearRampToValueAtTime(420,t+dur); f.Q.value=2.5;
  const env=c.createGain(); env.gain.setValueAtTime(.0001,t); env.gain.linearRampToValueAtTime(.6,t+.04); env.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(amp); amp.connect(f); f.connect(env); env.connect(this.master); o.start(t); lfo.start(t); o.stop(t+dur+.05); lfo.stop(t+dur+.05); },
 fadeSigla(){ if(this.cur!=='sigla'||!this.sig)return; const a=this.sig; const v0=a.volume; let k=0; const iv=setInterval(()=>{ k++; a.volume=Math.max(0,v0*(1-k/25)); if(k>=25){ clearInterval(iv); a.pause(); a.volume=.5; if(this.cur==='sigla')this.play('map'); } },100); },
 songs:{
  map:{bpm:120,mel:[72,0,76,0,79,0,76,77,79,0,81,79,77,76,74,0,72,0,76,0,79,0,84,83,81,79,77,76,74,0,72,0],bass:[48,55,48,55,53,60,53,60,48,55,48,55,50,57,55,43]},
  battle:{bpm:160,mel:[69,0,72,76,0,76,74,72,71,0,74,77,0,77,76,74,72,0,76,81,0,81,79,77,76,74,72,71,72,0,69,0],bass:[45,45,45,45,41,41,41,41,43,43,43,43,40,40,44,44]},
  boss:{bpm:172,mel:[64,0,64,67,0,64,71,0,69,67,64,0,62,64,0,0,64,0,64,67,0,64,72,71,69,71,69,67,64,0,0,0],bass:[40,40,40,40,36,36,38,38,40,40,40,40,43,43,42,42]},
  mini:{bpm:150,mel:[72,76,79,76,72,76,79,84,81,77,74,77,81,77,74,0,72,76,79,76,72,76,79,84,83,79,74,79,83,0,84,0],bass:[48,48,53,53,48,48,55,55,48,48,53,53,55,55,48,48]}
 },
 play(n){ // n: 'sigla' | synth song | null
  if(n==='sigla'){ this.stopSynth(); if(this.sig&&this.on){ this.sig.play().catch(()=>{}); } this.cur='sigla'; return; }
  if(this.sig)this.sig.pause();
  if(!this.ctx||this.cur===n)return; this.cur=n; if(!n)return; this.step=0; this.next=this.ctx.currentTime+.05; if(!this.timer)this.timer=setInterval(()=>this.tick(),25); },
 stopSynth(){ if(this.cur!=='sigla')this.cur=null; },
 tick(){ if(!this.cur||this.cur==='sigla'||!this.ctx)return; const s=this.songs[this.cur]; if(!s)return; const st=60/s.bpm/2;
  while(this.next<this.ctx.currentTime+.12){ const i=this.step%s.mel.length,m=s.mel[i],t0=this.next-this.ctx.currentTime;
   if(m)this.tone(mtof(m),st*.85,'square',.026,t0,0,this.mus);
   if(i%2===0){const b=s.bass[(i/2)%s.bass.length]; if(b)this.tone(mtof(b),st*1.7,'triangle',.07,t0,0,this.mus);}
   this.next+=st; this.step++; } },
 toggle(){ this.on=!this.on; if(this.master)this.master.gain.value=this.on?1:0; if(this.sig){ if(!this.on)this.sig.pause(); else if(this.cur==='sigla')this.sig.play().catch(()=>{}); } if(!this.on)try{speechSynthesis.cancel()}catch(e){} $('#hSnd').textContent=this.on?'🔊':'🔇'; }
};
function speak(t){ if(!SND.on)return; try{ const u=new SpeechSynthesisUtterance(t); u.lang='it-IT'; u.rate=.95; u.pitch=.6; const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.toLowerCase().startsWith('it')); if(v)u.voice=v; speechSynthesis.cancel(); speechSynthesis.speak(u);}catch(e){} }

/* ======================= STATO ======================= */
const G={mode:'load',lock:0,s:null,time:0,steps:0,bump:0,zone:''};
const P={x:4,y:7,tx:4,ty:7,dir:'down',moving:false,t:0,walk:0,trail:[]};
const newState=()=>({x:4,y:7,dir:'down',hp:100,lv:1,xp:0,suppli:2,trofei:[false,false,false,false],beaten:{},pag:{},dex:{},correct:0,wrong:0,faints:0,f:{},lolli:0,panino:0,goals:0,prize:null,code:null,rank:null,score:0,davide:false,belt:0,batt:100,ride:false,skin:'felpa',skinsSeen:{}});
const maxHP=()=>100+(G.s.lv-1)*12+(G.s.f.bianchi?20:0);
const xpNeed=lv=>50+lv*25;
const nTro=()=>G.s.trofei.filter(Boolean).length;
const allTro=()=>nTro()===4;
const nPag=()=>Object.keys(G.s.pag).length;
const nDex=()=>Object.keys(G.s.dex).length;
const hasLolli=()=>G.s.lolli>=3;
function score(){ const s=G.s; return s.correct*10+nPag()*40+nDex()*25+nTro()*100+['gamer','tiktoker','coatto','mono'].filter(k=>s.beaten[k]).length*30+s.lv*20+(s.davide?200:0)+(hasLolli()?150:0)+s.panino*20+s.goals*15+(s.belt||0)*40-s.faints*30; }
function rankOf(sc){ let r=CONFIG.ranks[0]; CONFIG.ranks.forEach(k=>{if(sc>=k.min)r=k;}); return r; }
function save(){ try{ G.s.x=P.x;G.s.y=P.y;G.s.dir=P.dir; localStorage.setItem(SKEY,JSON.stringify(G.s)); }catch(e){} }
function loadSave(){ try{ const t=localStorage.getItem(SKEY); return t?JSON.parse(t):null; }catch(e){ return null; } }
function hud(){ if(!G.s)return; const sb=$('#hScoot'); sb.classList.toggle('hidden',!G.s.f.scooter); sb.textContent=G.s.ride?`🛴 ${G.s.batt}%`:'🛴'; sb.classList.toggle('on',!!G.s.ride); $('#hTro').textContent='🏆 '+G.s.trofei.map((m,i)=>m?TROFEI[i].e:'·').join(''); $('#hLol').textContent=hasLolli()?'🐶 ✓':`🐶 ${G.s.lolli}/3`; $('#hHp').textContent=`❤️ ${G.s.hp} · Lv${G.s.lv}`; }

/* ======================= TERRENO (pre-render) ======================= */
let GROUND=null;
function paintGround(){
 const c=document.createElement('canvas'); c.width=MW*TS; c.height=MH*TS; const g=c.getContext('2d');
 const base={[T.G]:'#86cf5f',[T.TALL]:'#79c455',[T.ROAD]:'#55514b',[T.WATER]:'#3fa7e2',[T.BRIDGE]:'#d9c49c',[T.FENCE]:'#e6d7b6',[T.SAND]:'#ecd49a',[T.PATH]:'#dcbf86',[T.HILL]:'#74ba4f',[T.FLOWER]:'#86cf5f',[T.GATE]:'#ecd49a',[T.PAVE]:'#dcd5c6',[T.BORGO]:'#dcc8a4'};
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){ const t=UNDER[y][x]; g.fillStyle=base[t]||'#86cf5f'; g.fillRect(x*TS,y*TS,TS,TS); }
 seed=11;
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){ const t=UNDER[y][x],X=x*TS,Y=y*TS;
  if(t===T.G||t===T.HILL||t===T.FLOWER){ for(let k=0;k<5;k++){ const px=X+srand()*TS,py=Y+srand()*TS; g.strokeStyle=t===T.HILL?'#5e9e3e':'#6db84a'; g.lineWidth=2; g.beginPath(); g.moveTo(px,py); g.lineTo(px-2,py-5); g.moveTo(px,py); g.lineTo(px+2,py-5); g.stroke(); }
   if(srand()<.25){ g.fillStyle='#a8e07f'; g.beginPath(); g.arc(X+srand()*TS,Y+srand()*TS,2,0,7); g.fill(); }
   if(t===T.HILL&&srand()<.15){ g.fillStyle='#b8b2a2'; g.strokeStyle='#5c5648'; g.lineWidth=1.5; g.beginPath(); g.ellipse(X+srand()*30+5,Y+srand()*30+5,5,3.5,0,0,7); g.fill(); g.stroke(); }
   if(t===T.FLOWER){ for(let k=0;k<6;k++){ const fx=X+5+srand()*30,fy=Y+5+srand()*30,col=pick(['#ff6b81','#ffd32a','#fff','#c56cf0']); g.fillStyle=col; for(let a=0;a<5;a++){g.beginPath();g.arc(fx+Math.cos(a*1.26)*3,fy+Math.sin(a*1.26)*3,2.2,0,7);g.fill();} g.fillStyle='#ff9f1a'; g.beginPath(); g.arc(fx,fy,1.6,0,7); g.fill(); } }
  }
  if(t===T.ROAD){ for(let j=0;j<4;j++)for(let i=0;i<5;i++){ const ox=(j%2)*5; g.fillStyle=['#7d776e','#736d65','#878177'][(i+j*3+x+y)%3]; rr(g,X+i*10+ox-5,Y+j*10+1,8.5,8.5,2.5); g.fill(); g.fillStyle='rgba(255,255,255,.08)'; g.fillRect(X+i*10+ox-4,Y+j*10+2,6,2); } }
  if(t===T.PAVE){ const off=(y%2)*10; g.strokeStyle='#c2b9a6'; g.lineWidth=1.2; for(let i=-1;i<3;i++){ g.strokeRect(X+i*20+off+.5,Y+.5,20,20); g.strokeRect(X+i*20+.5,Y+20.5,20,20); } if(srand()<.12){ g.fillStyle='rgba(120,110,90,.12)'; g.beginPath(); g.ellipse(X+srand()*30+5,Y+srand()*30+5,6,4,0,0,7); g.fill(); } }
  if(t===T.BORGO){ for(let k=0;k<6;k++){ g.fillStyle=['#cdb894','#d6c3a0','#c4ae88'][k%3]; g.strokeStyle='#a8916b'; g.lineWidth=1.2; rr(g,X+(k%3)*13+1+(y%2)*4,Y+Math.floor(k/3)*20+2,11+srand()*2,16,3); g.fill(); g.stroke(); } }
  if(t===T.PATH){ for(let k=0;k<4;k++){ g.fillStyle='#c4a46b'; g.beginPath(); g.arc(X+srand()*TS,Y+srand()*TS,1.5+srand()*1.5,0,7); g.fill(); } }
  if(t===T.SAND){ if(srand()<.5){ g.fillStyle='#d9bd80'; g.beginPath(); g.arc(X+srand()*TS,Y+srand()*TS,1.5,0,7); g.fill(); } }
  if(t===T.FENCE){ g.fillStyle='#d6c49e'; g.fillRect(X,Y+TS-8,TS,8); g.strokeStyle='#a9976f'; g.lineWidth=2; g.strokeRect(X+1,Y+1,TS/2-2,TS/2-2); g.strokeRect(X+TS/2+1,Y+TS/2+1,TS/2-2,TS/2-2); g.strokeRect(X+TS/2+1,Y+1,TS/2-2,TS/2-2); g.strokeRect(X+1,Y+TS/2+1,TS/2-2,TS/2-2); }
  if(t===T.BRIDGE){ g.fillStyle='#b9a37a'; g.fillRect(X,Y,TS,5); g.fillRect(X,Y+TS-5,TS,5); g.strokeStyle='#8a7556'; g.lineWidth=2; g.beginPath(); g.moveTo(X,Y+5); g.lineTo(X+TS,Y+5); g.moveTo(X,Y+TS-5); g.lineTo(X+TS,Y+TS-5); g.stroke(); }
  if(t===T.TALL){ for(let k=0;k<7;k++){ const bx=X+3+k*5.3+srand()*2, h=16+srand()*12; g.fillStyle=k%2?'#3d9a33':'#4fae3f'; g.strokeStyle='#22581d'; g.lineWidth=1.6; g.beginPath(); g.moveTo(bx-3,Y+TS); g.quadraticCurveTo(bx-1,Y+TS-h*.6,bx+1+srand()*3,Y+TS-h); g.quadraticCurveTo(bx+2,Y+TS-h*.5,bx+4,Y+TS); g.closePath(); g.fill(); g.stroke(); }
   for(let k=0;k<6;k++){ const bx=X+1+k*6.5+srand()*2, h=12+srand()*10; g.fillStyle='#5dbb48'; g.strokeStyle='#22581d'; g.lineWidth=1.4; g.beginPath(); g.moveTo(bx-3,Y+TS*.55); g.quadraticCurveTo(bx,Y+TS*.55-h*.6,bx+2,Y+TS*.55-h); g.quadraticCurveTo(bx+2,Y+TS*.55-h*.4,bx+4,Y+TS*.55); g.closePath(); g.fill(); g.stroke(); } }
 }
 // bordi: acqua con riva, strade con cordolo
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){ const t=UNDER[y][x],X=x*TS,Y=y*TS;
  const nb=(dx,dy)=>{const yy=y+dy,xx=x+dx; return (yy<0||xx<0||yy>=MH||xx>=MW)?t:UNDER[yy][xx];};
  if(t===T.WATER){ [[1,0],[-1,0]].forEach(([dx])=>{ const n=nb(dx,0); if(n!==T.WATER&&n!==T.BRIDGE){ g.fillStyle='#e3cf98'; g.fillRect(dx>0?X+TS-5:X,Y,5,TS); g.fillStyle='#22558a'; g.fillRect(dx>0?X+TS-7:X+5,Y,2,TS);} }); }
  if(t===T.ROAD){ [[0,1],[0,-1],[1,0],[-1,0]].forEach(([dx,dy])=>{ const n=nb(dx,dy); if(n!==T.ROAD&&n!==T.BRIDGE&&n!==T.GATE){ g.fillStyle='#f1ece2'; if(dy)g.fillRect(X,dy>0?Y+TS-5:Y,TS,5); else g.fillRect(dx>0?X+TS-5:X,Y,5,TS); g.fillStyle='#8f887b'; if(dy)g.fillRect(X,dy>0?Y+TS-6:Y+5,TS,1.5); else g.fillRect(dx>0?X+TS-6:X+5,Y,1.5,TS);} });
   const isR=(dx,dy)=>{const n=nb(dx,dy);return n===T.ROAD;};
   const hor=isR(1,0)||isR(-1,0), ver=isR(0,1)||isR(0,-1);
   const nearX=[1,-1].some(d=>{const yy=y,xx=x+d*2; return xx>0&&xx<MW&&UNDER[yy][xx+(d>0?-1:1)]===T.ROAD&&(UNDER[yy-1]?.[xx-d]===T.ROAD&&UNDER[yy+1]?.[xx-d]===T.ROAD);});
   if(hor&&!ver){ const L=UNDER[y][x-1],Rr=UNDER[y][x+1]; const jL=UNDER[y-1]?.[x-1]===T.ROAD&&UNDER[y+1]?.[x-1]===T.ROAD, jR=UNDER[y-1]?.[x+1]===T.ROAD&&UNDER[y+1]?.[x+1]===T.ROAD; if(jL||jR){ g.fillStyle='rgba(255,255,255,.85)'; for(let k=3;k<TS;k+=8)g.fillRect(X+6,Y+k,TS-12,4); } }
   if(ver&&!hor){ const jU=UNDER[y-1]?.[x-1]===T.ROAD&&UNDER[y-1]?.[x+1]===T.ROAD, jD=UNDER[y+1]?.[x-1]===T.ROAD&&UNDER[y+1]?.[x+1]===T.ROAD; if(jU||jD){ g.fillStyle='rgba(255,255,255,.85)'; for(let k=3;k<TS;k+=8)g.fillRect(X+k,Y+6,4,TS-12); } }
  }
 }
 GROUND=c;
}
function rr(g,x,y,w,h,r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); }
let TREE=null, GRASSFRONT=null;
function drawShop(b,tm){ const g=ctx,X=b.x*TS,W=b.w*TS,Yb=(b.y+b.h)*TS+4,fh=b.h*TS*.82,rt=Yb-fh;
 g.lineWidth=3; g.strokeStyle='#20182e';
 g.fillStyle='rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(X+W/2,Yb,W*.55,10,0,0,7); g.fill();
 if(b.draw==='garba'){ // palazzo rosso de Garbatella, alberato
  g.fillStyle='#b5402e'; g.fillRect(X+6,rt-10,W-12,fh+10); g.strokeRect(X+6,rt-10,W-12,fh+10);
  g.fillStyle='#8e2f22'; g.beginPath(); g.moveTo(X-8,rt-8); g.lineTo(X+W/2,rt-62); g.lineTo(X+W+8,rt-8); g.closePath(); g.fill(); g.stroke();
  g.fillStyle='#a33a28'; for(let i=0;i<5;i++){ g.beginPath(); g.moveTo(X+10+i*8,rt-14-i*10); g.lineTo(X+W-10-i*8,rt-14-i*10); g.stroke(); }
  for(let row=0;row<3;row++) for(let col=0;col<4;col++){ const wx=X+22+col*((W-44)/3)-12, wy=rt+8+row*40; if(row===2&&(col===1||col===2))continue;
   g.fillStyle='#3d6b3a'; g.fillRect(wx-6,wy,6,26); g.fillRect(wx+24,wy,6,26); g.fillStyle='#2b2238'; rr(g,wx,wy,24,26,10); g.fill(); g.stroke(); g.fillStyle='#ffd98a'; if((row+col)%3===0){ rr(g,wx+3,wy+3,18,20,8); g.fill(); } }
  g.fillStyle='#e8d6b0'; rr(g,X+W/2-26,Yb-62,52,62,24); g.fill(); g.stroke(); g.fillStyle='#5a3a22'; rr(g,X+W/2-20,Yb-54,40,54,18); g.fill(); g.stroke();
  sign(X+W/2,rt+2,'GARBATELLA','#f4ead2','#8e2f22',W-20,22);
  [[X-6,Yb-10],[X+W+6,Yb-10]].forEach(([tx,ty])=>{ g.fillStyle='#6b4a2b'; g.fillRect(tx-5,ty-46,10,46); g.strokeRect(tx-5,ty-46,10,46); g.fillStyle='#3f8a3a'; g.beginPath(); g.arc(tx,ty-70,30,0,7); g.arc(tx-18,ty-52,20,0,7); g.arc(tx+18,ty-52,20,0,7); g.fill(); g.stroke(); g.fillStyle='#57a84f'; g.beginPath(); g.arc(tx-8,ty-78,12,0,7); g.fill(); });
  return; }
 if(b.draw==='tuktuk'){
  g.fillStyle='#1e3f8c'; g.fillRect(X,rt-6,W,fh+6); g.strokeRect(X,rt-6,W,fh+6);
  g.fillStyle='#9aa0aa'; g.fillRect(X+10,Yb-70,W-20,70); g.strokeRect(X+10,Yb-70,W-20,70); g.strokeStyle='#6d727b'; g.lineWidth=2; for(let y=Yb-64;y<Yb;y+=7){ g.beginPath(); g.moveTo(X+12,y); g.lineTo(X+W-12,y); g.stroke(); }
  g.strokeStyle='#20182e'; g.lineWidth=3;
  sign(X+W/2,rt+14,'TUK TUK','#ffd21f','#1e3f8c',W-10,30); sign(X+W/2,rt+42,'thai food','#1e3f8c','#ffd21f',W-40,13);
  g.save(); g.translate(X+W/2,Yb-38); g.rotate(-.08); sign(0,0,'CHIUSO','#fff','#d0302a',90,18); g.restore();
  return; }
 if(b.draw==='gelato'){
  g.fillStyle='#ffd6e3'; g.fillRect(X,rt,W,fh); g.strokeRect(X,rt,W,fh);
  for(let i=0;i<W;i+=20){ g.fillStyle=(i/20)%2?'#fff':'#ff6f9a'; g.beginPath(); g.moveTo(X+i-4,rt-4); g.lineTo(X+i+16,rt-4); g.lineTo(X+i+14,rt+16); g.lineTo(X+i-2,rt+16); g.closePath(); g.fill(); }
  g.fillStyle='#bfefff'; g.fillRect(X+10,Yb-62,W-60,44); g.strokeRect(X+10,Yb-62,W-60,44);
  ['#a8e6a1','#6b3a22','#fff3c4','#ff8fb0','#d9b38c'].forEach((c,i)=>{ g.fillStyle=c; g.beginPath(); g.ellipse(X+22+i*((W-84)/4),Yb-26,9,7,0,0,7); g.fill(); });
  g.fillStyle='#9fe6ff'; g.fillRect(X+W-44,Yb-66,32,66); g.strokeRect(X+W-44,Yb-66,32,66);
  sign(X+W/2,rt-26,'GELATO BACIATO','#ff6f9a','#fff',W+20,22);
  g.font='30px serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('🍦',X+W/2,rt-62+Math.sin(tm/350)*4); g.font='16px serif'; g.fillText('💋',X+W/2+22,rt-70+Math.cos(tm/300)*3);
  return; }
 if(b.draw==='bianchi'){
  g.fillStyle='#f3e6c8'; g.fillRect(X,rt,W,fh); g.strokeRect(X,rt,W,fh);
  for(let i=0;i<W;i+=16){ g.fillStyle=(i/16)%2?'#f3e6c8':'#8a4b25'; g.beginPath(); g.moveTo(X+i-4,rt-2); g.lineTo(X+i+12,rt-2); g.lineTo(X+i+10,rt+14); g.lineTo(X+i-2,rt+14); g.closePath(); g.fill(); }
  g.fillStyle='#ffe0a8'; g.fillRect(X+8,Yb-60,W-16,40); g.strokeRect(X+8,Yb-60,W-16,40);
  g.font='18px serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('🍕🥖🍕',X+W/2,Yb-40);
  sign(X+W/2,rt-24,'FORNO BIANCHI','#8a4b25','#fff3c4',W+30,20);
  return; }
 if(b.draw==='dojo'){
  g.fillStyle='#f4ead2'; g.fillRect(X+8,rt+10,W-16,fh-10); g.strokeRect(X+8,rt+10,W-16,fh-10);
  g.fillStyle='#c0392b'; [X+8,X+W-22,X+W/2-7].forEach(px=>{ g.fillRect(px,rt+10,14,fh-10); g.strokeRect(px,rt+10,14,fh-10); });
  g.fillStyle='#8a5a2b'; g.fillRect(X+W/2-30,Yb-58,60,58); g.strokeRect(X+W/2-30,Yb-58,60,58); g.fillStyle='#f4ead2'; g.fillRect(X+W/2-2,Yb-58,4,58);
  g.fillStyle='#2b2238'; g.beginPath(); g.moveTo(X-18,rt+22); g.quadraticCurveTo(X+W/2,rt-6,X+W+18,rt+22); g.lineTo(X+W+4,rt+4); g.quadraticCurveTo(X+W/2,rt-58,X-4,rt+4); g.closePath(); g.fill(); g.stroke();
  g.fillStyle='#3d3150'; g.beginPath(); g.moveTo(X+20,rt-24); g.quadraticCurveTo(X+W/2,rt-74,X+W-20,rt-24); g.lineTo(X+W-34,rt-40); g.quadraticCurveTo(X+W/2,rt-96,X+34,rt-40); g.closePath(); g.fill(); g.stroke();
  sign(X+W/2,rt+30,'DOJO KARATE','#20182e','#ffc83d',150); sign(X+W/2,rt+56,'de Borgata','#c0392b','#fff',110,15);
  g.font='22px serif'; g.textAlign='center'; g.fillText('🥋',X+30,Yb-64); return; }
 const wall=b.draw==='pipolo'?'#2b2238':'#f2f2f2', roof=b.draw==='pipolo'?'#ff7a1f':'#d9dde3';
 g.fillStyle=roof; g.fillRect(X,rt-34,W,34); g.strokeRect(X,rt-34,W,34);
 g.fillStyle=wall; g.fillRect(X,rt,W,fh); g.strokeRect(X,rt,W,fh);
 g.fillStyle='#8fd3ff'; g.fillRect(X+12,Yb-74,W/2-30,48); g.strokeRect(X+12,Yb-74,W/2-30,48); g.fillRect(X+W/2+18,Yb-74,W/2-30,48); g.strokeRect(X+W/2+18,Yb-74,W/2-30,48);
 g.fillStyle='#9fe6ff'; g.fillRect(X+W/2-16,Yb-66,32,66); g.strokeRect(X+W/2-16,Yb-66,32,66);
 if(b.draw==='pipolo'){
  const fl=Math.floor(tm/400)%6===0; sign(X+W/2,rt+28,'PIPOLO',fl?'#5a2a10':'#ff7a1f','#fff3c4',W-30,30);
  g.font='34px serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('🍔',X+W/2,rt-60+Math.sin(tm/400)*3);
  for(let i=0;i<W;i+=20){ g.fillStyle=(i/20)%2?'#ffc83d':'#e74c3c'; g.beginPath(); g.moveTo(X+i,rt); g.lineTo(X+i+20,rt); g.lineTo(X+i+10,rt+12); g.closePath(); g.fill(); }
 } else {
  sign(X+W/2,rt+26,'SIDIS','#1e5fb4','#fff',W-40,28); sign(X+W/2,rt+52,'supermercato','#20182e','#fff',W-60,13);
  g.fillStyle='#c9ced6'; for(let i=0;i<3;i++){ g.fillRect(X+W-40+i*4,Yb-18,26,14); g.strokeRect(X+W-40+i*4,Yb-18,26,14); }
 } }
function sign(x,y,t,bg,fg,w,fs){ const g=ctx; fs=fs||20; g.font=`${fs}px Bangers, Nunito, sans-serif`; const tw=Math.min(w,g.measureText(t).width+20); g.fillStyle=bg; g.strokeStyle='#20182e'; g.lineWidth=2.5; rr(g,x-tw/2,y-fs*.75,tw,fs*1.5,6); g.fill(); g.stroke(); g.fillStyle=fg; g.textAlign='center'; g.textBaseline='middle'; g.fillText(t,x,y+1); }
function paintSprites(){
 TREE=[0,1].map(v=>{ const c=document.createElement('canvas'); c.width=64; c.height=84; const g=c.getContext('2d');
  g.fillStyle='rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(32,78,22,6,0,0,7); g.fill();
  g.fillStyle='#7a4a24'; g.strokeStyle='#2b1a10'; g.lineWidth=2.5; rr(g,26,48,12,30,4); g.fill(); g.stroke();
  const cols=v?['#2f8a3a','#3fa64a','#5fc85e']:['#3a8f2e','#4fae3c','#74cf55'];
  [[32,34,24],[18,40,15],[46,40,15],[32,22,17]].forEach(([x,y,r])=>{ g.fillStyle=cols[0]; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.stroke(); });
  [[32,34,21],[18,40,12],[46,40,12],[32,22,14]].forEach(([x,y,r])=>{ g.fillStyle=cols[1]; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
  g.fillStyle=cols[2]; [[26,24,6],[40,30,5],[20,36,4]].forEach(([x,y,r])=>{ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); });
  return c; });
 const c=document.createElement('canvas'); c.width=TS; c.height=22; const g=c.getContext('2d');
 for(let k=0;k<8;k++){ const bx=2+k*5, h=12+(k%3)*4; g.fillStyle=k%2?'#3d9a33':'#5dbb48'; g.strokeStyle='#22581d'; g.lineWidth=1.4; g.beginPath(); g.moveTo(bx-3,22); g.quadraticCurveTo(bx,22-h*.6,bx+2,22-h); g.quadraticCurveTo(bx+2,22-h*.4,bx+4,22); g.closePath(); g.fill(); g.stroke(); }
 GRASSFRONT=c;
}

/* ======================= RENDER ======================= */
const cv=$('#c'), ctx=cv.getContext('2d');
let VW=400,VH=400,K=1,DPR=1,CAM={x:0,y:0};
function resize(){ DPR=Math.min(2,window.devicePixelRatio||1); const r=cv.getBoundingClientRect(); cv.width=Math.round(r.width*DPR); cv.height=Math.round(r.height*DPR);
 const tileCss=Math.max(38,Math.min(58,r.width/9)); K=(tileCss/TS)*DPR; VW=cv.width/K; VH=cv.height/K; }
addEventListener('resize',resize); try{ new ResizeObserver(()=>resize()).observe(cv); }catch(e){}
function drawImgFeet(im,cx,by,h,flip,alpha){ if(!im||!im.complete||!im.naturalWidth)return; const w=h*im.naturalWidth/im.naturalHeight; ctx.save(); if(alpha!=null)ctx.globalAlpha=alpha; if(flip){ ctx.translate(cx,0); ctx.scale(-1,1); ctx.drawImage(im,-w/2,by-h,w,h);} else ctx.drawImage(im,cx-w/2,by-h,w,h); ctx.restore(); }
function shadow(cx,by,rw){ ctx.fillStyle='rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(cx,by-2,rw,rw*.32,0,0,7); ctx.fill(); }
function charImg(set,dir){ return IMG[set+(dir==='up'?'_schiena':dir==='down'?'_fronte':'_profilo')]; }
const visible=n=>!(n.id==='davide'&&allTro()) && !(n.id==='davidePool'&&false);
function needsBang(n){ if(n.trainer||n.gym)return !G.s.beaten[n.id]; if(n.id==='davide')return !G.s.f.met; if(n.id==='davidePool')return G.s.trofei.slice(0,3).every(Boolean)&&!G.s.trofei[3]; if(n.id==='boss')return allTro()&&!G.s.davide; return false; }
function render(){
 const tm=G.time;
 const fx=(P.moving?P.x+(P.tx-P.x)*P.t:P.x)*TS+TS/2, fy=(P.moving?P.y+(P.ty-P.y)*P.t:P.y)*TS+TS/2;
 let tx=fx-VW/2, ty=fy-VH*.42; tx=Math.max(0,Math.min(MW*TS-VW,tx)); ty=Math.max(0,Math.min(MH*TS-VH,ty));
 CAM.x+=(tx-CAM.x)*.25; CAM.y+=(ty-CAM.y)*.25; if(Math.abs(tx-CAM.x)>200||Math.abs(ty-CAM.y)>200){CAM.x=tx;CAM.y=ty;}
 const cx=CAM.x,cy=CAM.y;
 ctx.setTransform(1,0,0,1,0,0); ctx.fillStyle='#2e6b2a'; ctx.fillRect(0,0,cv.width,cv.height);
 ctx.setTransform(K,0,0,K,-cx*K,-cy*K); ctx.imageSmoothingEnabled=true;
 { const sx=Math.max(0,Math.floor(cx)),sy=Math.max(0,Math.floor(cy)),sw=Math.min(GROUND.width-sx,Math.ceil(VW)+2),sh=Math.min(GROUND.height-sy,Math.ceil(VH)+2); if(sw>0&&sh>0)ctx.drawImage(GROUND,sx,sy,sw,sh,sx,sy,sw,sh); }
 const x0=Math.max(0,Math.floor(cx/TS)-1),y0=Math.max(0,Math.floor(cy/TS)-1),x1=Math.min(MW-1,Math.ceil((cx+VW)/TS)+1),y1=Math.min(MH-1,Math.ceil((cy+VH)/TS)+3);
 // acqua animata
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++) if(UNDER[y][x]===T.WATER&&MAP[y][x]!==T.BRIDGE){ const X=x*TS,Y=y*TS,o=(tm/60+y*13)%TS; ctx.strokeStyle='rgba(255,255,255,.45)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(X+8,Y+o); ctx.quadraticCurveTo(X+15,Y+o-3,X+22,Y+o); ctx.stroke(); if((x+y)%2){ const o2=(o+20)%TS; ctx.beginPath(); ctx.moveTo(X+20,Y+o2); ctx.quadraticCurveTo(X+26,Y+o2-3,X+32,Y+o2); ctx.stroke(); } }
 const ents=[];
 BLDS.forEach(b=>{ if((b.x+b.w+3)*TS<cx||(b.x-3)*TS>cx+VW||(b.y-6)*TS>cy+VH||(b.y+b.h+1)*TS<cy)return; ents.push({y:b.flat?(b.y)*TS:(b.y+b.h)*TS, f:()=>{ if(b.draw){ drawShop(b,tm); return; } const im=IMG[b.k]; const w=b.dw*TS, h=w*im.naturalHeight/im.naturalWidth; ctx.drawImage(im,(b.x+b.w/2)*TS-w/2,(b.y+b.h)*TS-h+6,w,h); }}); });
 TREES.forEach(([x,y],i)=>{ if(x<x0||x>x1||y<y0||y>y1)return; ents.push({y:(y+1)*TS,f:()=>ctx.drawImage(TREE[i%2],x*TS+TS/2-32,(y+1)*TS-80,64,84)}); });
 for(let x=x0;x<=x1;x++){ for(const y of [0,MH-1]) if(y>=y0&&y<=y1) ents.push({y:(y+1)*TS,f:()=>ctx.drawImage(TREE[(x+y)%2],x*TS+TS/2-32,(y+1)*TS-80,64,84)}); }
 for(let y=y0;y<=y1;y++){ for(const x of [0,MW-1]) if(x>=x0&&x<=x1) ents.push({y:(y+1)*TS,f:()=>ctx.drawImage(TREE[(x+y)%2],x*TS+TS/2-32,(y+1)*TS-80,64,84)}); }
 LAMPS.forEach(([x,y])=>{ if(x<x0||x>x1||y<y0||y>y1)return; ents.push({y:(y+1)*TS,f:()=>{ const X=x*TS+TS/2,Y=(y+1)*TS-6; shadow(X,Y+4,8); ctx.fillStyle='#2f3a33'; ctx.strokeStyle='#121815'; ctx.lineWidth=2; rr(ctx,X-3,Y-58,6,58,2); ctx.fill(); ctx.stroke(); rr(ctx,X-8,Y-6,16,6,2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(X,Y-58); ctx.quadraticCurveTo(X+2,Y-70,X+12,Y-66); ctx.stroke(); ctx.fillStyle='#2f3a33'; rr(ctx,X+6,Y-68,13,8,3); ctx.fill(); ctx.stroke(); ctx.fillStyle='rgba(255,230,140,.95)'; ctx.fillRect(X+8,Y-60,9,3); }}); });
 if(!allTro()&&28>=y0&&28<=y1) ents.push({y:29*TS,f:()=>{ const X=30*TS,Y=28*TS; ctx.fillStyle='#2d2d2d'; for(let i=3;i<TS;i+=7)ctx.fillRect(X+i,Y-14,3,TS+10); ctx.fillRect(X,Y-10,TS,4); ctx.fillRect(X,Y+TS-10,TS,4); ctx.fillStyle='#ffc83d'; ctx.beginPath(); ctx.arc(X+TS/2,Y+TS/2-4,6,0,7); ctx.fill(); }});
 PAGS.forEach(([x,y],i)=>{ if(G.s.pag[i]||x<x0||x>x1||y<y0||y>y1)return; ents.push({y:(y+1)*TS-1,f:()=>{ const b=Math.sin(tm/300+i)*3; ctx.fillStyle='rgba(255,215,80,.35)'; ctx.beginPath(); ctx.arc(x*TS+TS/2,y*TS+TS/2+b,15,0,7); ctx.fill(); ctx.font='24px serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('🥖',x*TS+TS/2,y*TS+TS/2+b); if(Math.floor(tm/250+i)%4===0){ctx.fillText('✨',x*TS+TS/2+12,y*TS+8+b);} }}); });
 if(!hasLolli()){ const sp=LSPOT[G.s.lolli]; if(sp&&G.s.f.met){ const [x,y]=sp; ents.push({y:(y+1)*TS,f:()=>{ const b=Math.abs(Math.sin(tm/250))*3; shadow(x*TS+TS/2,(y+1)*TS,14); drawImgFeet(IMG.l_triste,x*TS+TS/2,(y+1)*TS-b,34,false); ctx.font='16px serif'; ctx.textAlign='center'; ctx.fillText(Math.floor(tm/600)%2?'❓':'💦',x*TS+TS/2+16,y*TS-4); }}); } }
 NPCS.filter(visible).forEach(n=>{ if(n.x<x0||n.x>x1||n.y<y0||n.y>y1)return; ents.push({y:(n.y+1)*TS,f:()=>{ const X=n.x*TS+TS/2,Y=(n.y+1)*TS;
   if(n.type==='sign'){ ctx.fillStyle='#7a4a24'; ctx.strokeStyle='#2b1a10'; ctx.lineWidth=2; ctx.fillRect(X-2,Y-22,4,20); rr(ctx,X-16,Y-38,32,20,4); ctx.fillStyle='#d8a764'; ctx.fill(); ctx.stroke(); ctx.fillStyle='#7a4a24'; ctx.fillRect(X-10,Y-32,20,2); ctx.fillRect(X-10,Y-27,14,2); return; }
   if(n.type==='nasone'){ shadow(X,Y,10); ctx.fillStyle='#355e3b'; ctx.strokeStyle='#14281a'; ctx.lineWidth=2; rr(ctx,X-8,Y-34,16,32,6); ctx.fill(); ctx.stroke(); ctx.fillRect(X+6,Y-24,8,4); const w=Math.floor(tm/90)%4; ctx.fillStyle='#8fd3ff'; ctx.fillRect(X+12,Y-20+w,2,6); ctx.fillStyle='rgba(120,200,255,.5)'; ctx.beginPath(); ctx.ellipse(X+13,Y-3,6,2,0,0,7); ctx.fill(); return; }
   shadow(X,Y,14); const breathe=Math.sin(tm/500+n.x)*0.8; drawImgFeet(IMG[n.img],X,Y-2,72+breathe,n.flip);
   if(needsBang(n)){ const b=Math.floor(tm/300)%2*3; ctx.fillStyle='#ffd32a'; ctx.strokeStyle='#20182e'; ctx.lineWidth=2.5; rr(ctx,X-9,Y-92-b,18,22,6); ctx.fill(); ctx.stroke(); ctx.fillStyle='#20182e'; ctx.font='bold 16px Nunito,sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('!',X,Y-81-b); } }}); });
 if(hasLolli()){ const tp=P.trail[0]||{x:fx,y:fy-TS/2,dir:P.dir}; ents.push({y:tp.y+TS/2,f:()=>{ const mv=P.moving; const b=mv?Math.abs(Math.sin(tm/90))*3:0; shadow(tp.x,tp.y+TS/2,12); drawImgFeet(mv?IMG.l_corsa:IMG.l_seduto,tp.x,tp.y+TS/2-b,mv?30:34,tp.dir==='left'); }}); }
 ents.push({y:fy+TS/2+.5,f:()=>{ const bob=P.moving?Math.abs(Math.sin(P.walk*Math.PI))*4:0, sway=P.moving?Math.sin(P.walk*Math.PI)*.05:0;
   if(G.s.ride){ const jt=UNDER[Math.round((fy-TS/2)/TS)]?.[Math.round((fx-TS/2)/TS)]===T.ROAD&&P.moving?(Math.random()-.5)*2:0; const fl=P.dir==='left'?-1:1, by=fy+TS/2+jt; ctx.strokeStyle='#20182e'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(fx-18*fl,by-5); ctx.lineTo(fx+18*fl,by-5); ctx.stroke(); ctx.strokeStyle='#333'; ctx.beginPath(); ctx.moveTo(fx+16*fl,by-5); ctx.lineTo(fx+12*fl,by-48); ctx.lineTo(fx+4*fl,by-48); ctx.stroke(); ctx.fillStyle='#111'; [-16,16].forEach(o=>{ ctx.beginPath(); ctx.arc(fx+o*fl,by-2,5,0,7); ctx.fill(); }); if(P.moving){ ctx.fillStyle='rgba(255,255,255,.6)'; for(let k=0;k<3;k++)ctx.fillRect(fx-(30+k*8)*fl*(P.dir==='up'||P.dir==='down'?0:1),fy+TS/2-30+k*8,10,2); } }
   shadow(fx,fy+TS/2,15); ctx.save(); ctx.translate(fx,fy+TS/2-(G.s.ride?8:0)); ctx.rotate(sway); ctx.translate(-fx,-(fy+TS/2)); drawImgFeet(charImg(skinPre(),P.dir),fx,fy+TS/2-2-bob,74,P.dir==='left'); ctx.restore();
   if(P.puff&&G.time-P.puff.t<900){ const k=(G.time-P.puff.t)/900; ctx.save(); ctx.globalAlpha=1-k; ctx.font='bold 22px Nunito,sans-serif'; ctx.textAlign='center'; ctx.fillText(P.puff.e,fx+(P.puff.e==='💨'?-18:18),fy-48-k*24); ctx.restore(); }
   const tt=MAP[Math.round((fy-TS/2)/TS)]?.[Math.round((fx-TS/2)/TS)]; if(tt===T.TALL&&!P.moving)ctx.drawImage(GRASSFRONT,fx-TS/2,fy+TS/2-22); }});
 ents.sort((a,b)=>a.y-b.y).forEach(e=>e.f());
 ctx.setTransform(1,0,0,1,0,0);
}

/* ======================= INPUT ======================= */
const DIRS={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const held=[]; let padDir=null;
const KEYMAP={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
addEventListener('keydown',e=>{ const d=KEYMAP[e.code]; if(d){e.preventDefault(); if(!held.includes(d))held.push(d);}
 if(['Space','Enter','KeyZ'].includes(e.code)){e.preventDefault(); if(!e.repeat)pressA();}
 if(['KeyX','Escape','KeyM'].includes(e.code)){ if(!e.repeat)pressB(); }
 const dg=/^(Digit|Numpad)([1-6])$/.exec(e.code); if(dg&&!e.repeat){ const n=+dg[2]-1;
  if(!$('#bQuiz').classList.contains('hidden')){ const b=$('#qOpts').children[n]; if(b&&!b.disabled)b.click(); }
  else if(!$('#bMenu').classList.contains('hidden')){ const b=$('#bMenu').children[n]; if(b)b.click(); }
  else if(D.choice){ const b=Dc.children[n]; if(b)b.click(); } } });
addEventListener('keyup',e=>{ const d=KEYMAP[e.code]; if(d){const i=held.indexOf(d); if(i>=0)held.splice(i,1);} });
const heldDir=()=>padDir||held[held.length-1]||null;
const dp=$('#dpad');
function padAt(e){ const r=dp.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2; if(Math.hypot(dx,dy)<14)return null; return Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'); }
function setPad(d){ padDir=d; dp.querySelectorAll('div').forEach(el=>el.classList.remove('on')); if(d)dp.querySelector('.'+d[0]).classList.add('on'); }
dp.addEventListener('pointerdown',e=>{e.preventDefault(); SND.init(); try{dp.setPointerCapture(e.pointerId)}catch(_){} setPad(padAt(e));});
dp.addEventListener('pointermove',e=>{ if(padDir!==null||e.buttons)setPad(padAt(e)); });
['pointerup','pointercancel','lostpointercapture'].forEach(ev=>dp.addEventListener(ev,()=>setPad(null)));
$('#bA').addEventListener('pointerdown',e=>{e.preventDefault(); SND.init(); pressA();});
$('#bB').addEventListener('pointerdown',e=>{e.preventDefault(); pressB();});
$('#screen').addEventListener('pointerdown',()=>{ if(D.active)dlgAdvance(); });
$('#hMenu').onclick=()=>{ if(G.mode==='map'&&G.lock===0)openMenu(); };
let helpPrev=null;
function openHelp(){ SND.sfx('menu'); helpPrev=G.mode; if(G.mode==='map')G.mode='help'; $('#help').classList.remove('hidden'); $('#help').scrollTop=0; }
function closeHelp(){ $('#help').classList.add('hidden'); if(G.mode==='help')G.mode=helpPrev==='map'?'map':G.mode; }
$('#hHelp').onclick=()=>{ if(G.mode==='map'&&G.lock===0&&!D.active)openHelp(); };
$('#tHelp').onclick=()=>openHelp();
$('#helpClose').onclick=closeHelp;
$('#hScoot').onclick=async()=>{ if(G.mode!=='map'||G.lock>0||D.active||!G.s.f.scooter)return; if(!G.s.ride&&G.s.batt<=0){ await say(["Batteria scarica. Ricaricalo da Gelato Baciato, a Garbatella."]); return; } G.s.ride=!G.s.ride; SND.sfx(G.s.ride?'item':'menu'); hud(); save(); };
$('#hSnd').onclick=()=>{ SND.init(); SND.toggle(); };
function pressA(){ if(G.mode==='battle'){ if(BT.adv)BT.adv(); return; } if(G.mode!=='map')return; if(D.active){dlgAdvance();return;} if(G.lock===0&&!P.moving)interact(); }
function pressB(){ if(G.mode==='help'){closeHelp();return;} if(G.mode==='menu'){closeMenu();return;} if(G.mode==='map'&&D.active){dlgAdvance();return;} if(G.mode==='map'&&G.lock===0&&!P.moving)openMenu(); }

/* ======================= DIALOGHI ======================= */
const D={el:$('#dialog'),active:false,typing:false,full:'',i:0,res:null,choice:false};
const Dw=D.el.querySelector('.who'),Dt=D.el.querySelector('.tx'),Dc=D.el.querySelector('.ch'),Dm=D.el.querySelector('.more'),Dp=D.el.querySelector('.por'),Di=Dp.querySelector('img');
function setWho(who,por){ Dw.textContent=who||''; if(por){ Dp.style.display=''; Di.src='a/'+por+'.webp'; Dp.classList.toggle('big',/ritratto/.test(por)); } else Dp.style.display='none'; }
function showLine(t,who,por){ return new Promise(res=>{ D.active=true; D.el.classList.remove('hidden'); setWho(who,por); Dc.innerHTML=''; D.full=t; D.i=0; D.typing=true; Dt.textContent=''; Dm.style.visibility='hidden'; D.res=res; }); }
function dlgTick(){ if(!D.typing)return; D.i+=2; Dt.textContent=D.full.slice(0,D.i); if(D.i%8===0)SND.sfx('blip'); if(D.i>=D.full.length){D.typing=false; Dm.style.visibility='visible';} }
function dlgAdvance(){ if(!D.active||D.choice)return; if(D.typing){D.i=D.full.length;Dt.textContent=D.full;D.typing=false;Dm.style.visibility='visible';return;} const r=D.res; D.res=null; if(r)r(); }
async function say(lines,who,por){ G.lock++; for(const l of lines)await showLine(l,who,por); D.active=false; D.el.classList.add('hidden'); G.lock--; }
function ask(t,opts,who,por){ G.lock++; return new Promise(res=>{ D.active=true; D.choice=true; D.typing=false; D.el.classList.remove('hidden'); setWho(who,por); Dt.textContent=t; Dm.style.visibility='hidden'; Dc.innerHTML='';
 opts.forEach((o,i)=>{ const b=document.createElement('button'); b.textContent=o; b.onpointerdown=e=>e.stopPropagation(); b.onclick=e=>{ e.stopPropagation(); SND.sfx('blip'); Dc.innerHTML=''; D.choice=false; D.active=false; D.el.classList.add('hidden'); G.lock--; res(i); }; Dc.appendChild(b); }); }); }
const PD=['Il Padrino','d_ritratto'], PP=['Pietro','p_ritratto'], PL=['Lolli','l_ritratto'];

/* ======================= MOVIMENTO ======================= */
const WALK=new Set([T.G,T.TALL,T.ROAD,T.BRIDGE,T.FLOWER,T.SAND,T.PATH,T.HILL,T.PAVE,T.BORGO]);
function npcAt(x,y){ return NPCS.find(n=>visible(n)&&n.x===x&&n.y===y); }
function lolliAt(x,y){ if(hasLolli()||!G.s.f.met)return false; const sp=LSPOT[G.s.lolli]; return sp&&sp[0]===x&&sp[1]===y; }
function walkable(x,y){ if(x<0||y<0||x>=MW||y>=MH)return false; const t=MAP[y][x]; if(t===T.GATE)return allTro(); if(!WALK.has(t))return false; return !npcAt(x,y)&&!lolliAt(x,y); }
const STEP=175; const stepMs=()=>G.s&&G.s.ride?95:STEP;
function update(dt){
 if(G.mode!=='map')return;
 if(P.moving){ P.t+=dt/stepMs(); P.walk+=dt/stepMs(); if(P.t>=1){ P.x=P.tx;P.y=P.ty;P.moving=false;P.t=0; onStep(); } }
 if(!P.moving&&G.lock===0&&!D.active){ const d=heldDir(); if(d){ P.dir=d; const [dx,dy]=DIRS[d],nx=P.x+dx,ny=P.y+dy;
   if(walkable(nx,ny)){ P.trail.push({x:P.x*TS+TS/2,y:P.y*TS+TS/2,dir:d}); if(P.trail.length>1)P.trail.shift(); P.tx=nx;P.ty=ny;P.moving=true;P.t=0; const tt=UNDER[ny][nx]; SND.step(tt===T.TALL?'tall':tt===T.G?'grass':tt===T.BRIDGE?'wood':tt===T.SAND?'sand':tt===T.ROAD?'road':'pave');} else if(G.time-G.bump>300){G.bump=G.time;SND.sfx('bump');} } }
 if(!P.moving&&G.lock===0&&!D.active){ G.idle=(G.idle||0)+dt; if(G.idle>12000){ G.idle=0; gas(Math.random()<.5?'burp':'fart'); } } else G.idle=0;
 if(!P.trail.length)P.trail.push({x:P.x*TS+TS/2-TS,y:P.y*TS+TS/2,dir:P.dir});
}
function gas(kind){ if(kind==='fart'){ SND.fart(); P.puff={t:G.time,e:'💨'}; } else { SND.burp(); P.puff={t:G.time,e:pick(['BUUURP!','*rutto*','BURP 🤢'])}; } }
function showZone(){ const z=ZONES.find(z=>z.t(P.x,P.y)); const n=z?z.n:''; if(n&&n!==G.zone){ G.zone=n; const el=$('#zone'); el.textContent=n; el.classList.add('on'); clearTimeout(showZone.t); showZone.t=setTimeout(()=>el.classList.remove('on'),2200); } }
async function onStep(){
 showZone();
 if(G.s.ride){ G.s.batt=Math.max(0,G.s.batt-1); hud(); if(G.s.batt===0){ G.s.ride=false; hud(); SND.sfx('bad'); await say(["Batteria der monopattino a ZERO. 🪫","Mo' te tocca spignerlo a mano. Ricaricalo da Gelato Baciato, a Garbatella."]); return; }
  if(Math.random()<.012&&UNDER[P.y][P.x]===T.ROAD){ G.s.hp=Math.max(1,G.s.hp-6); hud(); SND.sfx('hit'); P.puff={t:G.time,e:'AHIA! 🤕'}; await say([pick(["BUCA DE ROMA! Pietro vola dar monopattino. -6 HP","Sampietrino ballerino! Pietro se stampa per terra. -6 HP","'Na voragine in mezzo alla strada. Classico. -6 HP"])]); return; }
  if(Math.random()<.006){ SND.sfx('whistle'); await say(["FIIII! Vigile: \"Monopattino sul marciapiede, senza casco, a 40 all'ora. Multa da 50 euro.\"","Pietro: \"Me la paga er Padrino.\" (Il vigile se ne va confuso.)"],'Vigile Urbano'); return; } }
 if(G.s.f.met&&!G.s.ride&&Math.random()<.005&&G.time-(G.giusyT||0)>120000){ G.giusyT=G.time; await say([pick(["Pietro! Hai visto Patato mio? 🥔 Doveva portamme a magnà er gelato e è sparito...","Hai visto Patato mio? Se lo trovi digli che la Patata lo aspetta. 🥔","Pietro, sei tu? Davide me parla sempre de te. Dice che sei 'n fenomeno (ma nun te lo dirà mai).","Ah, stai a giocà a 'sto gioco? L'ha fatto Davide? Ammazza che fissato."])],'Giusi (la Patata)','g_ritratto'); return; }
 if(Math.random()<(G.s.skin==='pigiama'?.06:.025))gas(Math.random()<.65?'fart':'burp');
 const i=PAGS.findIndex(([x,y])=>x===P.x&&y===P.y);
 if(i>=0&&!G.s.pag[i]){ G.s.pag[i]=1; G.s.suppli++; SND.sfx('item'); setTimeout(()=>SND.sfx('eat'),350); hud(); save();
  await say([`Hai trovato una PAGNOTTA D'ORO! (${nPag()}/12) 🥖✨`,nPag()===12?'Le hai trovate TUTTE. Sei un mostro. +1 supplì.':'+1 supplì nello zaino. Sa di gloria.']); return; }
 if(MAP[P.y][P.x]===T.TALL){ G.steps++; if(G.steps>=4&&Math.random()<.13){ G.steps=0; wildEncounter(); } }
 if(G.steps%15===0)save();
}
function zoneMon(x,y){ if(y>45) return pick(['TL','TR','BL','BR']); if(y<14) return x<40?'TL':'TR'; if(y<30) return x<21?'BL':'BR'; return pick(['TL','TR','BL','BR']); }
async function wildEncounter(){
 G.lock++; held.length=0; setPad(null); SND.sfx('enc'); $('#screen').classList.add('flash'); await sleep(650); $('#screen').classList.remove('flash');
 const m=nTro(); let mon;
 if(Math.random()<.04+.02*m) mon=MONS.find(k=>k.id==='cesso');
 else { const z=zoneMon(P.x,P.y); mon=pick(MONS.filter(k=>k.z===z||k.z==='ALL')); }
 const r=await battle({mon,kind:'wild',mult:1+.18*m,atkAdd:2*m});
 if(r==='lose')await faint(false,mon.name);
 G.lock--;
}
async function faint(boss,who){
 G.s.faints++; G.s.hp=maxHP(); hud();
 if(boss){ P.x=P.tx=30;P.y=P.ty=27;P.dir='up'; save(); await say(["Pietro va KO davanti ar Colosseo.","Il Padrino: \"Te l'avevo detto. Pane e merda. Dai, te curo io: riprova.\""],...PD); }
 else { P.x=P.tx=4;P.y=P.ty=7;P.dir='down'; P.trail=[]; save(); await say(["Pietro è svenuto come 'n NPC. Si risveglia a Garbatella, sotto casa der Padrino.",`"Ma come hai fatto a perde contro ${who}? Minchia, figlioccio. Riprova."`],...PD); }
}

/* ======================= INTERAZIONI ======================= */
async function interact(){
 const [dx,dy]=DIRS[P.dir],x=P.x+dx,y=P.y+dy;
 if(lolliAt(x,y)){ G.lock++; try{ await lolliTalk(); } finally { G.lock--; hud(); save(); } return; }
 const n=npcAt(x,y);
 if(!n){ if(MAP[y]&&MAP[y][x]===T.GATE&&!allTro())await say(["Er cancello der Colosseo è chiuso.",`Servono 4 trofei. Ne hai ${nTro()}. Daje.`]); return; }
 G.lock++;
 try{ await talk(n); await announceSkins(); } finally { G.lock--; hud(); save(); }
}
async function heal(){ G.s.hp=maxHP(); SND.sfx('heal'); hud(); }
async function talk(n){
 if(n.type==='sign'){ await say(n.lines,'Cartello'); return; }
 if(n.type==='nasone'){ await heal(); await say(["Pietro beve dar nasone. Acqua gelida, aura +10.","HP al massimo! ❤️"],'Nasone'); return; }
 if(n.lines){ await say(n.lines,n.name,n.img); return; }
 if(n.id==='barista'){ SND.sfx('eat'); await heal(); const sc=G.s.f.scooter&&G.s.batt<100; if(sc)G.s.batt=100; await say(["Cappuccino e cornetto, offre la casa.","(Pietro recupera tutti gli HP!) ❤️"].concat(sc?["E te attacco pure er monopattino alla presa. Batteria al 100%! 🔋"]:[]),n.name,n.img); hud(); return; }
 if(n.id==='fornaro'){ const L=[];
   if(!G.s.f.fornaro){ G.s.f.fornaro=1; G.s.suppli+=3; L.push("Aò, tu sei Pietro! Benvenuto ar FORNO BIANCHI, er mejo forno de Garbatella.","Tiè, tre supplì caldi pe' la strada. 🍙🍙🍙 In battaglia: +45 HP l'uno."); }
   L.push("Che te do? ... Ah, 'na PIZZETTA ROSSA. Bravo, regazzì, hai gusto.");
   if(!G.s.f.bianchi){ G.s.f.bianchi=1; L.push("Lo sai che qua c'è passato pure FRANCHINO ER CRIMINALE? Se n'è magnate sei de fila.","Questa te dà i PUNTI VITA CRIMINALI: +20 HP MASSIMI, pe' sempre. 😈🍕"); }
   else L.push(pick(["Pizzetta rossa, sempre calda. HP al massimo! 🍕","Franchino oggi nun è passato. Mejo, così ce n'è de più pe' te. 🍕","Pizzetta rossa e via. Mo' sei pronto a menà. 🍕"]));
   SND.sfx('eat'); setTimeout(()=>SND.burp(),900); await heal(); hud(); await say(L,n.name,n.img); return; }
 if(n.id==='tuk1'||n.id==='tuk2'){ SND.sfx('bad'); await say([pick(["Aò Pietro, È CHIUSO. Nun vedi la serranda?","Semo chiusi! Torna domani. Anzi no, dopodomani.","Chiuso pe' ferie. Quali ferie? Quelle nostre.","No, er pad thai nun te lo famo. È CHIUSO, amò.","Ma che bussi a fà? CHIU-SO. C-H-I-U-S-O.","Stamo a fà l'inventario der curry. Chiuso!"]),pick(["E nun chiede ar Padrino de facce aprì, che quello vole solo er gelato.","Vai da Gelato Baciato, qua accanto. Tanto er Padrino sta sempre là.","Si, lo so che ce conosci. È chiuso uguale."])],n.name,n.img); return; }
 if(n.id==='gel1'||n.id==='gel2'){ SND.sfx('eat'); await heal(); const first=!G.s.f.gelato; G.s.f.gelato=1; const sc=G.s.f.scooter&&G.s.batt<100; if(sc){G.s.batt=100; hud();}
   await say((first?["Benvenuto da GELATO BACIATO! Er gelato più bono der monno. Nun lo dice solo er Padrino: è scientifico."]:[]).concat([pick(["Assaggia 'sto pistacchio... ... ...MA QUANTO CAZZO È BONO 'STO GELATO?! 🤤","Cioccolato fondente e nocciola. *chiude l'occhi* ...quanto cazzo è bono. Nun ce credo manco io che lo faccio.","Fiordilatte e amarena. ODDIO. Quanto cazzo è bono 'sto gelato. Scusa, me commuovo.","Tiè er cono. No aspè, me lo assaggio prima io. ...QUANTO CAZZO È BONO."]),"(Pietro magna er gelato e capisce finalmente er Padrino. HP al massimo! 🍦)",pick(["Er Padrino viene qua tre vorte ar giorno. Dice che è pe' te. Nun è vero.","Se vedi er Padrino digli che c'ha ancora er conto aperto. Ventidue coni.","Er Padrino dice sempre: 'È er gelato più bono der monno'. Pe' 'na vorta c'ha ragione."])]).concat(sc?["E mentre magni te attacco er monopattino alla presa der frigo. Batteria al 100%! 🔋"]:[]),n.name,n.img); return; }
 if(n.id==='davide') return davideStart();
 if(n.id==='davidePool') return poolTalk();
 if(n.id==='giusy'){ await say(G.s.f.giusy?[pick(["Patato mio nun lo dice, ma è fiero de te.","Se lo batti, digli che stasera er gelato lo offre lui. 🍦","Quando er Padrino se distrae, è perché ce so' io. Prego. 😉"])]:["Ciao Pietro! So' Giusi... ma pe' tutti so' la PATATA. 🥔💕","Hai visto Patato mio? Er Padrino, dico. Io lo chiamo così. Fa tanto er duro, ma quando arrivo io se scioje come er gelato.","Se te serve 'na mano contro de lui, ogni tanto passo e lo distraggo. Tu nun dì niente."],'Giusi (la Patata)','g_ritratto'); G.s.f.giusy=1; return; }
 if(n.id==='sensei')return senseiTalk(n);
 if(n.id==='pipolo'){ SND.sfx('eat'); await heal(); await say(["Benvenuto da PIPOLO! Qui l'hamburger è serio, mica come er Burgerone Imperatore.","Pane e merda? No, qua solo pane e carne. Ma pe' te famo 'n'eccezione.","(Pietro si spazzola un doppio cheese. HP al massimo!) 🍔"],n.name,n.img); return; }
 if(n.id==='sidis'){ if(!G.s.f.sidis){ G.s.f.sidis=1; G.s.suppli+=3; SND.sfx('item'); await say(["Offerta Sidis: 3 supplì al prezzo de 2!","...La tessera punti nun ce l'hai? Vabbè, te li regalo. Pe' er compleanno.","(+3 supplì nello zaino) 🍙🍙🍙"],n.name,n.img); } else await say(["Cassa 3 chiusa. Cassa 2 pure. Vai alla cassa automatica che tanto nun funziona."],n.name,n.img); return; }
 if(n.trainer)return trainerTalk(n);
 if(n.gym)return gymTalk(n);
 if(n.id==='boss')return bossTalk();
}
async function davideStart(){
 if(!G.s.f.met){ G.s.f.met=1;
  await say(["Pietro... figghiu miu. Avvicinati.","Tu vieni da me, nel giorno del tuo compleanno... e mi chiedi un regalo.","Io sono Davide. Il tuo PADRINO. E il Padrino il regalo lo fa. Ma te lo devi guadagnare.",
   "Roma è invasa da creature brainrot. Pane che parla, squali co' le scarpe, cessi ultra istinto... 'na tragedia.",
   "E come se non bastasse... LOLLI È SCAPPATO! L'hanno visto correre verso Trastevere.",
   "Pe' combatte rispondi alle domande. Risposta giusta = mazzata. Risposta sbagliata = te pijano a pizze.",
   "Te servono 4 TROFEI: le 3 medaglie dei Capipalestra (Fast Food, Trastevere, Termini) e la COPPA de pallanuoto a Monte San Giovanni Campano. Lì te aspetto io, coi Pise.",
   "Con 4 trofei s'apre er Colosseo. Lì c'è la sfida finale. E il premio. 🎁",
   "Ci stanno pure 12 pagnotte d'oro sparse. Più cose fai, più er premio diventa grosso.",
   "Buon compleanno, picciotto. Quindici anni. Ora vai... e porta rispetto."],...PD);
  return; }
 if(!hasLolli()) await say([`Hai ${nTro()} trofei su 4. E Lolli? Ancora niente?`,G.s.lolli===0?"L'hanno visto vicino ar ponte de Trastevere, in basso.":G.s.lolli===1?"Dicono che stava a scodinzolà dietro la Stazione Termini.":"L'ultima volta stava giù in Ciociaria, vicino ar castello."],...PD);
 else await say([`Hai ${nTro()} trofei su 4. E hai ritrovato Lolli. Bravo picciotto.`,"Ricorda: da Gelato Baciato e ai nasoni te curi gratis."],...PD);
}
async function trainerTalk(n){
 const tr=n.trainer; if(G.s.beaten[n.id]){ await say(tr.after,n.name,n.img); return; }
 await say(tr.pre,n.name,n.img);
 const mon=MONS.find(m=>m.id===tr.mon);
 const r=await battle({mon,kind:'trainer',trainer:n.name,mult:1.25+.12*nTro(),atkAdd:1+2*nTro()});
 if(r==='win'){ G.s.beaten[n.id]=1; await say(tr.post,n.name,n.img); if(n.id==='mono'&&!G.s.f.scooter){ G.s.f.scooter=1; G.s.batt=100; SND.sfx('item'); hud(); await say(["Sai che c'è? Tiè, prenditi er MONOPATTINO. Io ho chiuso co' 'sta vita.","Premi er pulsante 🛴 in alto pe' salì e scende. Vai ar doppio della velocità.","Occhio alle buche de Roma. E la batteria la ricarichi ar bar."],n.name,n.img); } } else await faint(false,mon.name);
}
async function gymTalk(n){
 const g=n.gym; if(G.s.beaten[n.id]){ await say(g.after,n.name,n.img); return; }
 await say(g.pre,n.name,n.img);
 if(n.id==='panino'&&!G.s.f.paninoOk){ const ok=await panino(); if(!ok){ await say(["Due ordini su tre, regazzì. Torna quando sai impilà 'n panino."],n.name,n.img); return; } G.s.f.paninoOk=1; await say(g.ready,n.name,n.img); }
 const r=await battle({mon:BOSSES[g.boss],kind:'gym',trainer:n.name,leader:n.img});
 if(r==='win'){ G.s.beaten[n.id]=1; G.s.trofei[g.medal]=true; SND.sfx('lvl'); hud(); await say(g.post,n.name,n.img);
  await say([`Hai ottenuto la ${TROFEI[g.medal].n.toUpperCase()} ${TROFEI[g.medal].e}! (${nTro()}/4)`, allTro()?"QUATTRO TROFEI! Er cancello der Colosseo s'è aperto.":"Te mancano "+(4-nTro())+" trofei pe' aprì er Colosseo."]); }
 else await faint(false,BOSSES[g.boss].name);
}
async function senseiTalk(n){
 if(G.s.belt>=3){ await say(["Cintura nera de pane. Nun c'ho più niente da insegnatte.","Vai, e ricorda: chi colpisce per primo... colpisce per primo."],n.name,n.img); return; }
 if(!G.s.f.dojo){ G.s.f.dojo=1; await say(["Benvenuto ar DOJO KARATE DE BORGATA. Io so' Sensei Mortazza.","Er karate è disciplina, rispetto... e pagnotte raffermate da spaccà.","Metti la cera, togli la cera... no aspè, quello era er car wash qua dietro.","Ho sentito che sei forte. Famme vedè: rifai le mie combo e spacca le tavole."],n.name,n.img); }
 const c=await ask(G.s.belt?`Hai la cintura ${['','bianca','gialla'][G.s.belt]}. Riproviamo pe' quella dopo?`:"Pronto pe' l'allenamento?",["OSS! 🥋","Dopo, c'ho er crampo"],n.name,n.img);
 if(c===1){ await say(["Er crampo è nella testa, pischello."],n.name,n.img); return; }
 const lv=await karate(); const prev=G.s.belt; if(lv>prev){ G.s.belt=lv; hud(); save(); }
 if(lv===0) await say(["Manco 'na tavola. Er pane ha vinto. Riprova."],n.name,n.img);
 else await say([`Hai preso la CINTURA ${['','BIANCA','GIALLA','NERA'][lv]} DE PANE! 🥋`, lv===3?"Ora in battaglia ogni tanto tiri er MAE GERI DE CENTOCELLE. Calcio volante, danno extra.":"In battaglia ogni tanto tiri 'na mossa de karate. Torna pe' la cintura nera."],n.name,n.img);
}
function karate(){ return new Promise(async done=>{
 G.mode='mini'; SND.play('mini'); const ov=$('#karate'); ov.classList.remove('hidden');
 const seqEl=$('#kaSeq'),msg=$('#kaMsg'),bar=$('#kaTime'),go=$('#kaGo'),pad=$('#kaPad'),boards=$('#kaBoards');
 const SYM={up:'⬆️',down:'⬇️',left:'⬅️',right:'➡️',a:'🥋'}; const KEYS=['up','down','left','right','a'];
 const lens=[4,6,8],times=[6,7,8]; let lv=0;
 for(let r=0;r<3;r++){
  $('#kaSub').textContent=`Cintura ${['bianca','gialla','nera'][r]} · rifai la combo prima che scada il tempo`;
  boards.innerHTML='🍞'.repeat(r+2).split('').length?Array(r+2).fill('<span>🍞</span>').join(''):''; boards.className='';
  const seq=[...Array(lens[r])].map(()=>pick(KEYS)); seqEl.innerHTML=seq.map(k=>`<span>${SYM[k]}</span>`).join(''); msg.textContent='';
  go.textContent=r===0?'INIZIA':'PROSSIMA CINTURA'; go.classList.remove('hidden'); pad.classList.add('dim');
  await new Promise(res=>go.onclick=()=>{go.classList.add('hidden');res();}); pad.classList.remove('dim');
  const ok=await new Promise(res=>{ let i=0,over=false; const t0=performance.now(),ms=times[r]*1000;
   const mark=()=>[...seqEl.children].forEach((c,j)=>c.className=j<i?'ok':j===i?'now':''); mark();
   const press=k=>{ if(over)return; if(k===seq[i]){ i++; SND.sfx('blip'); mark(); if(i===seq.length){ over=true; cleanup(); res(true);} } else { over=true; SND.sfx('bad'); cleanup(); res(false); } };
   const kh=e=>{ const m={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',Space:'a',Enter:'a'}[e.code]; if(m){ e.preventDefault(); e.stopPropagation(); press(m);} };
   addEventListener('keydown',kh,true); pad.querySelectorAll('button').forEach(b=>b.onclick=()=>press(b.dataset.k));
   function cleanup(){ removeEventListener('keydown',kh,true); }
   (function tick(){ if(over)return; const f=1-(performance.now()-t0)/ms; bar.style.width=Math.max(0,f*100)+'%'; bar.style.background=hpCol(f); if(f<=0){ over=true; cleanup(); res(false);} else requestAnimationFrame(tick); })(); });
  if(ok){ lv=r+1; boards.className='broke'; SND.sfx('crit'); setTimeout(()=>SND.burp(),400); msg.textContent=pick(['SPACCATO! 💥 KIAI!','Pagnotte in briciole! OSS!','Er pane raffermo s\'arrende!']); await sleep(1500); }
  else { msg.textContent=pick(['Sbajato! Te sei inciampato sur tatami.','Er pane ha resistito. Umiliante.']); SND.fart(); await sleep(1500); break; }
 }
 msg.textContent=lv?`Cintura ${['','bianca','gialla','nera'][lv]} conquistata! 🥋`:'Niente cintura stavolta.'; go.textContent='CONTINUA'; go.classList.remove('hidden'); pad.classList.add('dim');
 go.onclick=()=>{ ov.classList.add('hidden'); G.mode='map'; SND.play('map'); done(lv); };
}); }
async function poolTalk(){
 if(G.s.trofei[3]){ await say(["Ancora brucia, quella sconfitta. Pise campioni morali.","Vai ar Colosseo, figlioccio. Te aspetto là. (Sì, arrivo prima de te. So' er Padrino.)"],...PD); return; }
 if(!G.s.f.poolHi){ G.s.f.poolHi=1; await say(["Ah, sei arrivato fino a Monte San Giovanni Campano. Benvenuto.","Pise contro Baba Boys. Bianco-azzurri contro giallo-verdi.","Cinque rigori a testa. Chi vince se porta la COPPA CIOCIARA. Chi perde... paga i supplì."],...PD); }
 const c=await ask("Ce la fai coi Pise?",["IN ACQUA!","Aspè, devo fà riscaldamento"],...PD);
 if(c===1){ await say(["Riscaldati, va. I Pise nun scappano."],...PD); return; }
 const r=await polo();
 if(r){ G.s.trofei[3]=true; SND.sfx('lvl'); hud(); await say(["Minchia... hai battuto i Pise.","Tiè, la COPPA CIOCIARA 🏆. Portala con onore.",allTro()?"QUATTRO TROFEI! Er Colosseo è aperto. Te aspetto là.":`Hai ${nTro()} trofei su 4. Finisci le palestre e poi vieni ar Colosseo.`],...PD); }
 else await say(["I Pise vincono sempre, figlioccio. Riprova quando vuoi."],...PD);
}
async function lolliTalk(){
 SND.sfx('bark');
 const st=G.s.lolli;
 await say(st===0?["È LOLLI!! 🐶","Lolli te guarda, scodinzola... e PARTE DE CORSA!"]:st===1?["Ancora LOLLI! Stavolta c'ha pure 'na ciabatta in bocca.","Te vede... e riparte!"]:["LOLLI! Ultima occasione: stavolta nun te scappa!"],...PL);
 const ok=await lolliCatch(st);
 if(!ok){ await say(["Lolli è troppo veloce. Riprova!"],...PL); return; }
 G.s.lolli++; hud();
 if(G.s.lolli===1) await say(["Preso! ...no, te sguscia via e scappa verso la Stazione Termini!"],...PL);
 else if(G.s.lolli===2) await say(["Preso! ...e de novo scappa! Stavolta verso Monte San Giovanni Campano!"],...PL);
 else { P.trail=[]; await say(["LOLLI È TORNATO! 🐶❤️","Mo' te segue ovunque. E in battaglia ogni tanto morde i nemici."],...PL); }
}
async function bossTalk(){
 if(!allTro()){ await say(["Che ce fai qua dentro? Vai a prende i trofei."],...PD); return; }
 if(G.s.davide){ if(!G.s.prize){ await showPrizes(); return; } await say(["Hai già scelto er premio. Mo' te tocca solo magnà.","Er buono lo trovi nello zaino (pulsante ☰)."],...PD); return; }
 if(!G.s.f.bossTalk){ G.s.f.bossTalk=1; await say(["Alla fine sei arrivato, figlioccio. Quattro trofei. Me fai quasi paura.",hasLolli()?"E hai ritrovato pure Lolli. Rispetto.":"Lolli però nun l'hai ritrovato... vabbè, poi famo i conti.","Ora te faccio 'n'offerta che nun poi rifiutà: battimi, e te scegli 'na cena dove te pare.","Se perdi... pane e merda pe' 'n anno intero."],...PD); }
 const c=await ask("Sei pronto?",["DAJE!","Aspè, devo fà pipì"],...PD);
 if(c===1){ await say(["Va be', vai. Ma torna. Er nasone sta qua fori."],...PD); return; }
 await say(["IN GUARDIA, PICCIOTTO!"],...PD);
 const r=await battle({mon:BOSSES.davide1,kind:'boss',trainer:'Il Padrino'});
 if(r==='win'){ G.s.davide=true; save(); SND.play('sigla');
  await say(["No... NON È POSSIBILE...","Il Padrino battuto dal figlioccio. Davanti ar Colosseo. Che figura de merda.","Hai portato onore alla famiglia, Pietro.","Buon compleanno. Davvero. Sei forte (nun lo dì a nessuno).","Mo' scegli er premio. Uno solo, eh: er Padrino nun è la Banca d'Italia.","E poi MANDAMELO SU WHATSAPP, sennò nun vale. C'è er pulsante apposta."],...PD);
  await showPrizes(); }
 else await faint(true);
}

/* ======================= BATTAGLIA ======================= */
const MOVES=[
 {id:'anime',name:'Tecnica Anime',e:'🌀',cat:'Domanda Anime',txt:["Pietro urla er nome dell'attacco pe' tre minuti de fila e colpisce!","Pietro entra in modalità protagonista. Parte la musica epica!","Pietro fa er flashback triste e mena più forte!"]},
 {id:'roma',name:'Insulto Romano',e:'🗣️',cat:'Domanda Romanesco',txt:["Pietro: \"MORTACCI TUA!\" Superefficace!","Pietro: \"Ma che sei de coccio?!\" Danno psicologico!","Pietro: \"Sticazzi!\" Il nemico se sente inutile!"]},
 {id:'cibo',name:'Fame Chimica',e:'🍔',cat:'Domanda Cibo',txt:["Pietro dà 'n morso al nemico. Sa de pane e merda.","Pietro sferra 'na Combo Menù Maxi!","Pietro tira 'na patatina bollente in un occhio!"]},
 {id:'meme',name:'Aura Farming',e:'🗿',cat:'Domanda Meme e Slang',txt:["Pietro se sistema i capelli al rallentatore. +1000 aura!","Pietro fa er gesto der 67. Il nemico nun capisce, ma soffre.","Pietro guarda er nemico come un sigma. Il nemico se sente 'n NPC."]}
];
const WRONG=["Sbajato! Skill issue.","Nope. Pane e merda pe' cena.","Mortacci... era facile!","Risposta da NPC. L'attacco va a vuoto."];
const bags={}; const nextQ=c=>{ if(!bags[c]||!bags[c].length)bags[c]=shuffle(Q[c]); return bags[c].pop(); };
let trickBag=[]; const nextTrick=()=>{ if(!trickBag.length)trickBag=shuffle(TRICK); return trickBag.pop(); };
const BT={E:null,adv:null};
const hpCol=f=>f>.5?'#2ecc71':f>.2?'#ffa502':'#ff4d5e';
function bsay(t){ return new Promise(res=>{ const el=$('#bText'); el.textContent=''; let i=0,fin=false,auto=null;
 const end=()=>{ clearTimeout(auto); clearInterval(iv); BT.adv=null; res(); };
 const iv=setInterval(()=>{ i+=2; el.textContent=t.slice(0,i); if(i>=t.length){ clearInterval(iv); fin=true; auto=setTimeout(end,1100+t.length*22); } },20);
 BT.adv=()=>{ if(!fin){ clearInterval(iv); el.textContent=t; fin=true; auto=setTimeout(end,1600); } else end(); }; }); }
$('#bText').addEventListener('click',()=>BT.adv&&BT.adv());
$('#arena').addEventListener('click',()=>BT.adv&&BT.adv());
function updE(){ const E=BT.E,f=E.hp/E.max,b=$('#eHp'); b.style.width=f*100+'%'; b.style.background=hpCol(f); }
function updP(){ const f=G.s.hp/maxHP(),b=$('#pHp'); b.style.width=f*100+'%'; b.style.background=hpCol(f); $('#pHpN').textContent=`${G.s.hp}/${maxHP()}`; $('#pLv').textContent='Lv'+G.s.lv; }
function setEnemy(E){ BT.E=E; $('#eName').textContent=E.name; $('#eLv').textContent=E.lv; const s=$('#eSpr'); s.innerHTML=''; if(E.img){ const im=document.createElement('img'); im.src='a/'+E.img+'.webp'; im.alt=''; s.appendChild(im); } else s.textContent=E.e; s.className=''; void s.offsetWidth; s.className='appear'+(E.ph2?' ph2':''); updE(); }
function pop(d,crit,who){ const p=document.createElement('div'); p.className='pop'+(crit?' crit':''); p.textContent='-'+d; if(who==='e'){p.style.right='22%';p.style.top='10%';}else{p.style.left='22%';p.style.bottom='35%';} $('#arena').appendChild(p); setTimeout(()=>p.remove(),1000); }
function hitE(d,crit){ SND.sfx(crit?'crit':'hit'); const s=$('#eSpr'); const ph=BT.E.ph2?' ph2':''; s.className=''; void s.offsetWidth; s.className='hit'+ph; setTimeout(()=>{ if(s.className.startsWith('hit'))s.className=ph.trim(); },460); updE(); pop(d,crit,'e'); }
function hitP(d){ SND.sfx('hit'); const a=$('#arena'); a.classList.remove('shake'); void a.offsetWidth; a.classList.add('shake'); updP(); pop(d,false,'p'); }
function mkEnemy(b,mult,atkAdd){ const hp=Math.round(b.hp*(mult||1)); return {id:b.id,name:b.name,e:b.e,img:b.img,ph2:b.ph2,say:b.say,mv:b.mv,max:hp,hp,atk:b.atk+(atkAdd||0),lv:'Lv'+Math.max(1,Math.round(hp/14))}; }
function chooseAction(kind){ return new Promise(res=>{ const m=$('#bMenu'); $('#bText').textContent='Cosa fa Pietro?'; m.innerHTML='';
 const add=(html,cls,v)=>{ const b=document.createElement('button'); b.className='mv '+cls; b.innerHTML=html; b.onclick=()=>{ SND.sfx('blip'); m.classList.add('hidden'); res(v); }; m.appendChild(b); };
 MOVES.forEach((mv,i)=>add(`<b>${mv.e} ${mv.name}</b><small>${mv.cat}</small>`,'mv'+i,i));
 add(`<b>🍙 Supplì</b><small>x${G.s.suppli} · +45 HP</small>`,'heal','heal');
 add(`<b>🏃 Scappa</b><small>${kind==='wild'?'codardo ma vivo':"nun se po'"}</small>`,'run','run');
 m.classList.remove('hidden'); }); }
function quiz(q,mv,secs,trick){ return new Promise(res=>{ const box=$('#bQuiz'),opts=$('#qOpts'),bar=$('#qTime');
 $('#bText').classList.add('hidden'); box.classList.remove('hidden');
 $('#qCat').textContent=trick?'⚠️ DOMANDA TRABOCCHETTO DER PADRINO':`${mv.e} ${mv.cat.toUpperCase()}`;
 $('#qText').textContent=trick?q.q:q[0];
 const list=trick?q.o.map(t=>({t,ok:true})):shuffle([{t:q[1],ok:true},{t:q[2]},{t:q[3]},{t:q[4]}]);
 opts.innerHTML=''; let over=false,raf=0; const t0=performance.now(),ms=secs*1000;
 const btns=list.map((o,i)=>{ const b=document.createElement('button'); b.className='qo'; const s=document.createElement('span'); s.textContent='ABCD'[i]; b.appendChild(s); b.appendChild(document.createTextNode(o.t)); b.onclick=()=>finish(i); opts.appendChild(b); return b; });
 function tick(){ if(over)return; const f=1-(performance.now()-t0)/ms; bar.style.width=Math.max(0,f*100)+'%'; bar.style.background=hpCol(f); if(f<=0)finish(null); else raf=requestAnimationFrame(tick); }
 function finish(i){ if(over)return; over=true; cancelAnimationFrame(raf); const ok=i!==null&&list[i].ok;
  btns.forEach((b,j)=>{ b.disabled=true; if(list[j].ok&&!trick)b.classList.add('right'); }); if(i!==null)btns[i].classList.add(ok?'right':'wrong');
  SND.sfx(ok?'ok':'bad'); setTimeout(()=>{ box.classList.add('hidden'); $('#bText').classList.remove('hidden'); res(ok?'ok':(i===null?'timeout':'wrong')); },ok?700:1700); }
 tick(); }); }
async function giusyPop(){ const g=$('#gSpr'); g.classList.remove('hidden','out'); void g.offsetWidth; g.classList.add('in'); SND.sfx('item');
 await bsay("Arriva GIUSI, la Patata der Padrino! 🥔💕");
 await bsay(pick(["Il Padrino se distrae a fà er cascamorto. Turno perso! 😍","\"PATATO! Me porti a magnà 'n gelato?\" Il Padrino molla tutto. Turno perso!","Giusi fa l'occhiolino a Pietro e porta via er Padrino pe' 'n bacio. Turno perso! 😘"]));
 if(Math.random()<.5){ G.s.hp=Math.min(maxHP(),G.s.hp+20); updP(); SND.sfx('heal'); await bsay("E de nascosto passa a Pietro 'n supplì. +20 HP 🍙"); }
 g.classList.add('out'); await sleep(400); g.classList.add('hidden'); g.classList.remove('in','out'); }
async function gainXP(n){ G.s.xp+=n; await bsay(`Pietro guadagna ${n} XP!`);
 while(G.s.xp>=xpNeed(G.s.lv)){ G.s.xp-=xpNeed(G.s.lv); G.s.lv++; G.s.hp=Math.min(maxHP(),G.s.hp+30); SND.sfx('lvl'); updP(); await bsay(`LEVEL UP! Pietro sale al livello ${G.s.lv}! 💪 HP massimi +12.`); } }
function bgZone(){ const x=P.x,y=P.y; if(y>=46)return x>=40?'boville':'camp'; if(y>30)return x>40?'msgc':'roma'; if(y>=14)return x<15?'tras':x>40?'term':'roma'; return x>40?'food':'roma'; }
function arenaZone(){ if(P.y<14&&P.x>40)return 'z-food'; if(P.y>=14&&P.y<30&&P.x<15)return 'z-tras'; if(P.y>=14&&P.y<30&&P.x>40)return 'z-term'; if(P.y>30&&P.x>40)return 'z-msgc'; return ''; }
async function battle(cfg){
 G.mode='battle'; held.length=0; setPad(null); $('#battle').classList.remove('hidden');
 const isBoss=cfg.kind==='boss'; SND.play(isBoss?'boss':'battle');
 const a=$('#arena'); a.className=isBoss?'boss':(cfg.mon.z?'z-'+cfg.mon.z:arenaZone()); const bz=isBoss?'boss':({food:'food',tras:'tras',term:'term'})[cfg.mon.z]||bgZone(); a.style.backgroundImage=`linear-gradient(rgba(0,0,0,0) 55%,rgba(0,0,0,.18)),url(a/${BGS[bz]}.webp)`;
 $('#pSpr').src='a/'+(skinPre()==='p'?'p_schiena_big':skinPre()+'_schiena_big')+'.webp';
 $('#lSpr').classList.toggle('hidden',!hasLolli());
 let E=mkEnemy(cfg.mon,cfg.mult,cfg.atkAdd); setEnemy(E); updP(); $('#bMenu').classList.add('hidden'); $('#bQuiz').classList.add('hidden'); $('#bText').classList.remove('hidden');
 speak(E.name);
 if(cfg.kind==='wild')await bsay(`Un ${E.name} selvatico è apparso!`);
 else if(cfg.kind==='trainer')await bsay(`${cfg.trainer} manda in campo ${E.name}!`);
 else if(isBoss)await bsay(`Il Padrino te sfida! Niente regali senza rispetto.`);
 else await bsay(`${cfg.trainer} te sfida! Scende in campo ${E.name}!`);
 await bsay(`"${E.say}"`);
 const secs={wild:15,trainer:14,gym:13,boss:12}[cfg.kind];
 let phase=1,turn=0,result=null;
 while(!result){
  const act=await chooseAction(cfg.kind);
  if(act==='run'){ if(cfg.kind==='wild'){ await bsay(pick(["Pietro scappa a gambe levate. Strategico.","Pietro finge 'na chiamata urgente e se ne va."])); result='run'; break; } await bsay("Nun se po' scappà da 'n combattimento serio!"); continue; }
  if(act==='heal'){ if(G.s.suppli<=0){ await bsay("Zaino vuoto. Manco 'n supplì. Tragico."); continue; } G.s.suppli--; G.s.hp=Math.min(maxHP(),G.s.hp+45); SND.sfx('eat'); setTimeout(()=>SND.sfx('heal'),600); updP(); await bsay("Pietro se magna 'n supplì al telefono. +45 HP! 🍙"); }
  else { turn++; const mv=MOVES[act]; const trick=isBoss&&phase===2&&turn%2===0; const q=trick?nextTrick():nextQ(mv.id);
   const r=await quiz(q,mv,secs,trick);
   if(r==='ok'){ G.s.correct++; if(trick)await bsay(`Il Padrino: "${q.reply}"`);
    let d=24+G.s.lv*4+rnd(0,8); const crit=Math.random()<.2; if(crit)d=Math.round(d*1.5); E.hp=Math.max(0,E.hp-d); hitE(d,crit);
    await bsay(pick(mv.txt)); if(crit){ setTimeout(()=>SND.burp(),150); await bsay("COLPO CRITICO! Pietro chiude con un RUTTO ATOMICO. Aura +1000 🗿"); }
    if(G.s.belt&&E.hp>0&&Math.random()<[0,.12,.17,.22][G.s.belt]){ const kd=rnd(12,20); E.hp=Math.max(0,E.hp-kd); SND.sfx('crit'); hitE(kd,true); await bsay(pick([`MAE GERI DE CENTOCELLE! Calcio volante su ${E.name}! -${kd} 🥋`,`Pietro urla "KIAI!" e tira 'na mossa de karate. -${kd} 🥋`])); }
    if(hasLolli()&&E.hp>0&&Math.random()<.3){ const ld=rnd(10,16); E.hp=Math.max(0,E.hp-ld); SND.sfx('bark'); hitE(ld,false); await bsay(`Lolli azzanna ${E.name} ar polpaccio! -${ld} 🐶`); } }
   else { G.s.wrong++; if(Math.random()<.35)SND.fart(.7); await bsay(r==='timeout'?"Tempo scaduto! Pietro s'è incantato a guardà er telefono.":pick(WRONG)); } }
  if(E.hp<=0){
   $('#eSpr').className='faint'; await sleep(700);
   if(isBoss&&phase===1){ phase=2; turn=0; await bsay("..."); await bsay("Pensavi fosse finita? Il Padrino nun va ar bagno da DUE GIORNI..."); SND.burp(); await bsay("...e s'è bevuto QUINDICI BIRRE. 🍺🍺🍺"); SND.fart(1.2); await bsay("IL PADRINO se trasforma in PADRINO SCORREGGIONE! 💨💨💨"); E=mkEnemy(BOSSES.davide2); setEnemy(E); speak('Padrino Scorreggione'); await bsay(`"${E.say}"`); continue; }
   result='win'; break; }
  if(isBoss&&Math.random()<.14){ await giusyPop(); continue; }
  if(isBoss&&((G.s.hp<maxHP()*.3&&Math.random()<.35)||Math.random()<.08)){ await bsay(pick(["Il Padrino prende la Toyota e torna a Monte San Giovanni pe' fà 'n cagatone. 🚗💩 Turno perso!","Il Padrino molla tutto pe' annà a tifà la Lazio. 🦅 Turno perso!","Il Padrino se mette a correre come 'n cretino intorno ar Colosseo. 🏃 Turno perso!"])); continue; }
  const ed=Math.max(3,E.atk+rnd(-2,3)); G.s.hp=Math.max(0,G.s.hp-ed); hitP(ed); const mvn=pick(E.mv); if(E.ph2){ setTimeout(()=>SND.fart(.9),150); setTimeout(()=>SND.burp(),1100); } else if(/Cag|Fumata|Merda|Scia|Schizzo|Sciacquone|Puzza|Fogna/i.test(mvn)||Math.random()<.2)setTimeout(()=>SND.fart(),200); await bsay(`${E.name} usa ${mvn}! -${ed} HP`);
  if(E.ph2) await bsay('Il Padrino: "'+pick(["Ammazza quant'è bono er gelato, però.","Mo' me magnerei 'n gelato da tre gusti. Cioccolato, nocciola e... 'n'artra scorreggia.","Er gelato, figlioccio. Er gelato è la vita.","Nun c'è niente de mejo de 'n gelato dopo quindici birre.","Pistacchio e stracciatella. Tu nun capisci niente de gelato."])+'"');
  if(G.s.hp<=0){ result='lose'; await bsay("Pietro è andato KO! 💫"); }
 }
 if(result==='win'){ SND.sfx('win');
  if(cfg.kind==='wild'||cfg.kind==='trainer'){ const isNew=!G.s.dex[E.id]; G.s.dex[E.id]=1; await bsay(pick([`${E.name} è stato asfaltato!`,`${E.name} se n'è annato piagnendo.`,`${E.name} è stato mandato a casa.`])); if(isNew)await bsay(`Nuova voce nel MERDADEX: ${E.name}! (${nDex()}/12)`); }
  else await bsay(`${E.name} è stato sconfitto!`);
  const xp={wild:30,trainer:45,gym:80,boss:0}[cfg.kind]; if(xp)await gainXP(xp); }
 $('#battle').classList.add('hidden'); G.mode='map'; if(!(result==='win'&&isBoss))SND.play('map'); hud(); save(); return result;
}

/* ======================= MINIGIOCO: PANINO ======================= */
const ING=[['🍞','Pane'],['🥩','Carne'],['🧀','Formaggio'],['🥬','Insalata'],['🍅','Pomodoro'],['🥓','Bacon'],['🧅','Cipolla'],['🥒','Cetriolo'],['🥚','Uovo']];
function panino(){ return new Promise(async done=>{
 G.mode='mini'; SND.play('mini'); const ov=$('#panino'); ov.classList.remove('hidden');
 const tk=$('#pnTicket'),st=$('#pnStack'),gr=$('#pnGrid'),msg=$('#pnMsg'),go=$('#pnGo'),bar=$('#pnTime');
 const lens=[4,6,8],times=[16,19,23]; let won=0;
 for(let r=0;r<3;r++){
  const mid=shuffle(ING.slice(1)).slice(0,lens[r]-2); const order=[ING[0],...mid,ING[0]];
  $('#pnSub').textContent=`Ordine ${r+1} di 3 · tocca gli ingredienti dal basso verso l'alto`;
  tk.innerHTML=order.map((g,i)=>`<span data-i="${i}">${g[0]} ${i===0?'Pane sotto':i===order.length-1?'Pane sopra':g[1]}</span>`).join('');
  st.innerHTML=''; msg.textContent=''; gr.innerHTML=''; bar.style.width='100%';
  go.textContent=r===0?'INIZIA':'PROSSIMO ORDINE'; go.classList.remove('hidden');
  await new Promise(res=>go.onclick=()=>{go.classList.add('hidden');res();});
  const ok=await new Promise(res=>{
   let idx=0,penalty=0; const t0=performance.now(),ms=times[r]*1000; let over=false;
   const mark=()=>tk.querySelectorAll('span').forEach((s,i)=>{ s.className=i<idx?'ok':i===idx?'now':''; }); mark();
   shuffle(ING).forEach(g=>{ const b=document.createElement('button'); b.innerHTML=`${g[0]}<small>${g[1]}</small>`; b.onclick=()=>{ if(over)return; if(g[0]===order[idx][0]){ SND.sfx('blip'); const d=document.createElement('div'); d.textContent=g[0]; st.appendChild(d); idx++; mark(); if(idx===order.length){ over=true; res(true);} } else { penalty+=2000; SND.sfx('bad'); b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); msg.textContent=pick(['Sbajato! -2 secondi','Ma che ce metti?!','Er cliente se lamenta!']); } }; gr.appendChild(b); });
   (function tick(){ if(over)return; const f=1-(performance.now()-t0+penalty)/ms; bar.style.width=Math.max(0,f*100)+'%'; bar.style.background=hpCol(f); if(f<=0){ over=true; res(false); } else requestAnimationFrame(tick); })();
  });
  if(ok){ won++; SND.sfx('ok'); msg.textContent=pick(['PANINO PERFETTO! 🍔','Er cliente piagne de gioia!','Stella Michelin!']); } else { SND.sfx('bad'); msg.textContent='Tempo scaduto! Er cliente se n\'è annato.'; }
  await sleep(1300);
 }
 G.s.panino=Math.max(G.s.panino,won);
 msg.textContent=won>=2?`${won}/3 ordini! Superato! 🏅`:`${won}/3 ordini. Nun basta...`; go.textContent='CONTINUA'; go.classList.remove('hidden'); gr.innerHTML='';
 if(won>=2){ G.s.suppli+=2; }
 go.onclick=()=>{ ov.classList.add('hidden'); G.mode='map'; SND.play('map'); done(won>=2); };
}); }

/* ======================= MINIGIOCO: PALLANUOTO ======================= */
function polo(){ return new Promise(async done=>{
 G.mode='mini'; SND.play('mini'); const ov=$('#polo'); ov.classList.remove('hidden');
 const goal=$('#goal'),keeper=$('#keeper'),kimg=keeper.querySelector('img'),ball=$('#ball'),msg=$('#poMsg'),pow=$('#poPow'),cur=$('#poCur'),btn=$('#poBtn');
 goal.innerHTML=''; const cells=[...Array(6)].map((_,i)=>{ const d=document.createElement('div'); goal.appendChild(d); return d; });
 let me=0,dv=0,round=0; const hist1=[],hist2=[];
 const upd=()=>{ $('#poSc').textContent=`${me} - ${dv}`; $('#poD1').textContent=hist1.join(' '); $('#poD2').textContent=hist2.join(' '); };
 const cellPos=i=>{ const c=i%3,r=Math.floor(i/3); return {l:8+84*(c+.5)/3,t:12+56*(r+.5)/2}; };
 const resetBall=()=>{ ball.style.transition='none'; ball.style.left='calc(50% - 15px)'; ball.style.bottom='8%'; ball.style.width=ball.style.height='30px'; void ball.offsetWidth; ball.style.transition=''; keeper.style.left='38%'; keeper.style.top='30%'; };
 const moveKeeper=i=>{ const p=cellPos(i); keeper.style.left=`calc(${p.l}% - 12%)`; keeper.style.top=`calc(${p.t}% - 12%)`; };
 const shootTo=(i,miss)=>{ const p=cellPos(i); ball.style.left=`calc(${miss?(i%3===0?2:i%3===2?96:p.l):p.l}% - 11px)`; ball.style.bottom=`${100-(miss?6:p.t)-4}%`; ball.style.width=ball.style.height='22px'; };
 const pickCell=()=>new Promise(res=>{ cells.forEach((c,i)=>{ c.classList.remove('pick'); c.onclick=()=>{ cells.forEach(x=>{x.onclick=null;}); c.classList.add('pick'); res(i); }; }); });
 upd(); msg.textContent='Fischio d\'inizio! 🎺'; SND.sfx('whistle'); await sleep(1200);
 while(true){
  round++;
  // TIRA PIETRO
  if(round<=5||me===dv){
   resetBall(); kimg.src='a/d_ritratto.webp'; keeper.style.boxShadow='0 0 0 4px #2d8cff'; keeper.style.borderColor='#fff';
   msg.textContent=`Rigore ${round} · tocca l'angolo dove tirare`;
   const target=await pickCell();
   msg.textContent='Ferma la barra nel VERDE!'; pow.classList.remove('hidden'); btn.classList.remove('hidden');
   const res=await new Promise(r=>{ let x=0,dir=1,go=true; const sp=1.6+round*.15;
    (function mv(){ if(!go)return; x+=dir*sp; if(x>=100){x=100;dir=-1;} if(x<=0){x=0;dir=1;} cur.style.left=`calc(${x}% - 4px)`; requestAnimationFrame(mv); })();
    btn.onclick=()=>{ go=false; r(x); }; });
   pow.classList.add('hidden'); btn.classList.add('hidden');
   const onT=res>=36&&res<=64?true:((res>=22&&res<36)||(res>64&&res<=78))?Math.random()<.55:false;
   const distr=Math.random()<.2; if(distr){ $('#poGiusi').classList.remove('hidden'); msg.textContent='"Vai Patato mio!" Giusi saluta da bordo vasca, er Padrino se gira... 😍'; await sleep(900); }
   const kc=distr?-1:(Math.random()<.3?target:rnd(0,5)); if(kc>=0)moveKeeper(kc); shootTo(target,!onT); SND.sfx('splash'); await sleep(600);
   let g=false; if(!onT){ msg.textContent=pick(['FUORI! Sulla traversa!','Alta! La palla finisce tra i turisti.',"Fuori de 'n metro. Mortacci."]); }
   else if(kc===target){ msg.textContent=pick(['PARATA DER PADRINO! "Minchia che mani."','Parato! "Questa la paravo pure bendato."']); }
   else { g=true; me++; G.s.goals++; msg.textContent=pick(['GOOOL! BABA BOYS! 🟡🟢','RETE! Er Padrino resta de sasso!','GOL! Il Padrino: "Nun è possibile..."']); SND.sfx('ok'); }
   hist1.push(g?'🟢':'⚫'); upd(); await sleep(1500); $('#poGiusi').classList.add('hidden');
  }
  // TIRA DAVIDE
  if(round<=5||me!==dv){
   resetBall(); kimg.src='a/p_ritratto.webp'; keeper.style.boxShadow='0 0 0 4px #1fa64a'; keeper.style.borderColor='#ffd400';
   msg.textContent='Tira er Padrino! Tocca dove te butti!';
   const shot=rnd(0,5);
   const dive=await Promise.race([pickCell(),sleep(3000).then(()=>-1)]);
   cells.forEach(x=>{x.onclick=null;});
   if(dive>=0)moveKeeper(dive); shootTo(shot,false); SND.sfx('splash'); await sleep(600);
   const saved=dive===shot||(dive>=0&&dive%3===shot%3&&Math.random()<.5);
   if(saved){ msg.textContent=pick(['PARATA DE PIETRO! 🧤','Pietro la toglie dall\'incrocio!','Parata! Er Padrino se strappa i ricci.']); SND.sfx('ok'); hist2.push('⚫'); }
   else { dv++; msg.textContent=dive<0?'Pietro nun s\'è buttato... GOL PISE.':pick(['Gol dei Pise. ⚪🔵',"Rete Pise. Er Padrino esulta come 'n ragazzino."]); hist2.push('🔵'); SND.sfx('bad'); }
   upd(); await sleep(1500);
  }
  if(round>=5&&me!==dv)break;
  if(round>=12){ if(me===dv)me++; break; }
 }
 const win=me>dv; SND.sfx('whistle'); msg.textContent=win?`VITTORIA BABA BOYS ${me}-${dv}! 🏆`:`Vincono i Pise ${dv}-${me}...`;
 btn.textContent='CONTINUA'; btn.classList.remove('hidden');
 btn.onclick=()=>{ btn.textContent='TIRA!'; btn.classList.add('hidden'); ov.classList.add('hidden'); G.mode='map'; SND.play('map'); done(win); };
}); }

/* ======================= MINIGIOCO: ACCHIAPPA LOLLI ======================= */
function lolliCatch(stage){ return new Promise(async done=>{
 G.mode='mini'; SND.play('mini'); const ov=$('#lcatch'); ov.classList.remove('hidden');
 const field=$('#lcField'),dog=$('#lcDog'),msg=$('#lcMsg'),go=$('#lcGo'),bar=$('#lcTime');
 const need=5, secs=12, hop=[850,700,580][stage]; let hits=0,over=false;
 $('#lcSub').textContent=`Toccalo ${need} volte in ${secs} secondi! (livello ${stage+1}/3)`;
 msg.textContent=''; bar.style.width='100%'; dog.style.left='40%'; dog.style.top='40%';
 go.textContent='VIA!'; go.classList.remove('hidden');
 await new Promise(r=>go.onclick=()=>{go.classList.add('hidden');r();});
 const move=()=>{ const r=field.getBoundingClientRect(); const x=Math.random()*(r.width-100),y=Math.random()*(r.height-80); const cur=parseFloat(dog.style.left)||0; dog.classList.toggle('flip',x<cur); dog.style.left=x+'px'; dog.style.top=y+'px'; };
 move(); const iv=setInterval(move,hop);
 dog.onpointerdown=e=>{ e.preventDefault(); if(over)return; hits++; SND.sfx('bark'); const h=document.createElement('div'); h.className='lcHit'; h.textContent=pick(['🐾','❤️','😂','🐶']); h.style.left=dog.style.left; h.style.top=dog.style.top; field.appendChild(h); setTimeout(()=>h.remove(),800); msg.textContent=`${hits}/${need}`; move(); if(hits>=need){ over=true; } };
 const t0=performance.now();
 await new Promise(r=>{ (function tick(){ const f=1-(performance.now()-t0)/(secs*1000); bar.style.width=Math.max(0,f*100)+'%'; bar.style.background=hpCol(f); if(over||f<=0){ over=true; r(); } else requestAnimationFrame(tick); })(); });
 clearInterval(iv); const ok=hits>=need; msg.textContent=ok?'PRESO! 🐶':'Scappato! 💨'; SND.sfx(ok?'ok':'bad');
 go.textContent='CONTINUA'; go.classList.remove('hidden');
 go.onclick=()=>{ ov.classList.add('hidden'); G.mode='map'; SND.play('map'); done(ok); };
}); }

/* ======================= SKIN ======================= */
function openSkins(after){ return new Promise(res=>{ const prev=G.mode; G.mode='skins'; const ov=$('#skins'),g=$('#skGrid'); SND.sfx('menu');
 const render=()=>{ g.innerHTML=''; SKINS.forEach(k=>{ const locked=k.lock&&!k.lock(); const b=document.createElement('button'); b.className='sk'+(G.s.skin===k.id?' sel':'')+(locked?' lock':'');
  b.innerHTML=`<img src="a/${k.id==='felpa'?'p':'s_'+k.id}_fronte.webp" alt=""><b></b><small></small>`; b.querySelector('b').textContent=(locked?'🔒 ':'')+k.n; b.querySelector('small').textContent=locked?k.how:k.d;
  b.onclick=()=>{ if(locked){ SND.sfx('bump'); return; } G.s.skin=k.id; SND.sfx('item'); save(); render(); }; g.appendChild(b); }); };
 render(); ov.classList.remove('hidden');
 $('#skOk').onclick=()=>{ ov.classList.add('hidden'); G.mode=prev==='skins'?'map':prev; res(); }; }); }
function checkSkinUnlocks(){ const n=SKINS.filter(k=>k.lock&&k.lock()&&!G.s.skinsSeen[k.id]); n.forEach(k=>G.s.skinsSeen[k.id]=1); return n; }
async function announceSkins(){ const n=checkSkinUnlocks(); if(!n.length)return; SND.sfx('lvl'); await say(n.map(k=>`👕 NUOVA SKIN SBLOCCATA: ${k.n.toUpperCase()}! Cambiala dallo zaino (☰ → Skin).`)); save(); }
/* ======================= MENU / PREMI ======================= */
function openMenu(){ SND.sfx('menu'); G.mode='menu'; const s=G.s,sc=score();
 $('#mStats').innerHTML=[['Livello',s.lv],['XP',`${s.xp}/${xpNeed(s.lv)}`],['HP',`${s.hp}/${maxHP()}`],['Supplì',s.suppli],['Trofei',s.trofei.map((m,i)=>m?TROFEI[i].e:'·').join(' ')],['Lolli',hasLolli()?'ritrovato 🐶':`indizi ${s.lolli}/3`],['Skin',(SKINS.find(k=>k.id===s.skin)||SKINS[0]).n],['Karate',s.belt?['','cintura bianca','cintura gialla','cintura nera'][s.belt]+' 🥋':'niente cintura'],['Pagnotte',`${nPag()}/12`],['Risposte giuste',s.correct],['Punteggio',sc],['Rank',rankOf(sc).name]].map(([a,b])=>`<div>${a}: <b>${b}</b></div>`).join('');
 $('#dexN').textContent=`${nDex()}/12`;
 $('#dexGrid').innerHTML=MONS.map(m=>s.dex[m.id]?`<div><img src="a/m_${m.id}.webp" alt="" style="height:56px;display:block;margin:0 auto 4px">${m.name}</div>`:`<div class="no"><span>❓</span>???</div>`).join('');
 $('#mVoucher').classList.toggle('hidden',!s.prize); $('#mReset').textContent='Ricomincia da capo'; $('#mReset').dataset.c='';
 $('#menu').classList.remove('hidden'); }
function closeMenu(){ $('#menu').classList.add('hidden'); G.mode='map'; }
$('#mClose').onclick=closeMenu;
$('#mSkin').onclick=async()=>{ $('#menu').classList.add('hidden'); G.mode='map'; await openSkins(); };
$('#mVoucher').onclick=()=>{ $('#menu').classList.add('hidden'); showVoucher(); };
$('#mReset').onclick=e=>{ const b=e.currentTarget; if(!b.dataset.c){ b.dataset.c='1'; b.textContent='Sicuro? Si perde tutto. Premi ancora.'; return; } try{localStorage.removeItem(SKEY)}catch(_){} location.reload(); };
function showPrizes(){ return new Promise(res=>{ G.mode='prize'; let sel=null; const box=$('#pCards'),ok=$('#pOk');
 box.innerHTML=''; CONFIG.prizes.forEach(p=>{ const b=document.createElement('button'); b.className='pc'; b.innerHTML=`<span class="e">${p.e}</span><span><b></b><p></p></span>`; b.querySelector('b').textContent=p.title; b.querySelector('p').textContent=p.desc;
  b.onclick=()=>{ SND.sfx('blip'); sel=p; box.querySelectorAll('.pc').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); ok.textContent='CONFERMA: '+p.title.toUpperCase(); ok.classList.remove('hidden'); }; box.appendChild(b); });
 ok.classList.add('hidden'); $('#prize').classList.remove('hidden');
 ok.onclick=()=>{ if(!sel)return; G.s.prize=sel.id; G.s.score=score(); G.s.rank=rankOf(G.s.score).name; G.s.code='PEM-'+Math.random().toString(36).slice(2,6).toUpperCase()+'-15'; save(); $('#prize').classList.add('hidden'); showVoucher(res); }; }); }
function showVoucher(done){ G.mode='voucher'; SND.play('sigla'); const s=G.s,p=CONFIG.prizes.find(x=>x.id===s.prize),rk=CONFIG.ranks.find(r=>r.name===s.rank)||rankOf(s.score);
 const v=$('#voucher'); v.innerHTML=`<div class="ticket"><div class="t1">🎟️ BUONO UFFICIALE DER PADRINO 🎟️</div><div class="cast"><img src="a/${skinPre()}_fronte.webp" alt=""><img class="l" src="a/l_seduto.webp" alt=""><img src="a/d_fronte.webp" alt=""></div><div class="pe">${p.e}</div><div class="pt"></div><div class="pd"></div>
 <div class="kv">Intestato a: <b>PIETRO</b><br>Occasione: <b>${CONFIG.eta} anni</b> 🎂<br>Rank: <b class="rk"></b> (${s.score} punti)<br>Bonus: <b class="bo"></b><br>Pagato da: <b>il Padrino Davide</b> (nun se scappa)</div><div class="code"></div></div>
 <div class="msg"><b style="color:#ffc83d;font-size:18px">📲 ULTIMO PASSO: MANDA ER PREMIO AR PADRINO!</b><br>Premi er pulsante verde qui sotto: s'apre WhatsApp già pronto co' er messaggio pe' Davide.<br>Oppure fai lo screenshot de 'sto buono e mandajelo.<br><small>Valido finché nun lo usi.</small></div>
 <div class="acts"><a id="vWa" target="_blank" rel="noopener">📲 MANDA ER PREMIO AR PADRINO SU WHATSAPP</a><button id="vBack">Torna a Roma</button></div>`;
 v.querySelector('.pt').textContent=p.title; v.querySelector('.pd').textContent=p.desc; v.querySelector('.rk').textContent=rk.name; v.querySelector('.bo').textContent=rk.bonus; v.querySelector('.code').textContent=s.code;
 const txt=`Padrino! Ho finito PANE & MERDA (edizione ${CONFIG.eta} anni) 🏆\nPremio: ${p.title}\nRank: ${rk.name} (${s.score} punti)\nBonus: ${rk.bonus}\nCodice: ${s.code}\nMo' paga 😎`;
 v.querySelector('#vWa').href='https://wa.me/'+CONFIG.padrinoWA+'?text='+encodeURIComponent(txt);
 v.querySelector('#vBack').onclick=()=>{ v.classList.add('hidden'); G.mode='map'; SND.play('map'); if(done)done(); };
 v.classList.remove('hidden'); SND.sfx('win'); confetti(); }
function confetti(){ const em=['🎉','🍔','🍝','🥖','✨','🎂','🐶','🏆']; for(let i=0;i<36;i++){ const c=document.createElement('div'); c.className='conf'; c.textContent=pick(em); c.style.left=Math.random()*100+'vw'; c.style.animationDuration=(2+Math.random()*2.5)+'s'; c.style.animationDelay=Math.random()*1.2+'s'; document.body.appendChild(c); setTimeout(()=>c.remove(),6000); } }

/* ======================= NO ZOOM iOS ======================= */
document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
let lastTouch=0; document.addEventListener('touchend',e=>{ const n=Date.now(); if(n-lastTouch<350&&!e.target.closest('input,textarea,button,#lcDog,#goal'))e.preventDefault(); lastTouch=n; },{passive:false});
/* ======================= AVVIO ======================= */
$('#tAge').textContent=CONFIG.eta; $('#tAge2').textContent=CONFIG.eta;
const saved=loadSave();
if(saved)$('#tCont').classList.remove('hidden');
function startGame(s,isNew){ SND.init(); G.s=Object.assign(newState(),s||{}); P.x=P.tx=G.s.x; P.y=P.ty=G.s.y; P.dir=G.s.dir||'down'; P.moving=false; P.trail=[]; if(!walkable(P.x,P.y)){ P.x=P.tx=4; P.y=P.ty=7; }
 $('#title').classList.add('hidden'); G.mode='map'; if(!SND.sig||SND.sig.paused)SND.play('sigla'); clearTimeout(startGame.t); startGame.t=setTimeout(()=>SND.fadeSigla(),20000); resize(); hud(); G.zone=''; showZone();
 if(isNew){ save(); (async()=>{ await sleep(400); await say(["Roma. Dicembre. Fa freddo e c'è traffico.","'N'invasione de creature brainrot ha preso la città.","E pe' giunta Lolli è sparito.","Solo 'n eroe può sistemà tutto: 'n ragazzo che ha appena fatto QUINDICI ANNI.","Il suo nome è PIETRO. Il suo piatto preferito? Pane e merda. (Lo dice er Padrino.)","Prima però... come se veste oggi er festeggiato?"],'Narratore'); G.lock++; await openSkins(); G.lock--; await say(["➜ Vai dal Padrino qui accanto e premi A davanti a lui."],'Narratore'); })(); } }
$('#tCont').onclick=()=>startGame(saved,false);
$('#tNew').onclick=e=>{ const b=e.currentTarget; if(saved&&!b.dataset.c){ b.dataset.c='1'; b.textContent='SICURO? PREMI ANCORA'; return; } try{localStorage.removeItem(SKEY)}catch(_){} startGame(null,true); };
$('#tSig').onclick=()=>{ SND.init(); if(SND.sig.paused){ SND.play('sigla'); $('#tSig').textContent='⏸ Ferma la sigla'; } else { SND.sig.pause(); $('#tSig').textContent='🎵 Senti la sigla'; } };
let last=performance.now();
function unstick(){ ['#battle','#panino','#polo','#lcatch','#menu','#prize'].forEach(q=>$(q).classList.add('hidden')); D.active=false; D.choice=false; D.res=null; D.el.classList.add('hidden'); G.lock=0; G.mode='map'; BT.adv=null; if(!walkable(P.x,P.y)&&MAP[P.y][P.x]!==T.GATE){ P.x=P.tx=4;P.y=P.ty=7; } P.moving=false; hud(); }
addEventListener('error',()=>{ if(G.s&&G.mode!=='title')setTimeout(unstick,300); });
addEventListener('unhandledrejection',()=>{ if(G.s&&G.mode!=='title')setTimeout(unstick,300); });
function loop(now){ const dt=Math.min(50,now-last); last=now; G.time=now;
 try{ if(G.s&&GROUND){ update(dt); dlgTick(); if(G.mode==='map'||G.mode==='menu')render();
   if(G.mode==='map'&&G.lock>0&&!D.active){ G.stuck=(G.stuck||0)+dt; if(G.stuck>4000){ G.stuck=0; unstick(); } } else G.stuck=0; } }catch(e){ console.error(e); }
 requestAnimationFrame(loop); }
loadAll().then(()=>{ paintGround(); paintSprites(); const l=$('#load'); l.innerHTML='<div style="text-align:center"><img src="a/p_ritratto.webp" style="width:150px;height:150px;object-fit:cover;object-position:50% 20%;border-radius:50%;border:5px solid #ffc83d" alt=""><div style="margin-top:14px;font-size:34px">TOCCA PER ENTRARE</div><div style="font-family:Nunito;font-size:14px;opacity:.7;margin-top:4px">alza il volume 🔊</div></div>'; l.style.cursor='pointer'; l.addEventListener('pointerdown',()=>{ SND.init(); SND.play('sigla'); $('#tSig').textContent='⏸ Ferma la sigla'; l.remove(); },{once:true}); G.mode='title'; resize(); requestAnimationFrame(loop); });
try{ speechSynthesis.getVoices(); }catch(e){}
if(location.search==='?dev')window.__T={panino,polo,lolliCatch,battle,G,P,BOSSES,MONS:()=>MONS,say};
}
