export type Unavailable={state:"unavailable"};
export type FreshPrivateOffer={state:"fresh";price_ore:number;currency:"SEK";availability:"in_stock";source_updated_utc:string;expires_utc:string};
export type PrivateOffer=Unavailable|FreshPrivateOffer;
export const TTL_MS:number;
export function validateReceipt(input:unknown,now?:number):PrivateOffer;
export function validPublicPrivateState(input:unknown,now?:number):input is FreshPrivateOffer;