type Source={url:string;fact:string};
type Product={id:string;model:string;sku:string;platforms:string[];connection:string;microphone:boolean;boom:boolean;verified:boolean;weightGrams?:number;sources:Source[];limitations:string[]};
type Input={need:string;platform:string;connection:string;use:string;mic:string;priority:string;budget:string;prices:Record<string,string>};
type Candidate={id:string;model:string;sku:string;price:number;reasons:string[];sources:Source[];limitations:string[]};
type Result={status:string;title:string;why:string;candidates:Candidate[];eligible?:{id:string;model:string;sku:string}[];alt?:string;caveat?:string;delta?:string;safeWhy?:string};
declare const engine:{decide(input:Input,pack:{products:Product[]}):Result;ore(value:unknown):number|null;fmt(value:number):string};
export=engine;