const verifiedModels=new Set(["iphone15","iphone16","iphone17","iphone18pro","iphoneduo"]);
export function canShowKjellPreview(fields,result){
 if(!fields||!result||result.status!=="possible"||result.title!=="Möjligt alternativ: Plexgear 65795.")return false;
 if(fields.display!=="hdmi"||!["normal","4k"].includes(fields.use)||!["yes","unknown"].includes(fields.port))return false;
 return verifiedModels.has(fields.device)||(fields.device==="pc"&&fields.port==="yes");
}