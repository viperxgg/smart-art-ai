import "server-only";
import {products,getProductPageHref,productCategories} from "@/lib/products";
import {waveGuides} from "@/lib/wave-content";
import partnerData from "@/lib/partner-comparison-data.json";
import {sitemapEntries} from "@/lib/sitemap-entries";
import {newGuidesPublicRelease,newGuidePaths} from "./private-gates";
import {newGuideLinks} from "./new-guides";
type Entry={href:string;title:string;kind:"Guide"|"Produkt"|"Kategori";keywords:string;rank:number};
const normalize=(value:string)=>value.toLocaleLowerCase("sv-SE").normalize("NFD").replace(/\p{M}/gu,"").replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim();
const termsToSkip=new Set(["en","ett","den","det","de","och","eller","för","for","till","med","av","vad","vill","jag","köpa","kopa","bäst","bast","vilken","vilket","hur","om","på","pa"]);
const published=new Set(sitemapEntries.map(x=>x.path));
if(newGuidesPublicRelease())for(const p of newGuidePaths)published.add(p);
const catalog=new Map<string,Entry>();
const categoryNames:Record<string,string>={skonhet:"Skönhet",halsa:"Hälsa",traning:"Träning",resa:"Resa"};
const incomplete=new Set(["/guider/julklapp-till-henne","/guider/julklappar-budget-mellan-premium"]);
const safePath=(href:string)=>!incomplete.has(href)&&published.has(href)&&/^\/(?:skonhet|halsa|traning|guider|sommar)(?:\/|$)/.test(href);
function add(href:string,title:string,kind:Entry["kind"],keywords:string,rank:number){
 if(!safePath(href)||typeof title!=="string"||!title.trim())return;
 catalog.set(href,{href,title:title.replace(/\s*\|\s*Elins val\s*$/i,""),kind,keywords:normalize(keywords+" "+href+" "+title),rank});
}
const lexical:Record<string,string>={harolja:"hårolja",harinpackning:"hårinpackning",varmeskydd:"värmeskydd",torrschampo:"torrschampo",luftfuktare:"luftfuktare",luftrenare:"luftrenare",kall:"kall",gjutjarn:"gjutjärn",skonhet:"skönhet",halsa:"hälsa",traning:"träning",cerave:"CeraVe",cetaphil:"Cetaphil",plattang:"plattång",harvard:"hårvård",flakt:"fläkt",lappmask:"läppmask",fuktkram:"fuktkräm",sovmask:"sovmask",sang:"säng"};
for(const x of sitemapEntries){
 if(!safePath(x.path))continue;const slug=x.path.split("/").at(-1)??"";const title=slug.split("-").map(s=>lexical[s]??s).join(" ");
 add(x.path,title.slice(0,1).toUpperCase()+title.slice(1),x.path.split("/").length===2?"Kategori":"Guide",slug,2);
}
for(const p of products){const href=getProductPageHref(p);add(href,p.title,"Produkt",p.brand+" "+p.slug+" "+p.title,5);}
for(const g of waveGuides)add(g.href,g.title,"Guide",g.title+" "+g.productSlugs.join(" "),7);
for(const g of partnerData){if(!g.held&&g.publicationStatus!=="held_no_demand_signal")add(g.path,g.title,"Guide",g.title+" "+(g.targetQuery??""),8);}
const explicit=[
 ["/skonhet/harolja","Hårolja – jämför produkter","hårolja hår olja"],
 ["/skonhet/harinpackning-eller-harolja","Hårinpackning eller hårolja?","hårolja hårinpackning"],
 ["/skonhet/harolja-eller-varmeskydd","Hårolja med värmeskydd eller separat spray?","hårolja värmeskydd"],
 ["/skonhet/leave-in-eller-harolja","Leave-in eller hårolja?","hårolja leave in"],
 ["/skonhet/cerave-eller-cetaphil","CeraVe eller Cetaphil – torr eller känslig hud?","cerave cetaphil rengöring"],
 ["/skonhet/cerave-rengoring","CeraVe rengöring","cerave rengöring"],
 ["/skonhet/retinolserum/cerave-retinol","CeraVe retinolserum","cerave retinol"],
 ["/guider/julklapp-till-henne","Julklapp till henne – presentidéer","present mamma mor henne julklapp"],
 ["/halsa/nothing-ear-3a-eller-cmf-buds-2","Nothing Ear (3a) eller CMF Buds 2?","hörlurar trådlösa hörlurar öronsnäckor earbuds cmf buds nothing ear anc"],
 ["/halsa/luftfuktare-eller-luftrenare","Luftfuktare eller luftrenare?","luftfuktare luftrenare inomhusluft"],
 ["/guider/kettlebell-mjuk-vs-gjutjarn","Mjuk kettlebell eller gjutjärn?","kettlebell träning golv"],
] as const;
for(const [href,title,words] of explicit)add(href,title,"Guide",words,10);
for(const c of productCategories){const name=categoryNames[c.slug];if(name)add(c.slug==="resa"?"/sommar/resa":"/"+c.slug,name,"Kategori",name,6);}
const decisionKeywords:Record<string,string>={"/guider/minneskort-nintendo-switch-2":"nintendo switch 2 minneskort microsd express lagring","/guider/nyckelfinnare-iphone-android":"airtag smarttag2 nyckelfinnare iphone android galaxy find hub bluetooth","/guider/ysl-libre-refill":"ysl yves saint laurent libre parfym refill intense påfyllning eau de parfum","/guider/maria-nila-colour-refresh-fargval":"maria nila colour color refresh färgbomb färginpackning cacao cool cream hårfärg","/guider/mesh-wifi-hemma":"mesh wifi router accesspunkt nätverk täckning deco x50","/guider/ps5-ssd-kompatibilitet":"ps5 playstation 5 ssd m2 lagring minne heatsink","/guider/bluetooth-horlurar-till-tv":"bluetooth hörlurar tv optisk aux rca sändare"};
if(newGuidesPublicRelease())for(const g of newGuideLinks)add(g.href,g.title,"Guide",g.description+" "+(decisionKeywords[g.href]??""),9);
export function searchLegacy(raw:unknown){
 if(typeof raw!=="string"||raw.length>300||/[<>\u0000-\u001f]/.test(raw))return{state:"invalid",results:[],total:0};
 const q=normalize(raw);if(!q)return{state:"empty",results:[],total:0};
 const terms=q.split(" ").filter(t=>t.length>=2&&!termsToSkip.has(t));if(!terms.length||terms.length>12)return{state:"none",results:[],total:0};
 const matches=[...catalog.values()].filter(e=>terms.every(t=>e.keywords.split(" ").some(word=>word===t||word.startsWith(t))));
 matches.sort((a,b)=>{const aExact=normalize(a.title).includes(q)?20:0,bExact=normalize(b.title).includes(q)?20:0;return (b.rank+bExact)-(a.rank+aExact)||a.title.localeCompare(b.title,"sv")||a.href.localeCompare(b.href);});
 return{state:matches.length?"matches":"none",total:matches.length,results:matches.slice(0,48).map(({href,title,kind})=>({href,title,kind}))};
}
export function legacyCatalogSize(){return catalog.size}