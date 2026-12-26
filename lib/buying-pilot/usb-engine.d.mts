export type UsbDecision = {status:"error"|"stop"|"wait"|"possible"; title:string; why:string; alt?:string; caveat?:string};
export function usbDecision(device:string,port:string,display:string,use:string,budget?:string):UsbDecision;
export function parseOre(value:string):number|null;