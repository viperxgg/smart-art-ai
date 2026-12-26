import {guideEnabled,publicRelease} from "@/lib/buying-pilot/private-gates";
import {siteConfig} from "@/lib/site";
import {notFound} from "next/navigation";
import copy from "@/lib/buying-pilot/k18-content.json";
import {GuideShell} from "../_components/buying-pilot/GuideShell";
import {K18Tool} from "./K18Tool";
export function generateMetadata(){return {title:copy.title,description:copy.meta,robots:publicRelease()?{index:true,follow:true}:{index:false,follow:false},alternates:publicRelease()?{canonical:`${siteConfig.url}/guider/k18-storleksval`}:undefined}}
export const dynamic="force-dynamic";
export default function Page(){if(!guideEnabled("/guider/k18-storleksval"))notFound();return <GuideShell publicMode={publicRelease()} copy={copy}><K18Tool publicMode={publicRelease()}/></GuideShell>}