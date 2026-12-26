/* Pure validation. No file paths, secrets, tracking links, or merchant requests.
 * Only exact authorized private source and literal eligibility flags are accepted. */
export const TTL_MS=120*60*1000;
const unavailable=()=>({state:"unavailable"});
const expectedKeys=new Set(["schema","mode","state","reason","checked_at_utc","product","source","currency","price_ore","availability","shipping_ore","checkout_total_ore","shipping_verified","image_fetched","affiliate_clicked","source_updated_utc","expires_utc","private_preview_eligible","price_display_authorized","website_write_authorized","publication_authorized","receipt_id","source_count","checkout_notice_sv","preview_label_sv"]);
function timestamp(s){
 if(typeof s!=="string")return null;
 const m=s.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,6}))?(Z|[+-]\d{2}:\d{2})$/);
 if(!m)return null;
 const [year,month,day,hour,minute,second]=m.slice(1,7).map(Number);
 if(year<2000||month<1||month>12||day<1||day>new Date(Date.UTC(year,month,0)).getUTCDate()||hour>23||minute>59||second>59)return null;
 const off=m[8]; if(off!=="Z"){const h=Number(off.slice(1,3)),min=Number(off.slice(4,6));if(h>14||min>59||(h===14&&min!==0))return null;}
 const ms=Date.parse(s);return Number.isFinite(ms)?ms:null;
}
export function validateReceipt(x,now=Date.now()){
 if(!x||typeof x!=="object"||Array.isArray(x)||!Number.isFinite(now))return unavailable();
 if(Object.keys(x).length!==expectedKeys.size||Object.keys(x).some(k=>!expectedKeys.has(k)))return unavailable();
 if(x.schema!=="private-offer-staging-v001"||x.mode!=="REAL_PRIVATE"||x.state!=="VALIDATED_PRIVATE"||x.source!=="Adtraction Kjell approved channel Feed54"||x.currency!=="SEK"||x.availability!=="in_stock")return unavailable();
 if(!x.product||typeof x.product!=="object"||Array.isArray(x.product)||Object.keys(x.product).length!==2||x.product.sku!=="65795"||x.product.ean!=="7309860657953")return unavailable();
 if(x.private_preview_eligible!==true||["price_display_authorized","website_write_authorized","publication_authorized","shipping_verified","image_fetched","affiliate_clicked"].some(k=>x[k]!==false))return unavailable();
 if(x.shipping_ore!==null||x.checkout_total_ore!==null||!Number.isSafeInteger(x.price_ore)||x.price_ore<=0||x.price_ore>10000000||!Number.isSafeInteger(x.source_count)||x.source_count<=0||typeof x.receipt_id!=="string"||!/^\p{ASCII}{64}$/u.test(x.receipt_id)||!/^[a-f0-9]{64}$/i.test(x.receipt_id))return unavailable();
 const source=timestamp(x.source_updated_utc), checked=timestamp(x.checked_at_utc),expires=timestamp(x.expires_utc);
 if(source===null||checked===null||expires===null||source>checked||checked>now||now>=expires||expires-source!==TTL_MS)return unavailable();
 return{state:"fresh",price_ore:x.price_ore,currency:"SEK",availability:"in_stock",source_updated_utc:new Date(source).toISOString(),expires_utc:new Date(expires).toISOString()};
}
export function validPublicPrivateState(x,now=Date.now()){
 if(!x||typeof x!=="object"||Array.isArray(x)||x.state!=="fresh"||Object.keys(x).length!==6||!Number.isSafeInteger(x.price_ore)||x.price_ore<=0||x.price_ore>10000000||x.currency!=="SEK"||x.availability!=="in_stock")return false;
 const source=timestamp(x.source_updated_utc),expires=timestamp(x.expires_utc);
 return source!==null&&expires!==null&&source<=now&&now<expires&&expires-source===TTL_MS;
}