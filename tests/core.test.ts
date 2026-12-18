
import {test} from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";
import {analyze,demoInput} from "../src/core.ts";import {page} from "../src/pagina.ts";import {route} from "../src/servidor.ts";import {chartSvg} from "../src/grafico.ts";
test("demo numbers",()=>{const r=analyze(demoInput());assert.equal(r.ratioPct,32);assert.equal(r.shortfallMbps,204);assert.equal(r.estimatedCredit,43.77);});
test("credit split",()=>{const r=analyze(demoInput());assert.equal(r.outageCredit,3);assert.equal(r.speedCredit,40.77);});
test("full speed no credit",()=>{const r=analyze({...demoInput(),measuredMbps:300,outageHours:0});assert.equal(r.estimatedCredit,0);});
test("credit capped at bill",()=>{const r=analyze({...demoInput(),measuredMbps:0,outageHours:720});assert.equal(r.estimatedCredit,119.9);});
test("letter carries facts",()=>{const r=analyze(demoInput());assert.match(r.letter,/Fibra Fictícia/);assert.match(r.letter,/2026-000123/);assert.match(r.letter,/43\.77/);});
test("invalid input",()=>{assert.throws(()=>analyze({...demoInput(),contractedMbps:0}));assert.throws(()=>analyze({...demoInput(),provider:""}));});
test("health route",()=>{const r=route("GET","/api/health","");assert.equal(r.status,200);assert.match(r.body,/ara1581/);});
test("post route and bad input",()=>{assert.equal(route("POST","/api/build",JSON.stringify(demoInput())).status,200);assert.equal(route("POST","/api/build","{}").status,400);});
test("chart",()=>{assert.match(chartSvg(analyze(demoInput())),/#818cf8/);});
test("i18n keys equal and selector",()=>{const p=page();const seg=(a:string,b?:string)=>p.slice(p.indexOf(a),b?p.indexOf(b):undefined);
 const keys=(s:string)=>new Set([...s.matchAll(/"(\w+)":/g)].map(m=>m[1]).filter(k=>!["en","pt","es"].includes(k)));
 const en=keys(seg('"en": {','"pt": {')),pt=keys(seg('"pt": {','"es": {')),es=keys(seg('"es": {','};const DEMO'));
 assert.deepEqual([...en].sort(),[...pt].sort());assert.deepEqual([...en].sort(),[...es].sort());
 for(const s of ["data-lang","localStorage","ara1581-lang","not legal advice"])assert.ok(p.includes(s),s);});
test("readmes link each other",()=>{for(const f of ["README.md","README.pt-BR.md","README.es.md"]){const s=readFileSync(f,"utf8");assert.ok(s.includes("README.pt-BR.md")&&s.includes("README.es.md")&&s.includes("demo.gif"),f);}});
