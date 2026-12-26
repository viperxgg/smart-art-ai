import {notFound} from "next/navigation";
import {newGuidesEnabled,newGuidesPublicRelease} from "@/lib/buying-pilot/private-gates";
import {siteConfig} from "@/lib/site";
import {newGuide} from "@/lib/buying-pilot/new-guides";
import {NewGuidePage} from "../_components/buying-pilot/NewGuidePage";
const copy=newGuide("maria-nila-colour-refresh-fargval");
export const dynamic="force-dynamic";
export function generateMetadata(){return {title:copy.title,description:copy.meta,robots:newGuidesPublicRelease()?{index:true,follow:true}:{index:false,follow:false},alternates:newGuidesPublicRelease()?{canonical:siteConfig.url+copy.path}:undefined};}
export default function Page(){if(!newGuidesEnabled())notFound();return <NewGuidePage copy={copy} publicMode={newGuidesPublicRelease()}/>;}
