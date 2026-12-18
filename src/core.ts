
export const DISCLAIMER = {en:"General information and planning only — not legal advice. Rules vary by place and change over time; verify with official bodies and seek a qualified lawyer or public defender for your case.",pt:"Informação geral e planejamento apenas — não é aconselhamento jurídico. As regras variam por local e mudam com o tempo; verifique junto a órgãos oficiais e procure um advogado qualificado ou a defensoria pública para o seu caso.",es:"Solo información general y planificación — no es asesoramiento legal. Las reglas varían según el lugar y cambian con el tiempo; verifica con organismos oficiales y busca un abogado calificado o la defensoría pública para tu caso."};
export interface Input {provider:string;issue:string;contractedMbps:number;measuredMbps:number;outageHours:number;monthlyBill:number;referenceDate:string;protocol?:string}
const r2=(x:number)=>Math.round(x*100)/100;
export function analyze(input:Input){
  if(!input.provider) throw new Error("provider is required");
  if(input.contractedMbps<=0||input.measuredMbps<0||input.outageHours<0||input.monthlyBill<0) throw new Error("speeds, outageHours and monthlyBill must be non-negative, contractedMbps positive");
  const ratio=input.measuredMbps/input.contractedMbps;
  const ratioPct=r2(ratio*100), shortfallMbps=r2(input.contractedMbps-input.measuredMbps);
  const outageCredit=r2(input.monthlyBill*Math.min(input.outageHours,720)/720);
  const speedCredit=r2(input.monthlyBill*0.5*Math.max(0,1-ratio));
  const estimatedCredit=r2(Math.min(input.monthlyBill,outageCredit+speedCredit));
  const letter=[
    `To ${input.provider} — complaint (${input.referenceDate})${input.protocol?`, protocol ${input.protocol}`:""}`,
    `Issue: ${input.issue}. Contracted ${input.contractedMbps} Mbps, measured ${input.measuredMbps} Mbps (${ratioPct}% of contracted).`,
    `Service was unavailable for about ${input.outageHours} hours in the period. Monthly bill: ${input.monthlyBill.toFixed(2)}.`,
    `I request: (1) technical repair with a deadline, (2) a proportional credit estimated at ${estimatedCredit.toFixed(2)} (outage ${outageCredit.toFixed(2)} + speed shortfall ${speedCredit.toFixed(2)}), (3) a written answer with a new protocol number.`,
    "Please confirm receipt. I keep speed-test screenshots, dates and bills as evidence."].join("\n");
  const checklist=["Save dated speed tests (wired, different times of day)","Keep bills and the contract with the contracted speed",
    "Write down every protocol number and attendant name","Ask for repair deadline and credit in writing",
    "If unresolved, escalate to the telecom regulator and consumer-protection body in your country"];
  return {agent:"ara1581",provider:input.provider,ratioPct,shortfallMbps,outageCredit,speedCredit,estimatedCredit,letter,checklist,
    metrics:[{label:"speed % of contracted",value:ratioPct},{label:"estimated credit",value:estimatedCredit},{label:"outage hours",value:input.outageHours},{label:"shortfall Mbps",value:shortfallMbps}],
    lines:[`${input.provider}: measured ${input.measuredMbps} of ${input.contractedMbps} Mbps (${ratioPct}%) · outage ${input.outageHours}h`,
           `estimated proportional credit ${estimatedCredit.toFixed(2)} on a ${input.monthlyBill.toFixed(2)} bill`],
    disclaimer:DISCLAIMER.en};
}
export function demoInput():Input{return {provider:"Fibra Fictícia",issue:"slow speed and outages",contractedMbps:300,measuredMbps:96,outageHours:18,monthlyBill:119.9,referenceDate:"2026-12-18",protocol:"2026-000123"};}
