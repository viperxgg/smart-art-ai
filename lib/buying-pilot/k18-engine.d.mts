import type {UsbDecision} from "./usb-engine.mjs";
export type K18Result=UsbDecision&{rows?:string[][]};
export function kDecision(purpose:string,p15:string,p50:string,budget?:string):K18Result;