declare const engine: { search(query:string): {type:string; reason:string; prefill:Record<string,string>; matches:{id:string;title:string;detail:string}[]} };
export = engine;