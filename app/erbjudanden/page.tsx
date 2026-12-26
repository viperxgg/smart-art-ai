import { notFound } from "next/navigation";
import { DealsShowcase } from "@/components/deals/DealsShowcase";
import { dealsMode } from "@/lib/deals/release";
import { createSeoMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
export const dynamic="force-dynamic";
export function generateMetadata(){const isPublic=dealsMode()==="public";return createSeoMetadata({title:"Produktval värda en titt | Elins val",description:"Källgranskade produktval. Se vem produkten passar, viktiga begränsningar och kontrollera aktuellt pris hos butiken.",url:siteConfig.url+"/erbjudanden",type:"website",robots:isPublic?{index:true,follow:true}:{index:false,follow:false}})}
export default function Page(){if(dealsMode()==="off")notFound();return <main id="content" tabIndex={-1} style={{padding:"0 max(15px,2vw)",background:"#f9f6ef",minHeight:"64vh"}}><DealsShowcase/></main>}
