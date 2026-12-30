{
const $=i=>document.getElementById(i),E=window.GBP,NS='http://www.w3.org/2000/svg';
const el=(t,x,a={})=>{const e=document.createElement(t);if(x!=null)e.textContent=x;for(const k in a)k in e&&k!=='list'?e[k]=a[k]:e.setAttribute(k,a[k]);return e};
const sv=(t,a,x)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e};
const EN={title:'Crawler crane ground pressure',unv:'UNVERIFIED: check crane data',unvmat:'UNVERIFIED: check mat strength',ver:'All crane data confirmed',avg:'average',noallow:'Add your allowed ground pressure to see if the ground is OK.',ok:(m)=>`Ground OK: ${m}% of the allowed pressure.`,over:(w)=>`Too high for this ground. Spread each track over at least ${w} m.`,overno:'Too high for this ground.',outr:(a,b)=>`This setup only works from ${a} to ${b} m radius.`,use:r=>`Use ${r} m`,minmat:w=>`The mat width is less than the track. The track width of ${w} m is used.`,worst:(a,s,c)=>`Worst at ${a}° slew, ${s}, ${c}.`,right:'right track',left:'left track',loaded:'with the load',empty:'with an empty hook',util:(u,g,c)=>`Crane at ${u}% of chart: ${g} t of ${c} t.`,upto:w=>`up to ${w} t`,guess:(p,r)=>`There is no rating without superlift weight here, so nothing shows how much the crane picks up. ${p} t at ${r} m is a guess and the real pressure can be much higher. Enter the figure from the crane computer in More options.`,share:(p,w,r)=>`The chart allows up to ${w} t of superlift weight but does not say how much the crane picks up. ${p} t at ${r} m is worked out here. Read the real figure from the crane computer and enter it in More options.`,slrange:'The chart gives one capacity for this whole range of superlift radius. Check the radius you choose on the crane computer.',nocap:'Lift not allowed: no chart capacity here.',overcap:(u)=>`Crane overloaded: ${u}% of chart.`,notipt:'No reliable pressure result',
auto:(w)=>`Auto (${w})`,autoh:(h)=>`Auto (${h} t)`,ropeauto:(r)=>`Auto ${r}`,full:'All',front:'Front',rside:'Right',rear:'Rear',lside:'Left',worstb:'Worst',nomat:'None',custom:'Other: enter spread myself',overmat:'Too high for this ground. This mat does not spread the load enough.',spfull:b=>`Spreads each track over the full ${b} m.`,spread:(b,l,c)=>`Really spreads each track over ${b} m, not ${l} m. ${c} is the limit.`,lim:{bend:'Bending',shear:'Shear',defl:'Deflection'},needt:(t,ok)=>ok?`Thickness is enough: ${t} mm or more needed.`:`Needs at least ${t} mm per layer for this ground.`,noneed:t=>`Even ${t} mm per layer is not enough here. Use a longer mat, more layers, better ground or another setup.`,opt:'Not set',
range:(a,b)=>`${a} to ${b} m`,between:(a,b,)=>`Between listed radii ${a} and ${b} m, so the lower chart value is used.`,star:'* The superlift weight must stay on the ground in this setup. The chart does not say how much of it the crane carries, so the pressure shown assumes all of it. You can change this in More options.',hash:'# The chart marks this setup as not stable backwards.',blocked:'This chart value (399 t) looks like a misprint in the manual. It is blocked until the manufacturer confirms it.',tip:'The model tips over here, so no pressure is shown. The boom weights may be too high, or an input is wrong. Get this case from the manufacturer.',emptytip:'With an empty hook and no superlift pull, the model tips. Only the loaded case is shown. Check boom-down and empty-hook steps separately.',hookmax:(h)=>`The ${h} t hook block is too small for this load.`,limit:(u,l)=>`Crane use is ${u}%, above your ${l}% limit.`,single:'Boom make-up beyond 114 m: raise the boom with the superlift mast at 11 m first (manual, safety caution 8).',mismatch:'This needs more superlift weight than the chart allows at this radius.',
total:'Crane and load',lt:'Left track',rt:'Right track',cog:'Centre of gravity ahead / right',tipm:'Closest to tipping line',tiph:'Boom tip height',cap:'Chart capacity',page:'Manual page',contact:'Track on the ground',load:'Load to lift (t)',
nofile:'That crane did not load. Please try again.',none:'Nothing in the charts can do this lift. Try a shorter radius.',foundh:(n)=>`${n} setups can do it. Lowest ground pressure first:`,ofchart:(u)=>`${u}% of chart`,ballast:'superlift',searching:'Searching…',facts:(g,w,l,n)=>`Tracks ${g} m apart, ${w} m shoes, ${l} m on the ground. ${n} charts.`,item:'Item',value:'Value',source:'Source',conf:'Confirmed',arm:'From slew centre (m)',weight:'Weight (t)',del:'Delete',savedas:'Lift',soil:'Allowed',loadedl:'With load',emptyl:'Empty hook',ahead:'over front',
D:{under:'Car-body structure',upper:'Superstructure',upperX:'Superstructure position',gauge:'Track spacing, centre to centre',trackLength:'Track length on ground',trackWidth:'Track shoe width',tracks:'Both track frames',base:'Basic machine',baseX:'Basic machine position',carbody:'Car-body counterweight',cwtX:'Rear counterweight position',winch:'Hoist winches',winchX:'Winch position',mast:'Mast',mastX:'Mast position',footX:'Boom foot position',headOffset:'Boom head offset',boomData:'Boom and jib weights and balance point',slmast:'Superlift mast',slmastX:'Superlift mast position'},
P:{under:'Car-body structure',upper:'Superstructure',tracks:'Track frames',base:'Basic machine',carbody:'Car-body counterweight',winch:'Winches',mast:'Mast',cwt:'Rear counterweight',boom:'Boom',struts:'Jib struts',jib:'Jib',slmast:'Superlift mast',ballast:'Superlift weight',load:'Load, hook, rigging and rope'},S:{chart:'Manual',published:'Published',assumed:'Assumed',verified:'Confirmed',edited:'Yours'}};
const ID={title:'Tekanan tanah crawler crane',unv:'BELUM DIVERIFIKASI: cek data crane',unvmat:'BELUM DIVERIFIKASI: cek kekuatan mat',ver:'Semua data crane sudah dikonfirmasi',avg:'rata-rata',noallow:'Isi tekanan tanah izin untuk melihat apakah tanahnya aman.',ok:m=>`Tanah aman: ${m}% dari tekanan izin.`,over:w=>`Terlalu tinggi untuk tanah ini. Sebarkan tiap track minimal ${w} m.`,overno:'Terlalu tinggi untuk tanah ini.',outr:(a,b)=>`Setup ini hanya untuk radius ${a} sampai ${b} m.`,use:r=>`Pakai ${r} m`,minmat:w=>`Lebar mat lebih kecil dari track. Dipakai lebar track ${w} m.`,worst:(a,s,c)=>`Terburuk di slew ${a}°, ${s}, ${c}.`,right:'track kanan',left:'track kiri',loaded:'dengan beban',empty:'hook kosong',util:(u,g,c)=>`Crane ${u}% dari chart: ${g} t dari ${c} t.`,upto:w=>`sampai ${w} t`,guess:(p,r)=>`Tidak ada kapasitas tanpa beban superlift di sini, jadi beban yang dipikul crane tidak bisa dihitung. ${p} t di ${r} m hanya perkiraan dan tekanan aslinya bisa jauh lebih tinggi. Isi angka dari komputer crane di Opsi lain.`,share:(p,w,r)=>`Chart mengizinkan beban superlift sampai ${w} t, tapi tidak menyebut berapa yang dipikul crane. Di sini dihitung ${p} t di ${r} m. Baca angka aslinya dari komputer crane, lalu isi di Opsi lain.`,slrange:'Chart memberi satu kapasitas untuk seluruh rentang radius superlift ini. Cek radius yang Anda pilih di komputer crane.',nocap:'Tidak boleh angkat: tidak ada kapasitas di chart.',overcap:u=>`Crane kelebihan beban: ${u}% dari chart.`,notipt:'Tidak ada hasil tekanan yang andal',
auto:w=>`Otomatis (${w})`,autoh:h=>`Otomatis (${h} t)`,ropeauto:r=>`Otomatis ${r}`,full:'Semua',front:'Depan',rside:'Kanan',rear:'Belakang',lside:'Kiri',worstb:'Terburuk',nomat:'Tidak ada',custom:'Lain: isi lebar sebaran sendiri',overmat:'Terlalu tinggi untuk tanah ini. Mat ini kurang menyebarkan beban.',spfull:b=>`Menyebarkan tiap track penuh ${b} m.`,spread:(b,l,c)=>`Sebaran nyata tiap track ${b} m, bukan ${l} m. Dibatasi oleh ${c}.`,lim:{bend:'lentur',shear:'geser',defl:'lendutan'},needt:(t,ok)=>ok?`Tebal cukup: butuh minimal ${t} mm.`:`Butuh minimal ${t} mm per lapis untuk tanah ini.`,noneed:t=>`${t} mm per lapis pun tidak cukup di sini. Pakai mat lebih panjang, tambah lapis, perbaiki tanah, atau ganti setup.`,mattype:'Mat atau plat',matt:'Tebal satu lapis (mm)',matlen:'Panjang mat, searah lebar crawler (m)',matdir:'Mat dipasang melintang: panjangnya searah lebar crawler, dijejer sepanjang crawler.',layers:'Jumlah lapis',strength:'Kekuatan mat',bend:'Tegangan lentur izin (MPa)',shear:'Tegangan geser izin (MPa)',matconf:'Sudah sesuai sertifikat mat',mathint2:'Nilai awal masih asumsi. Yang dicek: lentur, geser dan lendutan (1/100 dari juluran). Sambungan, kerusakan, dan lapisan beda jenis tidak dicek.',opt:'Belum diisi',
range:(a,b)=>`${a} sampai ${b} m`,between:(a,b)=>`Di antara radius ${a} dan ${b} m, jadi dipakai nilai chart yang lebih rendah.`,star:'* Beban superlift harus tetap di tanah pada setup ini. Chart tidak menyebut berapa yang dipikul crane, jadi tekanan dihitung dengan seluruh beban. Bisa diubah di Opsi lain.',hash:'# Chart menandai setup ini tidak stabil ke belakang.',blocked:'Nilai chart ini (399 t) sepertinya salah cetak di manual. Diblokir sampai pabrik mengonfirmasi.',tip:'Model terguling di sini, jadi tekanan tidak ditampilkan. Berat boom mungkin terlalu besar, atau ada input yang salah. Minta kasus ini ke pabrik.',emptytip:'Dengan hook kosong dan tanpa tarikan superlift, model terguling. Hanya kasus dengan beban yang ditampilkan. Cek langkah hook kosong secara terpisah.',hookmax:h=>`Hook block ${h} t terlalu kecil untuk beban ini.`,limit:(u,l)=>`Pemakaian crane ${u}%, di atas batas Anda ${l}%.`,single:'Boom di atas 114 m: naikkan boom dengan mast superlift di 11 m dulu (manual, safety caution 8).',mismatch:'Butuh beban superlift lebih besar dari yang diizinkan chart di radius ini.',
total:'Crane dan beban',lt:'Track kiri',rt:'Track kanan',cog:'Titik berat depan / kanan',tipm:'Jarak ke garis guling',tiph:'Tinggi ujung boom',cap:'Kapasitas chart',page:'Halaman manual',contact:'Track menapak tanah',load:'Beban yang diangkat (t)',
nofile:'Data crane itu gagal dimuat. Coba lagi.',none:'Tidak ada setup di chart yang bisa. Coba radius lebih pendek.',foundh:n=>`${n} setup bisa. Tekanan tanah terendah dulu:`,ofchart:u=>`${u}% dari chart`,ballast:'superlift',searching:'Mencari…',item:'Item',value:'Nilai',source:'Sumber',conf:'Dikonfirmasi',arm:'Dari pusat slew (m)',weight:'Berat (t)',del:'Hapus',savedas:'Lift',soil:'Izin',loadedl:'Dengan beban',emptyl:'Hook kosong',ahead:'ke depan',
D:{under:'Rangka car-body',upper:'Struktur atas',upperX:'Posisi struktur atas',gauge:'Jarak antar track, pusat ke pusat',trackLength:'Panjang track di tanah',trackWidth:'Lebar sepatu track',tracks:'Kedua rangka track',base:'Mesin dasar',baseX:'Posisi mesin dasar',carbody:'Counterweight car-body',cwtX:'Posisi counterweight belakang',winch:'Winch',winchX:'Posisi winch',mast:'Mast',mastX:'Posisi mast',footX:'Posisi kaki boom',headOffset:'Offset kepala boom',boomData:'Berat dan titik berat boom dan jib',slmast:'Mast superlift',slmastX:'Posisi mast superlift'},
P:{under:'Rangka car-body',upper:'Struktur atas',tracks:'Rangka track',base:'Mesin dasar',carbody:'Counterweight car-body',winch:'Winch',mast:'Mast',cwt:'Counterweight belakang',boom:'Boom',struts:'Strut jib',jib:'Jib',slmast:'Mast superlift',ballast:'Beban superlift',load:'Beban, hook, rigging dan tali'},S:{chart:'Manual',published:'Publikasi',assumed:'Asumsi',verified:'Dikonfirmasi',edited:'Milik Anda'},
loading:'Memuat chart…',crane:'Pilih crane',facts:(g,w,l,n)=>`Jarak track ${g} m, sepatu ${w} m, menapak ${l} m. ${n} chart.`,s0:'Crane',pdf:'Simpan PDF',s1:'1. Pengangkatan',s2:'2. Setup',s3:'3. Tanah',radius:'Radius (m)',kind:'Jenis boom',boom:'Panjang boom (m)',cwt:'Counterweight belakang (t)',jib:'Panjang jib (m)',ang:'Sudut boom (°)',slr:'Radius superlift (m)',slw:'Beban superlift (t)',find:'Cari setup dengan tekanan tanah terendah',allow:'Tekanan izin',mat:'Lebar mat di bawah tiap track (m)',mathint:'Pakai lebar yang benar-benar menyebarkan beban, bukan panjang mat penuh. Engineer Anda harus mengecek lentur dan geser mat.',more:'Opsi lain',hook:'Hook block',rig:'Sling dan rigging (t)',rope:'Berat tali hoist (t)',daf:'Faktor dinamis beban',from:'Slew dari (°)',to:'Slew sampai (°)',limit_:'Batas kapasitas (% dari chart)',matw:'Berat mat (t/m²)',pull:'Beban superlift yang dipikul crane (t)',saved:'Lift tersimpan',save:'Simpan',plan:'Tampak atas',planhint:'Geser boom memutar untuk mengubah slew.',side:'Tampak samping',sidehint:'Geser hook untuk mengubah radius.',slew:'Sudut slew',chart:'Tekanan track tertinggi satu putaran penuh',data:'Data crane: cek dan konfirmasi',datap:'Cocokkan tiap nilai dengan crane Anda atau gambar pabrik. Tanda BELUM DIVERIFIKASI hilang kalau semua baris dicentang.',reset:'Kembalikan data asli',wt:'Berat yang dipakai',foot:'Alat perencanaan saja. Tidak menggantikan load moment limiter crane, chart pabrik, atau persetujuan engineer. Angin, kemiringan, travel dan efek dinamis tidak dihitung.'};
const baseText={};document.querySelectorAll('[data-t]').forEach(e=>baseText[e.dataset.t]=e.textContent);
const store={get(k,d){try{return JSON.parse(localStorage.getItem('gbp-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('gbp-'+k,JSON.stringify(v))}catch{}}};
const DEF={crane:'xgc400',kind:'H',sl:'STD',cwt:'150+40',boom:48,jib:36,ang:85,slr:16,slw:'',radius:14,load:80,slew:0,allow:'',matType:'',matT:'',matLen:'',layers:1,matBend:'',matShear:'',matWidth:'',matWeight:'',hook:'',rigging:'',rope:'',daf:'',from:'',to:'',limit:'',pull:'',unit:'t',lang:'en'};
const old=s=>{if(s&&typeof s.sl==='boolean')s.sl=s.sl?'SL':'STD';if(s&&s.matWidth&&s.matType===undefined)s.matType='custom';return s};
let MT,S={...DEF,...old(store.get('state',{}))},LIST,CH,CR0,CR,R,edits={},conf={},T=EN;
const F=()=>CR.fam,cond=()=>Object.keys(F().cond).find(c=>F().cond[c].kind===S.kind&&F().cond[c].sl===S.sl),jb=()=>F().cond[cond()].jib,bal=()=>F().cond[cond()].ballast,mast=()=>F().cond[cond()].mast,fn=a=>S.lang==='id'?a[2]:a[1];
/* each crane keeps its own edits and ticks; the first crane keeps the names used before there was a choice */
const key=k=>S.crane==='xgc400'?k:k+'-'+S.crane;
const k=()=>S.unit==='kPa'?9.80665:1,U=()=>S.unit==='kPa'?'kPa':'t/m²',P=v=>isFinite(v)?(v*k()).toFixed(S.unit==='kPa'?0:1):'–',n1=v=>(+v).toFixed(1),dp=v=>n1(v).replace(/\.0$/,'');
const path=(o,p,v)=>{const a=p.split('.');let q=o;while(a.length>1)q=q[a.shift()];if(v===undefined)return q[a[0]];q[a[0]]=v};
const build=()=>{CR=structuredClone(CR0);for(const p in edits)path(CR,p,edits[p])};
const near=(a,v)=>a.reduce((b,x)=>Math.abs(x-v)<Math.abs(b-v)?x:b,a[0]),uniq=a=>[...new Set(a)].filter(x=>x!=null).sort((a,b)=>a-b);
const fill=(id,vals,v,lab=x=>x)=>{const s=$(id);s.replaceChildren(...vals.map(x=>new Option(lab(x),x)));s.value=v};
const seg=(id,opts,cur,fn)=>$(id).replaceChildren(...opts.map(([v,t,off])=>{const b=el('button',t,{disabled:!!off,type:'button'});b.setAttribute('aria-pressed',v===cur);b.onclick=()=>{fn(v);$(id).querySelector('[aria-pressed=true]')?.focus()};return b}));
const mt=()=>MT.types.find(q=>q.id===S.matType),mat=()=>{const m=mt();return m?{...m,t:+S.matT||m.t,len:+S.matLen||m.len,layers:S.layers,bend:+S.matBend||m.bend,shear:+S.matShear||m.shear,deflLimit:MT.deflectionLimit}:null},mname=m=>S.lang==='id'?m.id_:m.en;
const setup=()=>({mat:mat(),cond:cond(),cwt:S.cwt,boom:S.boom,jib:jb()?S.jib:undefined,ang:jb()?S.ang:undefined,slr:bal()?S.slr:undefined,slw:bal()?S.slw:'',radius:S.radius,load:S.load,slew:S.slew,hook:S.hook,rigging:S.rigging,rope:S.rope,daf:S.daf||1,from:S.from||0,to:S.to===''?360:S.to,matWidth:S.matType==='custom'?S.matWidth:'',matWeight:S.matWeight,pull:bal()?S.pull:''});

/* keep every choice on something the charts contain */
function snap(){if(!F().kinds.some(q=>q[0]===S.kind)||!cond())Object.assign(S,CR0.start);const c=cond(),L=CH.filter(x=>x.cond===c),cw=[...new Set(L.map(x=>x.cwt))].sort();if(!cw.includes(S.cwt))S.cwt=cw.at(-1);
  const booms=uniq(L.flatMap(x=>x.boom!=null?[x.boom]:x.cols));S.boom=near(booms,S.boom);let jibs=[],angs=[],slrs=[];const own=(x,k,v)=>x[k]!=null?x[k]===v:x.cols.includes(v);
  if(jb()){let M=L.filter(x=>x.cwt===S.cwt&&own(x,'boom',S.boom));if(!M.length)M=L;jibs=uniq(M.flatMap(x=>x.jib!=null?[x.jib]:x.cols));S.jib=near(jibs,S.jib);M=M.filter(x=>own(x,'jib',S.jib));angs=uniq(M.map(x=>x.ang));S.ang=near(angs,S.ang)}
  if(bal()){slrs=uniq(L.map(x=>x.slr));if(!slrs.length)slrs=CR.slRadii;S.slr=near(slrs,S.slr)}
  fill('boom',booms,S.boom);fill('cwt',cw,S.cwt,x=>x.split('+')[0]);if(jibs.length){fill('jib',jibs,S.jib);fill('ang',angs,S.ang)}if(slrs.length)fill('slr',slrs,S.slr);
  let f=E.find(CR,CH,setup());
  if(!f){ // this counterweight has no chart at this boom: take one that has
    const g=L.find(x=>own(x,'boom',S.boom)&&(!jb()||own(x,'jib',S.jib))&&(!jb()||x.ang===S.ang))||L.find(x=>own(x,'boom',S.boom));if(g){S.cwt=g.cwt;if(jb()&&g.ang)S.ang=g.ang;$('cwt').value=S.cwt;$('ang').value=S.ang}f=E.find(CR,CH,setup())}
  if(bal()){if(S.slw!==''&&!f.cols.some(q=>q.w===+S.slw))S.slw=''}
  document.querySelectorAll('[data-if]').forEach(e=>e.hidden={jib:!jb(),sl:!bal(),mat:!mt(),custom:S.matType!=='custom'}[e.dataset.if]);return f}
const svgPt=(s,e)=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());return p};
const hue=(p,ref)=>{const x=Math.max(0,Math.min(1,p/ref));return `hsl(${Math.round(175-165*x)} 75% ${Math.round(45-3*x)}%)`};

function draw(){
  const set=(id,v)=>{const e=$(id);if(document.activeElement!==e)e.value=v};
  T=S.lang==='id'?{...EN,...ID}:EN;document.documentElement.lang=S.lang;
  document.querySelectorAll('[data-t]').forEach(e=>{const q=e.dataset.t,v=S.lang==='id'?(ID[q+'_']??ID[q]):null;e.textContent=typeof v==='string'?v:baseText[q]});
  document.querySelectorAll('.u').forEach(e=>e.textContent=U());
  seg('unit',[['t','t/m²'],['kPa','kPa']],S.unit,v=>{if(v!==S.unit){if(S.allow!=='')S.allow=+(S.allow*(v==='kPa'?9.80665:1/9.80665)).toFixed(1);S.unit=v;$('found').replaceChildren();go()}});
  seg('lang',[['en','EN'],['id','ID']],S.lang,v=>{S.lang=v;$('found').replaceChildren();go()});
  fill('crane',LIST.map(q=>q.id),S.crane,x=>{const q=LIST.find(y=>y.id===x);return `${q.name} (${q.maxT} t)`});const gg=CR.geometry;$('facts').textContent=T.facts(gg.gauge,gg.trackWidth,gg.trackLength,CH.length);
  seg('kind',F().kinds.map(q=>[q[0],fn(q)]),S.kind,v=>{S.kind=v;S.slw='';go()});
  seg('sl',F().sls.map(q=>[q[0],fn(q)]),S.sl,v=>{S.sl=v;S.slw='';go()});
  const f=snap();R=E.solve(CR,CH,setup());
  for(const i of['load','allow','matWidth','matT','matLen','matBend','matShear','matWeight','rigging','rope','daf','from','to','limit','pull','radius'])set(i,S[i]);
  fill('matType',['',...MT.types.map(q=>q.id),'custom'],S.matType,x=>x===''?T.nomat:x==='custom'?T.custom:mname(MT.types.find(q=>q.id===x)));seg('layers',[[1,'1'],[2,'2'],[3,'3']],S.layers,v=>{S.layers=v;go()});$('matConf').checked=!!S.matOk;
  if(mt())for(const[i,q]of[['matT','t'],['matLen','len'],['matBend','bend'],['matShear','shear']])$(i).placeholder=mt()[q];
  $('allow').placeholder=T.opt;$('matWidth').placeholder=T.nomat;$('daf').placeholder='1.0';$('from').placeholder='0';$('to').placeholder='360';$('limit').placeholder='100';$('rigging').placeholder='0';$('matWeight').placeholder=R.mat?R.mat.weight.toFixed(2):'0';$('rope').placeholder=T.ropeauto(n1(R.pick.rope));$('pull').placeholder=F().cond[cond()].ref?n1(R.pull):T.full;$('name').placeholder=`${T.savedas} ${dp(S.load||0)} t, ${dp(S.radius)} m`;
  fill('hook',['',...CR.hooks.map(h=>h.max)],S.hook,x=>x===''?T.autoh(R.pick.hook.max):`${x} t (${CR.hooks.find(h=>h.max===x).w} t)`);
  if(bal())fill('slw',['',...f.cols.map(c=>c.w)],S.slw,x=>{const n=w=>w&&F().cond[cond()].ref?T.upto(w===R.pick.w?R.slw:w):w+' t';return x===''?T.auto(S.slw===''?n(R.pick.w):'…'):n(x)});
  const rg=R.range;$('rr').textContent=rg?T.range(...rg):'';if(rg){$('rs').min=rg[0];$('rs').max=rg[1]}$('rs').value=S.radius;$('slew').value=S.slew;$('so').textContent=S.slew+'°';
  results();section();plan();side();line();tables();store.set('state',S);
}
const verified=()=>CR0.data.every(d=>conf[d[0]])&&(!mt()||!!S.matOk);
function results(){
  const L=R.loaded.worst,Em=R.empty.worst,c=R.pick.cap,util=R.pick.util*100,lim=+S.limit||100,over=c.t&&util>100;
  const useE=Em.ok&&(!L.ok?false:Em.max>L.max),W=useE?Em:L;R.W=W;R.which=useE?'empty':'loaded';
  R.show=W.ok&&!!c.t&&!c.blocked;const al=+S.allow/k()||0;$('big').replaceChildren(R.show?P(W.max):'–',' ',el('small',U()));
  const u=$('unv');u.textContent=verified()?T.ver:CR0.data.every(d=>conf[d[0]])?T.unvmat:T.unv;u.style.background=verified()?'transparent':'';u.onclick=()=>{$('dd').open=true;$('dd').scrollIntoView({block:'center'})};
  let say,cls='';const mw=S.matType==='custom'&&+S.matWeight&&+S.matWidth?+S.matWeight:0;
  if(!c.t){say=T.nocap;cls='bad'}else if(c.blocked){say=T.nocap;cls='bad'}else if(over){say=T.overcap(Math.ceil(util));cls='bad'}else if(!W.ok){say=T.notipt;cls='bad'}
  else if(!al)say=T.noallow;else if(W.max<=al){say=T.ok(Math.ceil(W.max/al*100));cls='good'}else if(R.mat){say=T.overmat;cls='bad'}else{const B=R.loaded.o.B,need=al>mw?(W.max-mw)*B/(al-mw):null;say=need&&need<CR.geometry.gauge?T.over((Math.ceil(need*10)/10).toFixed(1)):T.overno;cls='bad'}
  $('say').textContent=say;$('say').className=cls;R.say=say;
  $('sub').textContent=[R.show?T.worst(Math.round(W.slew),T[W.side],T[R.which]):'',c.t&&!c.blocked?T.util(Math.ceil(util*10)/10,n1(R.pick.G),c.t):''].join(' ');
  const m=[];const add=(t,b)=>m.push([t,b]);
  if(c.blocked)add(T.blocked,1);if(over&&bal()&&S.slw==='')add(T.mismatch,1);if(c.t&&!over&&util>lim)add(T.limit(Math.ceil(util),lim),1);
  if(c.t&&R.pick.G>R.pick.hook.max)add(T.hookmax(R.pick.hook.max),1);if(c.t&&!L.ok)add(T.tip,1);else if(c.t&&!Em.ok)add(T.emptytip);
  if(c.t&&c.radii.length>1)add(T.between(...c.radii));if(c.marks?.includes('*'))add(T.star);if(c.marks?.includes('#'))add(T.hash,1);if(CR.id==='xgc400'&&S.sl==='SL'&&S.kind==='L'&&S.boom>=120)add(T.single);
  if(c.t&&bal()&&F().cond[cond()].ref&&R.pick.w){if(R.guess)add(T.guess(n1(R.pull),S.slr),1);else if(S.pull==='')add(T.share(n1(R.pull),R.slw,S.slr));if(!R.ch.slr)add(T.slrange)}
  if(CR.above&&c.t>CR.above.t&&R.pick.G>CR.above.t)add(CR.above[S.lang]);
  if(S.matType==='custom'&&+S.matWidth&&+S.matWidth<CR.geometry.trackWidth)add(T.minmat(CR.geometry.trackWidth));
  R.msgs=m;$('msgs').replaceChildren(...m.map(([t,b])=>el('li',t,{className:b?'bad':''})));
  if(!c.t&&R.range){const to=Math.max(R.range[0],Math.min(R.range[1],S.radius));if(to!==S.radius){const l=el('li',T.outr(...R.range)+' ',{className:'bad'}),b=el('button',T.use(to));b.onclick=()=>{S.radius=to;go()};l.append(b);$('msgs').prepend(l)}}
  const N=R.loaded.now,g=CR.geometry,mg=Math.min(...R.loaded.all.filter(p=>p.ok).map(p=>Math.min(g.gauge/2-Math.abs(p.ey),g.trackLength/2-Math.abs(p.ex))));
  const rows=[[T.total,n1(N.T)+' t'],[T.lt,N.ok?`${n1(N.left.P)} t`:'–'],[T.rt,N.ok?`${n1(N.right.P)} t`:'–'],[T.cog,`${N.ex.toFixed(2)} / ${N.ey.toFixed(2)} m`],[T.tipm,L.ok?mg.toFixed(2)+' m':'–'],[T.contact,N.ok?Math.round(Math.min(...[N.left,N.right].filter(t=>t.P).map(t=>t.contact))/g.trackLength*100)+'%':'–'],[T.tiph,n1(R.gm.tipH)+' m'],[T.cap,c.t&&!c.blocked?c.t+(c.marks||'')+' t':'–'],[T.page,R.ch.mp]];
  R.rows=rows;$('nums').replaceChildren(...rows.map(([a,b])=>{const d=el('div',null);d.append(el('b',b),a);return d}));
  $('quick').replaceChildren(...[[T.front,0],[T.rside,90],[T.rear,180],[T.lside,270],...(W.ok?[[T.worstb,Math.round(W.slew)%360]]:[])].map(([t,a])=>{const b=el('button',`${t} ${a}°`,{className:'chip'});b.onclick=()=>{S.slew=a;go()};return b}));
}
/* mat cross-section: the part that really carries load is filled, the rest is only outlined */
function section(){
  const m=mat();R.matText=[];if(!m)return;const s=$('sec'),r=R.mat,al=+S.allow/k()||0,B=CR.geometry.trackWidth;
  if(!r){s.replaceChildren();$('matsay').textContent=$('matneed').textContent='';return}
  const L=m.len,w=Math.max(L,2)*1.08,tt=Math.max(m.t/1000*m.layers*1.6,.09),H=w*.36,y=H*.48,u=w/100,a=[],b=r.B;s.setAttribute('viewBox',`${-w/2} 0 ${w} ${H}`);
  a.push(sv('path',{d:`M${-B/2} ${y}L${-b/2} ${y+tt}H${b/2}L${B/2} ${y}Z`,fill:'var(--teal)',opacity:.35}));
  for(let i=0;i<m.layers;i++)a.push(sv('rect',{x:-L/2,y:y+tt*i/m.layers,width:L,height:tt/m.layers,fill:'none',stroke:'var(--dim)','stroke-width':u*.35}),sv('rect',{x:-b/2,y:y+tt*i/m.layers,width:b,height:tt/m.layers,fill:'var(--teal)',stroke:'var(--bg)','stroke-width':u*.25}));
  a.push(sv('rect',{x:-B/2,y:y-w*.1,width:B,height:w*.1,rx:u,fill:'var(--ink)'}));
  for(let i=0;i<=8;i++){const x=-b/2+b*i/8;a.push(sv('path',{d:`M${x} ${y+tt+u*6}V${y+tt+u}M${x-u*.9} ${y+tt+u*2.4}L${x} ${y+tt+u}L${x+u*.9} ${y+tt+u*2.4}`,fill:'none',stroke:'var(--bad)','stroke-width':u*.45}))}
  a.push(sv('text',{x:0,y:y+tt+u*12,'text-anchor':'middle','font-size':u*4.4,'font-weight':700},`${b.toFixed(1)} m`),sv('text',{x:0,y:u*5,'text-anchor':'middle','font-size':u*4},`${m.layers>1?m.layers+' × ':''}${dp(m.t)} mm × ${dp(L)} m`));
  s.replaceChildren(...a);
  const say=r.full?T.spfull(b.toFixed(1)):T.spread(b.toFixed(1),dp(L),T.lim[r.limit]);$('matsay').textContent=say;let need='';
  if(al){const q=E.matMinThickness(r.w,B,m,al,r.cap);need=q?T.needt(q,m.t>=q):T.noneed(m.max)}$('matneed').textContent=need;$('matneed').style.color=al&&!(E.matMinThickness(r.w,B,m,al,r.cap)<=m.t&&E.matMinThickness(r.w,B,m,al,r.cap))?'var(--bad)':'';
  R.matText=[say,need].filter(Boolean);
}
/* plan: +x (front) is up, +y (right) is right */
function plan(){
  const s=$('plan'),g=CR.geometry,ext=bal()?18.5:11.5,N=R.loaded.now,o=R.loaded.o,ref=+S.allow/k()||Math.max(R.loaded.worst.ok?R.loaded.worst.max:0,R.empty.worst.ok?R.empty.worst.max:0,1);
  s.setAttribute('viewBox',`${-ext} ${-ext} ${2*ext} ${2*ext}`);const a=[],lab=[],fs=ext/15;
  a.push(sv('circle',{r:ext*.93,fill:'none',stroke:'var(--rule)','stroke-width':.06}));
  for(const[side,sg]of[['left',-1],['right',1]]){const t=N[side],cx=sg*g.gauge/2,Lh=g.trackLength/2;
    if(N.ok)for(let i=0;i<30;i++){const x=-Lh+(i+.5)*g.trackLength/30,p=t.P?E.at(t,g.trackLength,x,N.ex):0,h=2.1*p/Math.max(ref,1e-6);
      if(p>0){a.push(sv('rect',{x:sg>0?cx+g.trackWidth/2+.1:cx-g.trackWidth/2-.1-Math.min(h,3),y:-x-g.trackLength/60,width:Math.min(h,3),height:g.trackLength/30+.01,fill:hue(p,ref)}))}}
    const mm=mat();if(mm)a.splice(1,0,sv('rect',{x:cx-mm.len/2,y:-Lh-.15,width:mm.len,height:2*Lh+.3,fill:'var(--warnbg)',stroke:'var(--dim)','stroke-width':.07}));
    if(o.B>g.trackWidth+.01)a.push(sv('rect',{x:cx-o.B/2,y:-Lh-.15,width:o.B,height:2*Lh+.3,fill:'none',stroke:'var(--dim)','stroke-width':.08,'stroke-dasharray':'.4 .25'}));
    a.push(sv('rect',{x:cx-g.trackWidth/2,y:-Lh,width:g.trackWidth,height:2*Lh,rx:.4,fill:'var(--pale)',stroke:'var(--ink)','stroke-width':.09}));
    if(N.ok&&t.P){const fr=N.ex>=0;lab.push(sv('text',{stroke:'var(--bg)','stroke-width':.35,'paint-order':'stroke',x:cx+sg*1.3,y:fr?-Lh-.35:Lh+fs+.05,'font-size':fs*1.05,'font-weight':700,'text-anchor':'middle'},P(t.max)))}}
  a.push(sv('rect',{x:-g.gauge/2+.6,y:-1.6,width:g.gauge-1.2,height:3.2,fill:'none',stroke:'var(--rule)','stroke-width':.09}));
  const r=sv('g',{transform:`rotate(${S.slew})`});
  if(bal())r.append(sv('line',{x1:0,y1:0,x2:0,y2:S.slr,stroke:'var(--dim)','stroke-width':.12}),sv('rect',{x:-2.4,y:S.slr-1.1,width:4.8,height:2.2,rx:.2,fill:'var(--dim)'}));
  const q=mat();if(q)lab.push(sv('text',{stroke:'var(--bg)','stroke-width':.3,'paint-order':'stroke',x:g.gauge/2,y:g.trackLength/2+fs*2.3,'font-size':fs*.85,'text-anchor':'middle'},`↔ ${dp(q.len)} m`));
  r.append(sv('rect',{x:-1.5,y:-2.2,width:3,height:8.5,rx:.2,fill:'var(--bg)',stroke:'var(--ink)','stroke-width':.09}),sv('rect',{x:-2.9,y:-g.cwtX-1.1,width:5.8,height:2.2,rx:.15,fill:'var(--ink)'}));
  const tip=Math.min(S.radius,ext*.9);r.append(sv('path',{d:`M-.55 ${-g.footX}L-.4 ${-tip}L.4 ${-tip}L.55 ${-g.footX}Z`,fill:'var(--teal)'}),sv('circle',{cy:-tip,r:.62,fill:'var(--teal)',stroke:'var(--bg)','stroke-width':.12}),sv('circle',{r:1.1,fill:'var(--bg)',stroke:'var(--ink)','stroke-width':.09}));
  a.push(r);a.push(sv('circle',{cx:N.ey,cy:-N.ex,r:.38,fill:'var(--bad)',stroke:'var(--bg)','stroke-width':.12}),sv('text',{x:-ext+.2,y:ext-.4,'font-size':fs*.85},U()),sv('text',{x:0,y:-ext+fs*.9,'font-size':fs*.85,'text-anchor':'middle'},T.front));
  s.replaceChildren(...a,...lab);
}
function side(){
  const s=$('side'),g=CR.geometry,gm=R.gm,top=Math.max(gm.tipH,S.boom*.6)+6,mx=Math.max((R.range?.[1]||S.radius)+5,top*.6),mn=mast()?-20:-11,w=mx-mn,h=Math.max(top+4,w*.9),W=Math.max(w,h),x0=mn-(W-w)/2,u=W/100,a=[];
  s.setAttribute('viewBox',`${x0} ${-h+3} ${W} ${h}`);
  a.push(sv('line',{x1:x0,x2:x0+W,y1:0,y2:0,stroke:'var(--ink)','stroke-width':u*.4}));
  a.push(sv('rect',{x:-5.2,y:-1.2,width:10.4,height:1.2,rx:.5,fill:'var(--dim)'}),sv('rect',{x:-7,y:-3.4,width:9.5,height:1.7,fill:'var(--ink)'}),sv('rect',{x:g.cwtX-1.1,y:-5,width:2.2,height:3.2,fill:'var(--ink)'}));
  if(mast())a.push(sv('path',{d:`M1 -3L-13 -30${bal()?`L${-S.slr} -5`:''}M-13 -30L${gm.xb} ${-gm.yb}`,fill:'none',stroke:'var(--dim)','stroke-width':u*.5}));
  if(bal())a.push(sv('rect',{x:-S.slr-1.3,y:-5,width:2.6,height:4.6,fill:'var(--dim)'}));
  a.push(sv('path',{d:`M${g.footX} ${-g.footH}L${gm.xb} ${-gm.yb}L${gm.tipX} ${-gm.tipH}`,fill:'none',stroke:'var(--teal)','stroke-width':u*1.3,'stroke-linejoin':'round'}));
  const hy=Math.max(4,Math.min(gm.tipH-7,gm.tipH*.45));a.push(sv('line',{x1:gm.tipX,x2:gm.tipX,y1:-gm.tipH,y2:-hy,stroke:'var(--ink)','stroke-width':u*.3}),sv('rect',{x:gm.tipX-u*3,y:-hy,width:u*6,height:u*5,rx:u*.6,fill:'var(--bad)'}),sv('circle',{cx:gm.tipX,cy:-hy+u*2.5,r:u*9,fill:'transparent',style:'cursor:ew-resize'}));
  a.push(sv('line',{x1:0,x2:gm.tipX,y1:1.3,y2:1.3,stroke:'var(--dim)','stroke-width':u*.3}),sv('text',{x:gm.tipX+u*5,y:-hy+u*4,'font-size':u*5,'font-weight':600},`${dp(S.radius)} m`),sv('text',{x:Math.min(gm.tipX+u*2,x0+W-u*20),y:-gm.tipH-u*2,'font-size':u*4.4},`${n1(gm.tipH)} m`),sv('text',{x:gm.tipX+u*5,y:-hy-u*1.5,'font-size':u*5},`${dp(S.load||0)} t`));
  s.replaceChildren(...a);
}
function line(){
  const s=$('line'),w=s.clientWidth||600,h=230,l=40,b=24,tp=34,A=R.loaded.all.filter(p=>p.ok),B=R.empty.all.filter(p=>p.ok),al=+S.allow/k()||0,mx=Math.max(1,al*1.08,...A.map(p=>p.max),...B.map(p=>p.max))*1.1;s.setAttribute('viewBox',`0 0 ${w} ${h}`);
  const X=d=>l+d/360*(w-l-8),Y=v=>h-b-v/mx*(h-b-tp),a=[],st=[5,10,20,25,50,100].find(q=>mx/q<=5)||200;
  for(let v=0;v<mx;v+=st)a.push(sv('line',{x1:l,x2:w-8,y1:Y(v),y2:Y(v),stroke:'var(--rule)'}),sv('text',{x:l-6,y:Y(v)+4,'text-anchor':'end','font-size':13},Math.round(v*k())));
  for(const d of[0,90,180,270,360])a.push(sv('text',{x:X(d),y:h-6,'text-anchor':d===360?'end':d?'middle':'start','font-size':13},d+'°'));
  const seq=(q,at)=>{let d='',pr=null;for(const p of[...q].sort((x,y)=>x.slew-y.slew)){d+=(pr!=null&&p.slew-pr<2?'L':'M')+X(p.slew).toFixed(1)+' '+Y(p.max).toFixed(1);pr=p.slew}if(d)a.push(sv('path',{d,fill:'none',...at}))};
  seq(B,{stroke:'var(--dim)','stroke-width':2,'stroke-dasharray':'5 4'});seq(A,{stroke:'var(--teal)','stroke-width':3});
  if(al)a.push(sv('line',{x1:l,x2:w-8,y1:Y(al),y2:Y(al),stroke:'var(--bad)','stroke-width':2}),sv('text',{x:w-10,y:Y(al)-5,'text-anchor':'end','font-size':13},`${T.soil} ${P(al)}`));
  a.push(sv('line',{x1:X(S.slew),x2:X(S.slew),y1:tp,y2:h-b,stroke:'var(--ink)','stroke-width':1.5}));if(R.loaded.now.ok)a.push(sv('circle',{cx:X(S.slew),cy:Y(R.loaded.now.max),r:5,fill:'var(--teal)'}));
  const lx=l+8,ly=18;a.push(sv('line',{x1:lx,x2:lx+22,y1:ly-4,y2:ly-4,stroke:'var(--teal)','stroke-width':3}),sv('text',{x:lx+28,y:ly,'font-size':13},T.loadedl),sv('line',{x1:lx+128,x2:lx+150,y1:ly-4,y2:ly-4,stroke:'var(--dim)','stroke-width':2,'stroke-dasharray':'5 4'}),sv('text',{x:lx+156,y:ly,'font-size':13},T.emptyl));
  s.replaceChildren(...a);s.onpointerdown=e=>{s.setPointerCapture(e.pointerId);mv(e)};const mv=e=>{if(e.type==='pointermove'&&!e.buttons)return;const r=s.getBoundingClientRect();S.slew=Math.max(0,Math.min(359,Math.round((e.clientX-r.left-l)/(w-l-8)*360)));soon()};s.onpointermove=mv;
}
function tables(){
  const t=el('table'),hd=(...c)=>{const r=el('tr');c.forEach(x=>r.append(el('th',x)));return r};
  if(!$('data').contains(document.activeElement))$('data').replaceChildren(hd(T.item,T.value,T.source,T.conf),...CR0.data.map(([p,id,un,st,src])=>{const r=el('tr'),v=path(CR,p),td=el('td');r.append(el('td',T.D[id]+(un?` (${un})`:'')));
    if(typeof v==='number'){const i=el('input',null,{type:'number',step:'any',value:v,id:'d-'+id});i.setAttribute('aria-label',T.D[id]);i.onchange=()=>{const n=parseFloat(i.value);const g0=path(CR0,p);if(!isFinite(n)||(g0>0&&n<=0)){i.value=v;return}if(n===g0)delete edits[p];else edits[p]=n;delete conf[p];save();i.blur();build();go()};td.append(i)}else td.append('–');
    const s=el('td');s.append(el('b',conf[p]?T.S.verified:p in edits?T.S.edited:T.S[st]),': '+(p in edits?`${T.S[st]} ${path(CR0,p)}`:src));const c=el('td'),x=el('input',null,{type:'checkbox',checked:!!conf[p],id:'c-'+id});x.setAttribute('aria-label',T.conf+': '+T.D[id]);x.onchange=()=>{x.checked?conf[p]=1:delete conf[p];save();x.blur();go()};c.append(x);r.append(td,s,c);return r}));
  $('wts').replaceChildren(hd(T.item,T.weight,T.arm),...R.comp.map(([n,w,x])=>{const r=el('tr');r.append(el('td',T.P[n]),el('td',n1(w)),el('td',x.toFixed(2)));return r}));
}
const save=()=>{store.set(key('edits'),edits);store.set(key('conf'),conf)};
let q=0;const soon=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;draw()})},go=()=>draw();
const label=s=>{const c=F().cond[s.cond],J=c.jib;return `${fn(F().kinds.find(q=>q[0]===c.kind))}${c.sl!=='STD'&&!c.ballast?`, ${fn(F().sls.find(q=>q[0]===c.sl))}`:''} ${s.boom} m${J?` + ${s.jib} m, ${s.ang}°`:''}`};
function wire(){
  $('crane').onchange=async e=>{const id=e.target.value,was=S.crane;S.crane=id;$('found').replaceChildren();try{await load();Object.assign(S,CR0.start,{slw:'',hook:'',rope:'',pull:''});go()}catch{S.crane=was;await load();go();$('sub').textContent=T.nofile}};
  for(const i of['matBend','matShear','matType'])$(i).addEventListener('change',()=>{S.matOk=0;soon()});$('matConf').onchange=e=>{S.matOk=e.target.checked?1:0;go()};
  $('matType').onchange=e=>{const q=MT.types.find(x=>x.id===e.target.value);Object.assign(S,{matType:e.target.value,matT:q?q.t:'',matLen:q?q.len:'',matBend:'',matShear:'',matWeight:'',layers:1,matOk:0});$('found').replaceChildren();go()};
  for(const i of['load','radius','allow','matT','matLen','matBend','matShear','matWidth','matWeight','rigging','rope','daf','from','to','limit','pull'])$(i).addEventListener('input',e=>{const v=e.target.value;if(v===''){if(i==='radius')return;S[i]=''}else{const n=parseFloat(v);if(!isFinite(n)||n<0||(i==='daf'&&n<1)||(i==='radius'&&n<=0))return;S[i]=n}$('found').replaceChildren();soon()});
  for(const i of['boom','jib','ang','slr'])$(i).onchange=e=>{S[i]=+e.target.value;go()};for(const i of['cwt'])$(i).onchange=e=>{S[i]=e.target.value;go()};for(const i of['slw','hook'])$(i).onchange=e=>{S[i]=e.target.value===''?'':+e.target.value;go()};
  $('rs').oninput=e=>{S.radius=+e.target.value;$('found').replaceChildren();soon()};$('slew').oninput=e=>{S.slew=+e.target.value;soon()};
  document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const[i,d]=b.dataset.d.split(',');let v=(+S[i]||0)+ +d;if(i==='radius'&&R.range)v=Math.max(R.range[0],Math.min(R.range[1],v));S[i]=Math.max(0,+v.toFixed(2));$('found').replaceChildren();go()});
  const drag=(s,fn)=>{s.addEventListener('pointerdown',e=>{s.setPointerCapture(e.pointerId);fn(svgPt(s,e))});s.addEventListener('pointermove',e=>{if(e.buttons)fn(svgPt(s,e))})};
  drag($('plan'),p=>{if(Math.hypot(p.x,p.y)<1)return;S.slew=(Math.round(Math.atan2(p.x,-p.y)*180/Math.PI)+360)%360;soon()});
  let vb=null;const sd=$('side');sd.addEventListener('pointerdown',e=>{vb=sd.getScreenCTM().inverse();sd.setPointerCapture(e.pointerId);mv(e)});const mv=e=>{if(!vb)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(vb);if(R.range){S.radius=Math.max(R.range[0],Math.min(R.range[1],Math.round(p.x*2)/2));soon()}};sd.addEventListener('pointermove',e=>e.buttons&&mv(e));sd.addEventListener('pointerup',()=>vb=null);
  $('find').onclick=()=>{$('found').textContent=T.searching;setTimeout(()=>{const A=E.suggest(CR,CH,{...setup(),hook:'',rope:''},+S.limit||100),seen=new Set(),top=[];for(const a of A){const id=a.s.cond+a.s.boom;if(seen.has(id))continue;seen.add(id);top.push(a);if(top.length===6)break}
    if(!top.length){$('found').textContent=T.none;return}const mx=top.at(-1).worst;$('found').replaceChildren(el('p',T.foundh(A.length)),...top.map(a=>{const b=el('button'),x=el('span'),bar=el('div',null,{className:'bar'}),i=el('i');i.style.width=a.worst/mx*100+'%';bar.append(i);x.append(label(a.s),el('br'),el('small',`${a.s.cwt.split('+')[0]} t${E.isSL(CR,a.s.cond)&&a.slw?` + ${a.slw} t ${T.ballast} (${a.s.slr} m)`:''} · ${T.ofchart(Math.ceil(a.util*100))}${a.marks}`));b.append(x,el('b',`${P(a.worst)} ${U()}`),bar);
      b.onclick=()=>{const q=a.s;Object.assign(S,{sl:F().cond[q.cond].sl,kind:F().cond[q.cond].kind,cwt:q.cwt,boom:q.boom,slw:'',hook:'',rope:'',pull:''});if(q.jib)S.jib=q.jib;if(q.ang)S.ang=q.ang;if(q.slr)S.slr=q.slr;go();scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};return b}))},20)};
  const saves=()=>$('saves').replaceChildren(...store.get('saves',[]).map((v,i)=>{const d=el('span',null,{className:'row'}),b=el('button',v.s.crane&&v.s.crane!=='xgc400'?`${v.name} (${LIST.find(q=>q.id===v.s.crane)?.name})`:v.name),x=el('button',T.del);b.onclick=async()=>{S={...DEF,...old(v.s),lang:S.lang};await load();go()};x.onclick=()=>{const a=store.get('saves',[]);a.splice(i,1);store.set('saves',a);saves()};x.setAttribute('aria-label',`${T.del} ${v.name}`);d.append(b,x);return d}));
  $('save').onclick=()=>{const a=store.get('saves',[]);a.push({name:$('name').value.trim()||$('name').placeholder,s:S});store.set('saves',a);$('name').value='';saves()};saves();
  $('reset').onclick=()=>{edits={};conf={};save();build();go()};
  new ResizeObserver(()=>R&&line()).observe($('line'));
  (async()=>{const save=({filename,data})=>{const a=el('a',null,{href:URL.createObjectURL(data),download:filename});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1e4)};
    const d=window.claude?.use?await window.claude.use('downloads'):{save};if(!d)return;$('pdf').hidden=false;$('pdf').onclick=async()=>{const b=$('pdf');b.disabled=true;try{const data=await pdf();await d.save({filename:CR0.name+' ground pressure.pdf',data})}catch(e){if(!/declin|cancel|denied/i.test(e?.message+e?.code))$('sub').textContent='PDF: '+(e?.message||e)}b.disabled=false}})().catch(()=>{});
}
const lib=()=>window.jspdf?Promise.resolve():new Promise((r,j)=>{const s=el('script',null,{src:'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'});s.onload=r;s.onerror=()=>j(Error('library did not load'));document.head.append(s)});
/* one page A4 */
async function pdf(){
  await lib();const d=new jspdf.jsPDF({unit:'mm',format:'a4'}),W=R.W,cl=s=>String(s).replace(/[–]/g,'-').replace(/’/g,"'").replace(/…/g,'...').replace(/−/g,'-'),tx=(s,x,y,z=10,b,o)=>{d.setFontSize(z);d.setFont('helvetica',b?'bold':'normal');d.text(cl(s),x,y,o)};
  tx(T.title,15,18,18,1);tx(new Date().toLocaleDateString(S.lang==='id'?'id-ID':'en-GB'),195,18,10,0,{align:'right'});
  if(!verified()){d.setFillColor(255,236,170);d.rect(15,22,180,8,'F');tx(T.unv,18,27.5,11,1)}
  tx(R.show?`${P(W.max)} ${U()}`:'-',15,44,R.show?28:16,1);let y=50;for(const l of d.setFontSize(10).splitTextToSize(cl(R.say+' '+$('sub').textContent),180)){tx(l,15,y,10);y+=5}
  const s=setup(),A=[['Crane',CR0.name],[baseTextL('load'),`${dp(S.load||0)} t`],[baseTextL('radius'),`${dp(S.radius)} m`],[baseTextL('kind'),label(s)],[baseTextL('cwt'),S.cwt],...(bal()?[[baseTextL('slw'),`${R.slw} t, ${S.slr} m`],[baseTextL('pull'),`${n1(R.pull)} t`]]:[]),[baseTextL('hook'),`${R.pick.hook.max} t (${R.pick.hook.w} t), ${R.pick.parts}`],[baseTextL('rig'),`${dp(S.rigging||0)} t`],[baseTextL('rope'),`${n1(R.pick.rope)} t`],...(mt()?[[baseTextL('mattype'),mname(mt())],[baseTextL('matt'),`${mat().layers} × ${dp(mat().t)} mm × ${dp(mat().len)} m`],[baseTextL('mat'),R.mat?R.mat.B.toFixed(1):'-'],[baseTextL('strength'),`${mat().bend} / ${mat().shear} MPa [${S.matOk?T.S.verified:T.S.assumed}]`]]:[[baseTextL('mat'),S.matType==='custom'&&S.matWidth||T.nomat]]),[baseTextL('allow'),S.allow?`${S.allow} ${U()}`:T.opt]];
  y+=4;const y0=y;A.forEach(([a,b],i)=>{d.setFont('helvetica','bold');d.setFontSize(9);const w=d.getTextWidth(cl(String(b)));tx(a,15,y0+i*5.5,9);tx(b,68,y0+i*5.5,w>48?Math.max(6,9*48/w):9,1)});R.rows.forEach(([a,b],i)=>{tx(a,118,y0+i*5.5,9);tx(b,195,y0+i*5.5,9,1,{align:'right'})});tx(`${baseTextL('slew')} ${S.slew}°`,118,y0+R.rows.length*5.5,8);
  y=y0+Math.max(A.length,R.rows.length+1)*5.5+6;tx(baseTextL('chart')+` (${U()})`,15,y,10,1);y+=3;const gx=25,gw=168,gh=42,al=+S.allow/k()||0,ok=R.loaded.all.filter(p=>p.ok),oe=R.empty.all.filter(p=>p.ok),mx=Math.max(1,al,...ok.map(p=>p.max),...oe.map(p=>p.max))*1.1,X=v=>gx+v/360*gw,Y=v=>y+gh-v/mx*gh;
  d.setDrawColor(190);d.rect(gx,y,gw,gh);for(const v of[0,.5,1])tx(P(mx*v),gx-2,Y(mx*v)+1,8,0,{align:'right'});for(const v of[0,90,180,270,360])tx(v+'°',X(v),y+gh+4,8,0,{align:'center'});
  const pl=(q,c)=>{d.setDrawColor(...c);d.setLineWidth(.5);q=[...q].sort((a,b)=>a.slew-b.slew);for(let i=1;i<q.length;i++)if(q[i].slew-q[i-1].slew<2)d.line(X(q[i-1].slew),Y(q[i-1].max),X(q[i].slew),Y(q[i].max))};pl(oe,[130,140,145]);pl(ok,[11,93,99]);if(al){d.setDrawColor('#b3260b');d.line(gx,Y(al),gx+gw,Y(al))}d.setLineWidth(.2);
  y+=gh+9;tx(`${T.loadedl} (teal), ${T.emptyl} (grey)${al?`, ${T.soil} (red)`:''}`,gx,y,8);y+=6;
  for(const m of[...R.matText,...R.msgs.map(q=>q[0])])for(const l of d.setFontSize(9).splitTextToSize(cl('- '+m),180)){tx(l,15,y,9);y+=4.3}
  y+=2;const ass=CR0.data.filter(q=>!conf[q[0]]).map(q=>{const v=path(CR,q[0]);return T.D[q[1]]+(typeof v==='number'?` ${v} ${q[2]}`:'')+` [${q[0] in edits?T.S.edited:T.S[q[3]]}]`}).join('; ');if(ass)for(const l of d.setFontSize(8).splitTextToSize(cl(T.unv+'. '+ass),180)){tx(l,15,y,8);y+=3.7}
  const fy=Math.max(y+8,262);d.setDrawColor(120);['Prepared / Dibuat','Checked / Diperiksa','Approved / Disetujui'].forEach((t,i)=>{d.line(15+i*62,fy,70+i*62,fy);tx(t,15+i*62,fy+4,8)});d.setFontSize(7.5);d.setFont('helvetica','normal');d.text(d.splitTextToSize(cl($t('foot')),180),15,fy+10);
  return d.output('blob');
}
const $t=q=>S.lang==='id'&&typeof ID[q]==='string'?ID[q]:baseText[q],baseTextL=q=>$t(q);
const js=async u=>{const r=await fetch(u);if(!r.ok)throw Error(u);return r.json()};
const cache={};
async function load(){const q=LIST.find(x=>x.id===S.crane)||LIST[0];S.crane=q.id;const[c,h]=await(cache[q.id]??=Promise.all([js(q.crane),js(q.charts)]).catch(e=>{delete cache[q.id];throw e}));CR0=c;CH=h;edits=store.get(key('edits'),{});conf=store.get(key('conf'),{});if(conf.mat){S.matOk=1;delete conf.mat;save()}build()}
async function start(d){
  if(d?.S)S={...S,...old(d.S)};
  try{[LIST,MT]=await Promise.all([js('cranes.json'),js('mats.json')]);await load()}catch{$('say').textContent='The charts did not load. Please reload the page. / Chart gagal dimuat, muat ulang halaman.';return}
  wire();draw();window.appReady=true;
}
window.gbpPdf=pdf;
window.claude?.hot?.snapshot?.(()=>({S}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
}
