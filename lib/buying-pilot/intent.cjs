/* PassarMig v003: bounded and deterministic buyer-intent matching, no network. */
(function(root,factory){const api=factory();if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PassarSearch=api})(typeof globalThis==='undefined'?this:globalThis,function(){
'use strict';
const data={
 headset:{id:'headset',title:'Gamingheadset som passar dig',detail:'Välj plattform, anslutning, användning och budget. Jämför fyra exakta modeller.',reason:'Matchar ditt behov av spelheadset. Bekräfta plattform och krav först.'},
 usb:{id:'usb',title:'USB-C till HDMI',detail:'Kontrollera om din enhet kan visa bild på en HDMI-skärm.',reason:'Matchar ett behov av bildöverföring. Modell, port och skärm måste kontrolleras.'},
 k18:{id:'k18',title:'K18: 15 ml eller 50 ml?',detail:'Jämför två exakta leave-in-varianter med dina egna totalpriser.',reason:'Matchar ett köpbeslut om samma hårmask. Jämför mängd, behov och budget.'}
};
const normalize=s=>s.toLocaleLowerCase('sv-SE').normalize('NFD').replace(/\p{M}/gu,'').replace(/[‐‑–—−]/g,'-').replace(/k[\s-]+18\b/g,'k18').replace(/\busb[\s-]?c\b/g,'usbc').replace(/\s+/g,' ').trim();
const lex={hmdi:'hdmi',hmdI:'hdmi',adaptr:'adapter',adpter:'adapter',addapter:'adapter',skarmn:'skarm',mobiln:'mobil',ihpone:'iphone',iphon:'iphone',harmsk:'harmask',k18h:'k18'};
function clean(z){return z.replace(/\b[\p{L}\d]+\b/gu,m=>lex[m]||m)}
const no=(reason='Vi har inte tillräckligt underlag för ditt behov. Prova ett av besluten nedan.')=>({type:'none',reason,prefill:{},matches:[]});
function money(z){
 const hits=[...z.matchAll(/(?:max(?:imalt)?|under|hogst|budget(?: pa)?|upp till|billigare an)\s*[:=]?\s*([0-9][0-9 \u00a0\u202f]*(?:[,.][0-9]{1,2})?)\s*(?:kr\b|kronor\b|sek\b)/g)];
 if(hits.length!==1)return;const s=hits[0][1].trim();if(!/^(?:\d{1,6}|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[,.]\d{1,2})?$/.test(s))return;const n=Number(s.replace(/\s+/g,'').replace(',','.'));if(n>0&&n<=100000)return s
}
function search(raw){
 if(typeof raw!=='string'||raw.length>300||!raw.trim()||/[<>]/.test(raw))return no();
 const z=clean(normalize(raw)), techWord=/\b(?:hdmi|usbc|adapter)\b/.test(z), endpoint=/\b(?:mobil\w*|iphone\w*|dator\w*|laptop|pc|android|surfplatt\w*)\b/.test(z), screen=/\b(?:tv(?:n|s)?|skarm\w*|bildskarm\w*|monitor|projektor)\b/.test(z), verb=/\b(?:bild\w*|koppla\w*|anslut\w*|visa\w*|spegla\w*|overfor\w*)\b/.test(z);
 const tech=(/\bhdmi\b/.test(z)&&(/\b(?:usbc|adapter)\b/.test(z)||endpoint))||endpoint&&screen&&(verb||/\biphone\s*\d+\w*\b/.test(z));
 const headset=/\b(?:gamingheadset|spelheadset|headset|hedset|headsett|hede?sett|gaminghorlurar|spelhorlurar)\b/.test(z)||/\bhorlurar\b/.test(z)&&/\b(?:spel|gaming|ps5|xbox|playstation)\b/.test(z);
 const care=/\bk18\b/.test(z), excludeCare=/\b(?:schampo|shampoo|balsam|conditioner|olja|oil|airwash|harfon|hartork|stylingverktyg)\b/.test(z);
 if(care&&excludeCare)return no('K18 nämns, men vi har bara granskat leave-in-hårmasken, inte den här produktvarianten.');
 if(care&&/\bolaplex\b/.test(z)&&!headset&&!tech){const compare={id:'legacy-k18',title:'Olaplex No.3 Plus eller K18?',detail:'Välj mellan två behandlingar i den befintliga jämförelseguiden.'};if(/\b(?:15|50)\s*ml\b/.test(z))return {type:'clarify',reason:'Vill du jämföra behandlingarna eller K18:s storlekar?',matches:[compare,data.k18],prefill:{}};return {type:'legacy-k18',reason:'Frågan gäller behandlingsval, inte K18:s storlek.',matches:[compare],prefill:{}};}
 if(headset&&(care||tech))return {type:'clarify',reason:'Flera olika behov. Välj vilken guide du vill börja med.',matches:[...(tech?[data.usb]:[]),...(care?[data.k18]:[]),data.headset],prefill:{}};
 if(headset){
 const f={},budget=money(z), matches=[['pc',/\b(?:pc|dator\w*|windows)\b/],['ps5',/\b(?:ps5|playstation\s*5)\b/],['xbox',/\bxbox\b/],['switch',/\b(?:switch|nintendo)\b/]].filter(([id,re])=>re.test(z));
 if(matches.length===1&&!/\b(?:inte|ej|utan)\s+(?:en\s+)?(?:pc|dator|ps5|xbox|playstation|switch)\b/.test(z))f['h-platform']=matches[0][0];
 const wireless=/\b(?:tradlos\w*|wireless)\b/.test(z),wired=/\b(?:kabel\w*|tradbund\w*|wired)\b/.test(z);
 if(wireless&&!wired&&!/\b(?:inte|ej|utan)\s+tradlos/.test(z))f['h-connection']='wireless';else if(wired&&!wireless&&!/\b(?:inte|ej|utan)\s+kabel/.test(z))f['h-connection']='wired';
 if(/\b(?:discord|rostchatt|chatt|chatta|prata)\w*\b/.test(z))f['h-use']='chat';
 if(/\b(?:bommikrofon|mikrofonarm)\b/.test(z))f['h-mic']='boom';else if(/\b(?:mikrofon\w*|mic)\b/.test(z)&&!/\b(?:utan|ingen|inte)\s+mikrofon/.test(z))f['h-mic']='yes';
 if(budget)f['h-budget']=budget;
 return {type:'headset',prefill:f,matches:[data.headset],reason:data.headset.reason};
 }
 if(care&&(techWord||tech))return {type:'clarify',reason:'Jag ser två olika behov. Välj vilket du vill börja med – vi gissar inte.',matches:[data.usb,data.k18],prefill:{}};
 if(care&&excludeCare)return no('K18 nämns, men vi har bara granskat leave-in-hårmasken, inte den här produktvarianten.');
 if(tech&&/\b(?:splitter|switch|dvi|vga|capture\s*card|inspelningskort|scart)\b/.test(z))return no('Vi har bara underlag för en USB-C till HDMI-adapter, inte den här utrustningen.');
 if(!tech&&!care)return no();
 const type=tech?'usb':'k18', f={}, budget=money(z);
 if(type==='usb'){
   const tokens=[...z.matchAll(/\biphone\s*(\d{1,2})(?:\s*(pro max|pro|plus|e|air))?\b/g)];
   if(tokens.length===1&&!/\b(?:inte|ej|utan)\s+(?:en\s+)?iphone\b/.test(z)&&!/\biphone\s*\d+\w*\s*(?:eller|och)\s*\d+\b/.test(z)){const n=tokens[0][1],suffix=tokens[0][2]||'';if((n==='16'||n==='17')&&suffix==='e'||suffix==='air')f.device='unsupported';else if(n==='15'||n==='16'||n==='17')f.device='iphone'+n;else if(n==='18'&&suffix.startsWith('pro'))f.device='iphone18pro';else if(Number(n)<=14)f.device='lightning';else f.device='otheriphone'}
   else if(tokens.length===0&&/\biphone\s+air\b/.test(z))f.device='unsupported';
   else if(tokens.length===0&&/\biphone\s+duo\b/.test(z))f.device='iphoneduo';
   else if(tokens.length===0&&endpoint&&!/\biphone\b/.test(z))f.device='pc';
   if(/\b(?:hdr|samtidig laddning|ladda samtidigt|120\s*hz|144\s*hz|240\s*hz|hogre frekvens)\b/.test(z))f.use='extra';else if(/\b4k\b/.test(z)&&/\b60\s*hz\b/.test(z))f.use='4k';
   // User mentioned an intended HDMI adapter: this is not evidence that the actual screen has HDMI,
   // nor that the exact device port has direct DisplayPort Alt Mode.
   if(budget)f['usb-budget']=budget;
 }else{
   const already=/\b(?:har redan tillrackligt|har tillrackligt|har redan nog)\b/.test(z), trial=/\b(?:prova|testa|forsta gangen|forstagang)\b/.test(z), repeat=/\b(?:anvander redan|anvander regelbundet|kopt forut|aterkopa|aterkop)\b/.test(z);
   if(already&&!trial&&!repeat)f.purpose='already';else if(trial&&!repeat&&!already)f.purpose='try';else if(repeat&&!trial&&!already)f.purpose='repeat';
   if(budget)f['k-budget']=budget;
 }
 return {type,prefill:f,matches:[data[type]],reason:data[type].reason};
}
function suggestions(profile={}){
 const safe=profile&&typeof profile==='object'?profile:{};
 const focus=['tech','care'].includes(safe.focus)?safe.focus:'any';
 const goal=['compatibility','budget','avoid'].includes(safe.goal)?safe.goal:'any';
 return Object.values(data).map(d=>{
   let score=d.id==='headset'?-1:0, reasons=[];
   if((focus==='tech'&&['usb','headset'].includes(d.id))||(focus==='care'&&d.id==='k18')){score+=5;reasons.push('Matchar ditt valda ämne')}
   if(goal==='compatibility'&&d.id==='usb'){score+=3;reasons.push('kontrollerar om utrustningen passar')}
   if(goal==='budget'&&d.id==='k18'){score+=3;reasons.push('jämför verklig utgift med din budget')}
   if(goal==='budget'&&d.id==='usb'){score+=1;reasons.push('budget kan anges; butikspris saknas')}
   if(goal==='avoid'){score+=2;reasons.push('kan rekommendera att avstå')}
   if(!reasons.length)reasons.push(d.id==='usb'?'Kontrollera kompatibilitet före köp':d.id==='headset'?'Matcha plattform, behov och budget före köp':'Jämför samma produkt på dina egna priser');
   return {...d,score,reason:reasons.join(' · ')};
 }).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
}
return {search,suggestions};
});
