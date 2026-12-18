
import {createServer} from "node:http";
import {analyze,demoInput} from "./core.ts";import {page} from "./pagina.ts";
export function route(method:string,url:string,body:string):{status:number;type:string;body:string}{
 const json=(status:number,v:unknown)=>({status,type:"application/json",body:JSON.stringify(v)});
 if(url==="/"&&method==="GET")return {status:200,type:"text/html; charset=utf-8",body:page()};
 if(url==="/api/health")return json(200,{ok:true,agente:"ara1581",porta:15810});
 if(url==="/api/demo")return json(200,analyze(demoInput()));
 if(url==="/api/build"){
   if(method!=="POST")return json(405,{error:"POST only"});
   try{return json(200,analyze(JSON.parse(body)));}catch(e){return json(400,{error:String((e as Error).message||e)});}
 }
 return json(404,{error:"not found"});
}
export function serve():void{
 createServer((req,res)=>{let body="";req.on("data",c=>body+=c);req.on("end",()=>{
  const r=route(req.method||"GET",(req.url||"/").split("?")[0],body);
  res.writeHead(r.status,{"Content-Type":r.type});res.end(r.body);});})
 .listen(15810,"127.0.0.1",()=>console.log("http://127.0.0.1:15810"));
}
