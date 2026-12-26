import {notFound} from "next/navigation";
import {AdditionalGuide} from "@/components/deals/AdditionalDeal";
import {additionalDeals,additionalEnabled,additionalPublic} from "@/lib/deals/additional";
import {createSeoMetadata} from "@/lib/metadata";
import {siteConfig} from "@/lib/site";
export const dynamic="force-dynamic";
const d=additionalDeals[1];
export function generateMetadata(){return createSeoMetadata({title:d.name+" – passar den ditt behov? | Elins val",description:d.reason,url:siteConfig.url+d.route,type:"website",robots:additionalPublic()?{index:true,follow:true}:{index:false,follow:false}})}
export default function Page(){if(!additionalEnabled())notFound();return <AdditionalGuide d={d}/>}
