"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import type {ReactNode} from "react";
import styles from "./home.module.css";
const excluded=/^\/(?:admin|preview)(?:\/|$)/;
function usePilot(enabled:boolean){const pathname=usePathname();return {pathname,active:enabled&&!excluded.test(pathname)}}
export function PilotHeader({enabled,children,publicMode=false,dealsEnabled=false}:{enabled:boolean;children:ReactNode;publicMode?:boolean;dealsEnabled?:boolean}){const {pathname,active}=usePilot(enabled);if(!active)return children;return <header className={styles.frame}><div className={styles.header}><Link href="/" className={styles.brand}>Elins val</Link><nav aria-label="Huvudnavigering" className={styles.headnav}>{(publicMode?[...(dealsEnabled?[["/erbjudanden","Erbjudanden"]]:[]),["/sok","Sök"],["/guider","Jämför"],["/kategorier","Kategorier"],["/sparat","Sparat"]]:[["/sok","Sök"],["/guider","Jämför"],["/fyndjakten","Fyndjakten"],["/mina-val","Mina val"]]).map(([href,name])=><Link key={href} href={href} aria-current={pathname===href||href==="/guider"&&pathname.startsWith("/guider/")||href==="/mina-val"&&pathname==="/sparat"?"page":undefined}>{name}</Link>)}</nav></div></header>}
export function PilotBottom({enabled,children}:{enabled:boolean;children:ReactNode}){return usePilot(enabled).active?null:children}
export function PilotFooter({enabled,children}:{enabled:boolean;children:ReactNode}){if(!usePilot(enabled).active)return children;return <><div className={styles.foot}><div><span>Elins val · Källgranskade köpguider</span><nav aria-label="Utforska webbplatsen"><Link href="/elins-val">Elins produktval</Link>{" · "}<Link href="/kategorier">Kategorier</Link>{" · "}<Link href="/skonhet">Skönhet</Link>{" · "}<Link href="/halsa">Hälsa</Link>{" · "}<Link href="/traning">Träning</Link>{" · "}<Link href="/integritetspolicy">Integritetspolicy</Link></nav></div></div>{children}</>}
