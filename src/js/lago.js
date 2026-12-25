// Datos de una cafetera inventada y un motor de SQL pequeño, solo de lectura.
(g => {
const REG=['North','Central','West','South'], PRO=['Espresso beans','Filter blend','Cold brew','Capsules','Decaf'], CAN=['Stores','Online','Wholesale'], MES=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
let sem=20260; const az=()=>{sem=(sem*1664525+1013904223)%4294967296;return sem/4294967296};
const FILAS=[];
MES.forEach((m,i)=>REG.forEach((r,a)=>PRO.forEach((p,b)=>CAN.forEach((c,d)=>{
  const base=[1.25,1.5,.95,.7][a]*[1.3,1.1,.8,1.0,.45][b]*[1,.55+i*.05,.8][d];
  const est=b===2?1+.75*Math.sin((i-1.5)/12*2*Math.PI):1+.18*Math.cos(i/12*2*Math.PI);
  const units=Math.round(210*base*est*(.88+az()*.24)), precio=[14,11,9,12,13][b]*[1,1.04,.78][d];
  const revenue=Math.round(units*precio); FILAS.push({month:m,region:r,product:p,channel:c,units,revenue,margin:Math.round(revenue*([.42,.36,.48,.31,.34][b]-[0,.05,.09][d]+az()*.03))});
}))));
const COL=['month','region','product','channel','units','revenue','margin'], NUM=['units','revenue','margin'];
const ROLES={
 director:{n:'Director',d:'Sees every row and column.'},
 north:{n:'North manager',d:"Row rule: only region = 'North'.",f:r=>r.region==='North'},
 supply:{n:'Supply analyst',d:'Column rule: revenue and margin are hidden.',no:['revenue','margin']}};
class Err extends Error{}
function sql(q, rol) {
  const R=ROLES[rol], t=q.replace(/--.*$/gm,'').replace(/;\s*$/,'').replace(/\s+/g,' ').trim();
  if(/\b(insert|update|delete|drop|alter|create|grant|truncate|merge)\b/i.test(t)) throw new Err('This agent can only read. Nothing was changed.');
  const m=t.match(/^select (.+?) from (\w+)(?: where (.+?))?(?: group by (.+?))?(?: order by (.+?))?(?: limit (\d+))?$/i);
  if(!m) throw new Err('I can run: SELECT … FROM sales WHERE … GROUP BY … ORDER BY … LIMIT …');
  if(m[2].toLowerCase()!=='sales') throw new Err('There is only one table here: sales.');
  const ver=c=>{c=c.trim().toLowerCase(); if(!COL.includes(c)) throw new Err(`There is no column “${c.slice(0,40)}”. Try: ${COL.join(', ')}.`); if(R.no&&R.no.includes(c)) throw new Err(`Your role can't see ${c}. The rule lives in the data, so changing the SQL doesn't help.`); return c;};
  const sel=(m[1].trim()==='*'?COL.filter(c=>!(R.no||[]).includes(c)).join(','):m[1]).split(',').map(x=>{x=x.trim(); const al=x.match(/^(.+?) as (\w+)$/i), e=al?al[1].trim():x, f=e.match(/^(sum|avg|min|max|count)\s*\(\s*(\*|\w+)\s*\)$/i);
    if(f){const fn=f[1].toLowerCase(), c=f[2]==='*'?'*':ver(f[2]); if(c==='*'&&fn!=='count')throw new Err('Only COUNT can use *.'); if(c!=='*'&&!NUM.includes(c)&&fn!=='count')throw new Err(`${fn.toUpperCase()} needs a number: ${NUM.join(', ')}.`); return{fn,c,n:al?al[2]:fn+'_'+(c==='*'?'rows':c)};}
    const c=ver(e); return{c,n:al?al[2]:c};});
  const con=(m[3]||'').split(/ and /i).filter(Boolean).map(x=>{let k=x.trim().match(/^(\w+) in \((.+)\)$/i); if(k){const v=k[2].split(',').map(s=>s.trim().replace(/^'|'$/g,'').toLowerCase()),c=ver(k[1]);return r=>v.includes(String(r[c]).toLowerCase());}
    k=x.trim().match(/^(\w+)\s*(=|!=|<>|>=|<=|>|<)\s*(?:'([^']*)'|(-?[\d.]+))$/); if(!k)throw new Err(`I can't read this condition: ${x.trim().slice(0,60)}`); const c=ver(k[1]),v=k[3]!==undefined?k[3].toLowerCase():+k[4],o=k[2];
    return r=>{const a=typeof v==='number'?r[c]:String(r[c]).toLowerCase();return o==='='?a===v:o==='!='||o==='<>'?a!==v:o==='>'?a>v:o==='<'?a<v:o==='>='?a>=v:a<=v};});
  const perm=R.f?FILAS.filter(R.f):FILAS, d=perm.filter(r=>con.every(f=>f(r))), gr=(m[4]||'').split(',').filter(Boolean).map(ver), hay=sel.some(s=>s.fn);
  let out;
  if(hay||gr.length){ for(const s of sel)if(!s.fn&&!gr.includes(s.c))throw new Err(`Add ${s.c} to GROUP BY.`);
    const G=new Map(); if(!gr.length)G.set('',[]); for(const r of d){const k=gr.map(c=>r[c]).join('|');G.has(k)?G.get(k).push(r):G.set(k,[r]);}
    out=[...G.values()].map(v=>Object.fromEntries(sel.map(s=>{if(!s.fn)return[s.n,v[0][s.c]];const a=s.c==='*'?v:v.map(r=>r[s.c]);const S=()=>a.reduce((x,y)=>x+y,0);return[s.n,s.fn==='count'?a.length:!a.length?null:s.fn==='sum'?S():s.fn==='avg'?Math.round(S()/a.length*10)/10:s.fn==='min'?a.reduce((x,y)=>x<y?x:y):a.reduce((x,y)=>x>y?x:y)];})));
  } else out=d.map(r=>Object.fromEntries(sel.map(s=>[s.n,r[s.c]])));
  if(m[5])for(const o of m[5].split(',').reverse()){const k=o.trim().match(/^(\w+)(?: (asc|desc))?$/i);if(!k)throw new Err("I can't read ORDER BY.");const c=sel.find(s=>s.n.toLowerCase()===k[1].toLowerCase()||(!s.fn&&s.c===k[1].toLowerCase()));if(!c)throw new Err(`Add ${k[1]} to SELECT to sort by it.`);const s=/desc/i.test(k[2]||'')?-1:1;const v=r=>c.c==='month'&&!c.fn?MES.indexOf(r[c.n]):r[c.n];out.sort((a,b)=>(v(a)>v(b)?1:v(a)<v(b)?-1:0)*s);}
  if(m[6])out=out.slice(0,+m[6]);
  return{filas:out,sel,leidas:perm.length,total:FILAS.length};
}
function aSQL(txt){
  const n=' '+txt.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ')+' ', h=r=>r.test(n);
  const met=h(/margin|profit|margen|ganancia|utilidad/)?'margin':h(/units|unidades|volume|how many|cuantas|cuantos/)?'units':h(/sale|sell|sold|revenue|venta|vend|ingreso|money|best|top|worst|grow|trend|month|region|product|channel/)?'revenue':null;
  const w=[], val=(c,L,ex)=>{const v=L.filter((x,i)=>n.includes(' '+x.toLowerCase()+' ')||(ex[i]&&ex[i].test(n)));if(v.length)w.push(v.length>1?`${c} IN (${v.map(x=>`'${x}'`).join(', ')})`:`${c} = '${v[0]}'`);return v.length;};
  const nr=val('region',REG,[/ norte /,/ centro /,/ oeste | occidente /,/ sur /]), np=val('product',PRO,[/ espresso /,/ filter /,/ cold ?brew /,/ capsul\w* /,/ decaf\w* | descafeinado /]), nc=val('channel',CAN,[/ stores? (sales|channel) | tiendas? /,/ online | en linea /,/ wholesale | mayoreo /]);
  const LE='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' '), LM=['january','february','march','april','may','june','july','august','september','october','november','december'], ms=MES.filter((x,i)=>n.includes(' '+LM[i]+' ')||n.includes(' '+LE[i]+' ')||(i!==4&&n.includes(' '+x.toLowerCase()+' '))), qt=n.match(/ (?:q([1-4])|(first|second|third|fourth|last) quarter|(primer|segundo|tercer|cuarto|ultimo) trimestre) /);
  const mq=qt?MES.slice((qt[1]?+qt[1]-1:{first:0,second:1,third:2,fourth:3,last:3,primer:0,segundo:1,tercer:2,cuarto:3,ultimo:3}[qt[2]||qt[3]])*3).slice(0,3):ms; if(mq.length)w.push(mq.length>1?`month IN (${mq.map(x=>`'${x}'`).join(', ')})`:`month = '${mq[0]}'`);
  if(!met&&!w.length)return null;
  const M=met||'revenue'; let dim=h(/month|trend|over time|mes |mensual|evoluc|season|when/)?'month':h(/product|producto|item|coffee sells|cafe/)?'product':h(/region|regiones|where|donde|area|zona/)?'region':h(/channel|canal/)?'channel':null;
  if(!dim)dim=nc>1?'channel':np>1?'product':nr>1?'region':h(/total|how much|how many|cuant[oa]/)?null:np?'month':'product';
  const as=h(/worst|lowest|least|fewest|peor|menos|menor/), top=(n.match(/ (?:top|best|worst|lowest) (\d+) /)||[])[1]||(h(/ (which|what|cual|que) (\w+ )?(region|product|channel|month|producto|canal|mes) /)&&0);
  return`SELECT ${dim?dim+', ':''}SUM(${M}) AS ${M}\nFROM sales${w.length?'\nWHERE '+w.join(' AND '):''}${dim?`\nGROUP BY ${dim}\nORDER BY ${dim==='month'&&!top&&!h(/best month|worst month|which month/)?'month':M+(as?' ASC':' DESC')}`:''}${top?'\nLIMIT '+top:''}`;
}
g.LAGO={sql,aSQL,ROLES,MES,REG,PRO,CAN,Err,EJ:['Which product sells the most?','Cold brew sales by month','Compare online and stores in Q4','Margin by region','Which region has the lowest sales?']};
})(globalThis);
