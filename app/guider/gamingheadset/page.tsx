import {guideEnabled,publicRelease} from "@/lib/buying-pilot/private-gates";
import {siteConfig} from "@/lib/site";
import {notFound} from "next/navigation";
import copy from "@/lib/buying-pilot/headset-content.json";
import pack from "@/lib/buying-pilot/headset-evidence.cjs";
import {GuideShell} from "../_components/buying-pilot/GuideShell";
import {HeadsetTool} from "./HeadsetTool";
export function generateMetadata(){return {title:copy.title,description:copy.meta,robots:publicRelease()?{index:true,follow:true}:{index:false,follow:false},alternates:publicRelease()?{canonical:`${siteConfig.url}/guider/gamingheadset`}:undefined}}
export const dynamic="force-dynamic";
export default function Page(){if(!guideEnabled("/guider/gamingheadset"))notFound();return <GuideShell publicMode={publicRelease()} copy={copy} evidence={<ul>{pack.products.map(p=><li key={p.id}><strong>{p.model} · {p.sku}</strong><p>{p.platforms.join(" / ")} · {p.connection==="wired"?"Kabel":"Trådlöst"}</p>{p.limitations.map(l=><p key={l}>{l}</p>)}{p.sources.map(s=><p key={s.url}><a href={s.url} rel="noreferrer">{s.fact}</a></p>)}</li>)}</ul>}><HeadsetTool publicMode={publicRelease()}/></GuideShell>}