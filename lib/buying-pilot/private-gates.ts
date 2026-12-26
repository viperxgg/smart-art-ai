// Private preview and explicit public release are disjoint. Both default off.
export const publicRelease=()=>process.env.ELINS_PUBLIC_RELEASE==="1";
export const privatePilot=()=>!publicRelease()&&process.env.ELINS_PRIVATE_PILOT==="1"&&!process.env.VERCEL;
export const pilotExperience=()=>publicRelease()||privatePilot();
export const publicGuidePaths=["/guider/usb-c-till-hdmi","/guider/k18-storleksval","/guider/gamingheadset"] as const;
export const guideEnabled=(p:string)=>privatePilot()||(publicRelease()&&(publicGuidePaths as readonly string[]).includes(p));

// Release of reviewed new guides uses the established public-release flag.
export const newGuidePaths=["/guider/mesh-wifi-hemma","/guider/ps5-ssd-kompatibilitet","/guider/bluetooth-horlurar-till-tv"] as const;
export const newGuidesPublicRelease=()=>publicRelease();
export const newGuidesEnabled=()=>privatePilot()||newGuidesPublicRelease();
