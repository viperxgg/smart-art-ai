/* Local evidence-only decision model. Prices provided by buyer, never inferred. */
(function(root,factory){const api=factory();if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.HeadsetDecision=api})(typeof globalThis==='undefined'?this:globalThis,function(){
'use strict';
const platforms=['pc','ps5','xbox','switch','pc+xbox','pc+ps5','ps5+xbox','pc+ps5+xbox'], connections=['any','wired','wireless'], uses=['gaming','chat','commute'], mic=['yes','boom','any'], priorities=['price','wireless','light','mic'];
function ore(v){if(typeof v!=='string')return null;const m=v.trim().match(/^(\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[,.](\d{1,2}))?$/u);if(!m)return null;const n=Number(m[1].replace(/\s/g,''))*100+Number((m[2]||'').padEnd(2,'0'));return Number.isSafeInteger(n)&&n>0&&n<=10000000?n:null}
const fmt=n=>(n/100).toLocaleString('sv-SE',{minimumFractionDigits:2,maximumFractionDigits:2})+' kr';
const make=(status,title,why,extra={})=>({status,title,why,candidates:[],...extra});
function decide(input,pack){
 const c=input&&typeof input==='object'?input:{};
 if(!['buy','already'].includes(c.need))return make('error','Kontrollera behovet.','Välj giltigt behov.');
 if(c.need==='already')return make('stop','Avstå – du har redan det du behöver.','Testa din befintliga utrustning först.');
 if(!platforms.includes(c.platform)||!connections.includes(c.connection)||!uses.includes(c.use)||!mic.includes(c.mic)||!priorities.includes(c.priority))return make('wait','Välj dina krav först.','Plattform, anslutning, användning, mikrofon och prioritet behövs. Vi gissar inte.');
 if(ore(c.budget)===null)return make('wait','Ange en giltig maxbudget.','Ange ett positivt belopp upp till 100 000 kr.');
 if(c.use==='commute')return make('wait','Underlag för pendling saknas.','Vi har granskat gaminganslutningar, inte användning på resan eller Bluetooth-ljudkvalitet.');
 const products=Array.isArray(pack?.products)?pack.products.filter(p=>p&&p.verified===true&&typeof p.id==='string'&&typeof p.model==='string'&&typeof p.sku==='string'&&Array.isArray(p.platforms)&&['wired','wireless'].includes(p.connection)&&typeof p.microphone==='boolean'&&Array.isArray(p.sources)&&p.sources.length&&p.sources.every(s=>typeof s.url==='string'&&s.url.startsWith('https://')&&typeof s.fact==='string')):[];
 if(!products.length)return make('wait','Vi saknar verifierade produktmodeller.','Inga resultat visas förrän exakt modell och plattformsstöd är källgranskade.');
 const fit=products.filter(p=>c.platform.split('+').every(x=>p.platforms.includes(x))&&(c.connection==='any'||p.connection===c.connection)&&(c.mic==='boom'?p.boom===true:(c.mic==='any'&&c.use!=='chat'||p.microphone)));
 if(!fit.length)return make('wait','Inget verifierat alternativ uppfyller kraven.','Ändra inte kompatibilitetskravet för att få ett resultat. En annan modell kan finnas, men saknar underlag.');
 const prices=c.prices&&typeof c.prices==='object'?c.prices:{}, candidates=[], missing=[];
 for(const p of fit){const v=prices[p.id];if(v!==undefined&&typeof v!=='string')return make('error','Kontrollera priserna.','Ogiltigt prisformat.');if(typeof v==='string'&&v.trim()&&ore(v)===null)return make('error','Kontrollera ett av priserna.','Ange ett positivt totalpris inklusive frakt, högst 100 000 kr.');
  const price=ore(v);if(price===null){missing.push(p.model);continue;}
  if(price>ore(c.budget))continue;
  const strengths=[c.platform.toUpperCase().replaceAll('+',' + ')+' verifierat',p.connection==='wired'?'Kabelanslutning':'Trådlös anslutning'];
  if(p.microphone)strengths.push(p.boom?'Bommikrofon angiven':'Integrerad mikrofon angiven');
  if(Number.isFinite(p.weightGrams))strengths.push('Angiven vikt '+p.weightGrams+' g (inte ett komforttest)');
  candidates.push({id:p.id,model:p.model,sku:p.sku,price,weight:p.weightGrams??null,connection:p.connection,microphone:p.microphone,boom:p.boom===true,reasons:strengths,sources:p.sources,limitations:p.limitations||[]});
 }
 if(missing.length)return make('wait','Avvakta ett fullständigt prisunderlag.','Totalpris saknas för '+missing.join(', ')+'. Vi kan inte avgöra bästa värde inom hela det matchande urvalet.',{eligible:fit.map(p=>({id:p.id,model:p.model,sku:p.sku}))});
 if(!candidates.length)return make('stop','Avstå inom din valda budget.','Alla verifierade matchande alternativ överskrider maxbudgeten.');
 if(c.priority==='light'&&candidates.some(p=>!Number.isFinite(p.weight)))return make('wait','Viktuppgifter saknas.','Vi kan inte rättvist rangordna efter låg vikt i detta prisurval.');
 const rank=p=>c.priority==='light'?p.weight:c.priority==='wireless'?(p.connection==='wireless'?0:1):c.priority==='mic'?(p.boom?0:p.microphone?1:2):0;
 candidates.sort((a,b)=>rank(a)-rank(b)||a.price-b.price||a.id.localeCompare(b.id));
 const top=candidates[0], reason=candidates.length===1?'Enda verifierade alternativet i urvalet som uppfyller kraven och budgeten.':c.priority==='light'?'Lägsta angivna vikt, därefter lägsta totalpris.':c.priority==='wireless'?'Trådlös prioriteras, därefter lägsta totalpris.':c.priority==='mic'?'Bommikrofon prioriteras (inte ett ljudkvalitetsbetyg), därefter lägsta totalpris.':'Lägsta totalpris bland de verifierade matchande modellerna.';
 return make('possible',(candidates.length===1?'Match i ditt prisexempel: ':'Bästa match i ditt prisexempel: ')+top.model,reason,{candidates,alt:'Jämför specifikationer och dina totalpriser, inte påstådd ljudkvalitet. Inga egna tester.',caveat:'Dina prisuppgifter är ett scenario; inte verifierade butikspriser, lager eller hela marknadens bästa val.',safeWhy:'Matchande alternativ inom dina egna prisuppgifter. Inga belopp delas.',criteria:{platform:c.platform,connection:c.connection,use:c.use,mic:c.mic,priority:c.priority},delta:candidates.length>1?fmt(Math.abs(top.price-candidates[1].price)):null});
}
return {decide,ore,fmt};
});
