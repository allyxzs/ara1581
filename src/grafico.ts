
export function chartSvg(result:{metrics:{label:string;value:number}[]}):string{
 const max=Math.max(1,...result.metrics.map(m=>m.value));
 const bars=result.metrics.map((m,i)=>{const y=80+i*64,w=m.value/max*430;
  return `<text x="28" y="${y+20}" font-family="sans-serif" font-size="15" fill="#b9c4d6">${m.label}</text><rect x="190" y="${y}" width="${w.toFixed(1)}" height="30" rx="8" fill="#818cf8"/><text x="${(200+w).toFixed(1)}" y="${y+20}" font-family="sans-serif" font-size="16" fill="#fff">${m.value}</text>`;}).join("");
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 360"><rect width="720" height="360" fill="#0b0f17"/><text x="28" y="42" font-family="sans-serif" font-size="24" fill="#fff">ARA 1581 — Telecom Complaint Builder</text>${bars}</svg>\n`;
}
