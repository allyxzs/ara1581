
import {readFileSync} from "node:fs";
import {analyze,demoInput,DISCLAIMER} from "./core.ts";import {chartSvg} from "./grafico.ts";import {serve} from "./servidor.ts";
const args=process.argv.slice(2);let lang="en";const rest:string[]=[];
for(let i=0;i<args.length;i++){if(args[i]==="--lang"&&args[i+1]){lang=args[++i];}else rest.push(args[i]);}
const cmd=rest[0]||"demo";
try{
 if(cmd==="--version"||cmd==="version")console.log("ara1581 1.0.0");
 else if(cmd==="demo"){const r=analyze(demoInput());console.log("ARA 1581 — Telecom Complaint Builder (demo, 2026-12-18)");r.lines.forEach(l=>console.log(l));console.log(DISCLAIMER[lang as keyof typeof DISCLAIMER]||DISCLAIMER.en);}
 else if(cmd==="build"){if(!rest[1])throw new Error("usage: ara1581 build exemplo/complaint.json");console.log(JSON.stringify(analyze(JSON.parse(readFileSync(rest[1],"utf8"))),null,1));}
 else if(cmd==="grafico")process.stdout.write(chartSvg(analyze(demoInput())));
 else if(cmd==="serve")serve();
 else throw new Error(`unknown command ${cmd} (demo, build, grafico, serve, --version)`);
}catch(e){console.error("error:",(e as Error).message);process.exit(1);}
