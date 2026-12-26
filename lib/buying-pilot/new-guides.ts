import data from "./new-guide-content.json";
export type Block={kind:"h2"|"p";text:string}|{kind:"ol"|"ul";items:string[]}|{kind:"table";headers:string[];rows:string[][]};
export type NewGuide={path:string;slug:string;title:string;meta:string;h1:string;lead:string;blocks:Block[];decisions:string[][];related?:{href:string;title:string}};
const guides=data as NewGuide[];
export function newGuide(slug:string):NewGuide{const guide=guides.find(g=>g.slug===slug);if(!guide)throw new Error("Unknown staged guide");return guide;}
export const newGuideLinks=guides.map(g=>({href:g.path,title:g.title,description:g.meta}));
