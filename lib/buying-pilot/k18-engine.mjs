import {parseOre} from "./usb-engine.mjs"; const fmt=x=>x.toLocaleString("sv-SE",{minimumFractionDigits:2,maximumFractionDigits:2});
export function kDecision(purpose,aRaw,bRaw,budgetRaw=''){
if(!["unknown","try","repeat","already"].includes(purpose)||typeof aRaw!=="string"||typeof bRaw!=="string"||typeof budgetRaw!=="string")return{status:"error",title:"Kontrollera valen.",why:"Ogiltiga indata."};
const max=budgetRaw.trim()?parseOre(budgetRaw):null;
if(budgetRaw.trim()&&max===null)return{status:'error',title:'Kontrollera budgeten.',why:'Ange giltigt positivt belopp högst 100 000 kr.'};
if(purpose==='already')return{status:'stop',title:'Avstå — du har redan tillräckligt.',why:'Ingen ny förpackning behövs för att jämföra priser.',alt:'Använd vad du redan har först.',caveat:'Vi kan inte bedöma produktens effekt.'};
const a=parseOre(aRaw),b=parseOre(bRaw);
if(a===null||b===null)return{status:'error',title:'Ange två giltiga totalpriser.',why:'Positiva belopp högst 100 000 kr, med högst två decimaler. Exempel på format: 1 234,56.'};
const x=a/1500,y=b/5000,near=fmt(x)===fmt(y);
const unit=a*50===b*15?'Samma enhetspris.':near?'Nästan samma pris per ml (skillnaden är mindre än 0,01 kr/ml).':a*50<b*15?'15 ml har lägre pris per ml.':'50 ml har lägre pris per ml.';
let title=unit,status='possible',why=(a===b?'Samma totala utgift.':a<b?'15 ml kostar mindre totalt.':'50 ml kostar mindre totalt.');
if(max!==null&&a>max&&b>max){status='stop';title='Avstå: båda överskrider budgeten.';why+=' Inget alternativ ryms inom budget.'}
else if(max!==null&&(a>max||b>max)){title=(a<=max?'15 ml':'50 ml')+' ryms inom din budget.';why+=' '+unit}
else if(purpose==='unknown'){status='wait';title='Välj ditt användningsbehov.';why+=' '+unit}
else if(purpose==='try'){title='Om du vill prova först: jämför total utgift.';why+=' '+unit}
return {status,title,why,alt:purpose==='repeat'?'Köp endast den mängd du faktiskt planerar att använda.':'Välj inte större förpackning enbart för enhetspriset.',caveat:'Endast dina egna prisuppgifter används. Inga butikspriser, egna tester eller effektlöften.',rows:[[ '15 ml',fmt(a/100)+' kr',fmt(x)+' kr/ml'],['50 ml',fmt(b/100)+' kr',fmt(y)+' kr/ml']]}
}
