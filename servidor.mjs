import http from 'node:http';
import { readFile } from 'node:fs/promises';
const token = process.env.TELEGRAM_BOT_TOKEN;
const chat = process.env.TELEGRAM_CHAT_ID;
const files = {'/':'index.html','/index.html':'index.html','/shop.js':'shop.js','/instrucciones.js':'instrucciones.js','/apartados.js':'apartados.js'};
const recent = new Map();
const valid = (v,n) => typeof v === 'string' && v.length <= n;
function message(d) {
  const keys = ['recipient','postal','state','city','district','street'];
  if (!/^ES-[A-F0-9]{10}$/.test(d.ref) || !valid(d.products,2000) || !valid(d.total,200) ||
      !keys.every(k => valid(d.destination?.[k],150) && d.destination[k].trim()) ||
      !Array.isArray(d.answers) || d.answers.length !== 5 ||
      !d.answers.every(a => Array.isArray(a) && valid(a[0],70) && valid(a[1],300))) throw Error();
  return ['ElectroShop · ' + d.ref, 'Productos: ' + d.products,d.total,
    'Entrega: ' + keys.map(k => d.destination[k]).join(', '),
    ...d.answers.map(([name,answer]) => name + ': ' + (answer || 'Sin indicaciones')),
    'Pago pendiente'].join('\n');
}
http.createServer(async (req,res) => {
  const path = req.url.split('?')[0];
  const json = (code,data) => { res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'}); res.end(JSON.stringify(data)); };
  if (req.method === 'GET' && path === '/api/estado') return json(200,{telegram:Boolean(token && chat)});
  if (req.method === 'POST' && path === '/api/instrucciones') {
    if (!token || !chat) return json(503,{sent:false});
    let d, msg;
    try {
      let chunks = [], bytes = 0;
      for await (const chunk of req) {
        bytes += chunk.length;
        if (bytes > 16384) return json(413,{sent:false});
        chunks.push(chunk);
      }
      d = JSON.parse(Buffer.concat(chunks).toString());
      msg = message(d);
    } catch { return json(400,{sent:false}); }
    if (recent.has(d.ref)) return recent.get(d.ref) ? json(200,{sent:true}) : json(409,{sent:false});
    recent.set(d.ref,false);
    try {
      const r = await fetch('https://api.telegram.org/bot' + token + '/sendMessage',{
        method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(12000),
        body:JSON.stringify({chat_id:chat,text:msg.length > 4096 ? msg.replace(d.products,d.products.slice(0,300)+'…') : msg})
      });
      if (!r.ok || !(await r.json()).ok) throw Error();
      recent.set(d.ref,true);
      setTimeout(() => recent.delete(d.ref),86400000).unref();
      return json(200,{sent:true});
    } catch { recent.delete(d.ref); return json(502,{sent:false}); }
  }
  const file = files[path] || (/^\/assets\/[a-z0-9-]+\.webp$/.test(path) && path.slice(1));
  if (req.method !== 'GET' || typeof file !== 'string') return json(404,{});
  try {
    const data = await readFile(new URL(file,import.meta.url));
    res.writeHead(200,{'Content-Type':file.endsWith('.js')?'text/javascript':file.endsWith('.webp')?'image/webp':'text/html; charset=utf-8'});
    res.end(data);
  } catch { json(404,{}); }
}).listen(Number(process.env.PORT || 3000));
