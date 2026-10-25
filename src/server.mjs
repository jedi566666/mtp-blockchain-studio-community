// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Montpellier ECU
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import {ROOT,DATA,CHAIN,setup,acquireLock,atomic,backup,decodeSnapshot,checkpoint} from './storage.mjs';
process.chdir(ROOT);
process.env.HARDHAT_DISABLE_TELEMETRY='true';process.env.DO_NOT_TRACK='1';process.env.XDG_CACHE_HOME=path.join(ROOT,'temp');process.env.XDG_CONFIG_HOME=path.join(ROOT,'temp');process.env.TEMP=path.join(ROOT,'temp');process.env.TMP=process.env.TEMP;fs.mkdirSync(process.env.TEMP,{recursive:true});
const config=JSON.parse(fs.readFileSync(path.join(ROOT,'config.json'),'utf8').replace(/^\uFEFF/,''));
const PORT=Number(process.env.MTP_PORT||config.port);
if(config.chainId!==CHAIN||!Number.isInteger(PORT)||PORT<1024||PORT>65535||Object.keys(config).some(k=>!['port','chainId','label'].includes(k)))throw Error('Configuration non autorisée');
let engine,release,stopping=false,busy=false,ready=false;const token=crypto.randomBytes(32).toString('hex');const origin=`http://127.0.0.1:${PORT}`;
const server=http.createServer(handler);server.requestTimeout=10000;server.headersTimeout=10000;
function json(res,status,body){res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(body));}
function log(action,outcome){const file=path.join(DATA,'operations.jsonl');if(fs.existsSync(file)&&fs.statSync(file).size>1024*1024){fs.renameSync(file,path.join(DATA,'operations.previous.jsonl'));}fs.appendFileSync(file,JSON.stringify({at:new Date().toISOString(),action,outcome})+'\n');}
function authorized(req){const supplied=req.headers.authorization||'';const expected='Bearer '+token;return supplied.length===expected.length&&crypto.timingSafeEqual(Buffer.from(supplied),Buffer.from(expected));}
async function body(req){if(req.headers['content-type']!=='application/json')throw Error('JSON requis');let text='';for await(const chunk of req){text+=chunk;if(Buffer.byteLength(text)>8192)throw Error('Requête trop volumineuse');}return JSON.parse(text);}
async function handler(req,res){
 res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
 try{
  if(req.headers.host!==`127.0.0.1:${PORT}`)return json(res,403,{error:'Hôte interdit'});
  if(req.headers.origin&&req.headers.origin!==origin)return json(res,403,{error:'Origine interdite'});
  if(req.headers['sec-fetch-site']==='cross-site')return json(res,403,{error:'Origine interdite'});
  const files={'/':'index.html','/app.js':'app.js','/style.css':'style.css','/assets/logo-official.png':'assets/logo-official.png','/assets/logo-official.webp':'assets/logo-official.webp','/assets/favicon.png':'assets/favicon.png'};
  if(req.method==='GET'&&files[req.url]){res.setHeader('Content-Type',req.url.endsWith('.png')?'image/png':req.url.endsWith('.webp')?'image/webp':req.url.endsWith('.js')?'text/javascript':req.url.endsWith('.css')?'text/css':'text/html; charset=utf-8');res.setHeader('Cache-Control','no-store');return res.end(fs.readFileSync(path.join(ROOT,'dist',files[req.url])));}
  if(!authorized(req))return json(res,401,{error:'Accès local requis : utilisez Ouvrir.cmd.'});
  if(!ready||stopping)return json(res,503,{error:'Service indisponible'});
  if(busy)return json(res,409,{error:'Opération en cours, réessayez.'});
  if(req.method==='GET'){
   if(req.url.startsWith('/api/block?')){const n=new URL(req.url,origin).searchParams.get('number');if(!/^\d{1,10}$/.test(n))return json(res,400,{error:'Numéro de bloc invalide'});const height=Number(await engine.call('eth_blockNumber'));if(Number(n)>height)return json(res,404,{error:'Bloc introuvable'});return json(res,200,await engine.call('eth_getBlockByNumber',['0x'+Number(n).toString(16),true]));}
   if(req.url.startsWith('/api/history?')){const q=(new URL(req.url,origin).searchParams.get('query')||'').toLowerCase();if(q.length>130)return json(res,400,{error:'Recherche trop longue'});const all=engine.saved.transactions.map(({raw,contract,...t})=>t).reverse();const found=all.filter(t=>[t.hash,t.from,t.to,t.kind,t.symbol,t.receipt?Number(t.receipt.blockNumber):''].some(v=>String(v||'').toLowerCase().includes(q)));return json(res,200,{total:all.length,matched:found.length,items:found.slice(0,100)});}
   if(req.url==='/api/state')return json(res,200,await engine.snapshot());
   if(req.url==='/api/admin')return json(res,200,{port:PORT,chainId:CHAIN,engine:'Hardhat 3.21.0 / EDR',rpc:'Interne au processus ; passerelle /rpc en lecture seule authentifiée',version:'3.1 RC Community',backupDetails:fs.readdirSync(path.join(DATA,'backups')).filter(n=>/^backup-\d+\.json$/.test(n)).map(name=>({name,createdAt:new Date(Number(name.slice(7,-5))).toISOString(),bytes:fs.statSync(path.join(DATA,'backups',name)).size})).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)),dataDir:DATA,backups:fs.readdirSync(path.join(DATA,'backups')).filter(n=>/^backup-\d+\.json$/.test(n)),log:fs.existsSync(path.join(DATA,'operations.jsonl'))?fs.readFileSync(path.join(DATA,'operations.jsonl'),'utf8').trim().split('\n').slice(-50).map(JSON.parse):[]});
   return json(res,404,{error:'Introuvable'});
  }
  if(req.method!=='POST')return json(res,405,{error:'Méthode refusée'});
  const p=await body(req);
  // Recheck after asynchronous body reads to prevent parallel signing/nonces.
  if(busy)return json(res,409,{error:'Opération en cours'});busy=true;
  try{
   if(req.url==='/rpc'){
    const allowed=new Set(['eth_chainId','eth_blockNumber','eth_getBalance','eth_getBlockByNumber','eth_getTransactionReceipt','eth_getCode']);
    if(!p||!allowed.has(p.method)||!Array.isArray(p.params)||p.params.length>2)return json(res,403,{error:'Méthode RPC refusée'});
    return json(res,200,{jsonrpc:'2.0',id:p.id??null,result:await engine.call(p.method,p.params)});
   }
   const action=req.url.replace('/api/','');if(!['deploy','native','transfer','mint','backup','restore','verify-backup','stop'].includes(action))return json(res,404,{error:'Action inconnue'});
   let result;
   if(action==='verify-backup'){if(!/^backup-\d+\.json$/.test(p.name))throw Error('Nom de sauvegarde invalide');const saved=decodeSnapshot(fs.readFileSync(path.join(DATA,'backups',p.name),'utf8'));result={valid:true,name:p.name,transactions:saved.transactions.length,checkedAt:new Date().toISOString(),scope:'SHA-256, format et déchiffrement DPAPI ; rejeu effectué lors de la restauration'};}
   else if(action==='backup')result=backup();
   else if(action==='restore'){
    if(!/^backup-\d+\.json$/.test(p.name))throw Error('Nom de sauvegarde invalide');
    const saved=decodeSnapshot(fs.readFileSync(path.join(DATA,'backups',p.name),'utf8'));
    const {Engine}=await import('./engine.mjs');const candidate=new Engine();
    try{await candidate.start(saved,false);backup();checkpoint(candidate.saved);}catch(e){await candidate.stop();throw e;}
    const old=engine;engine=candidate;await old.stop();result={restored:p.name};
   }else if(action==='stop'){result={stopping:true};setTimeout(stop,100);}
   else result=await engine.action(action,p);
   log(action,'ok');return json(res,200,result);
  }catch(e){log('request','rejected');return json(res,400,{error:e.message.includes('revert')||e.message.includes('execution reverted')?'Transaction refusée par le contrat (droits, solde ou plafond).':e.message.slice(0,220)});}finally{busy=false;}
 }catch(e){return json(res,400,{error:'Requête invalide ou données indisponibles.'});}
}
async function stop(){if(stopping)return;stopping=true;server.close();await engine?.stop();fs.rmSync(path.join(DATA,'access.json'),{force:true});release?.();process.exit(0);}
try{
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(PORT,'127.0.0.1',resolve)});
 setup();release=acquireLock();
 const {Engine}=await import('./engine.mjs');engine=new Engine();await engine.start();
 atomic(path.join(DATA,'access.json'),JSON.stringify({token,port:PORT,pid:process.pid}));ready=true;log('start','ok');console.log('MTP Blockchain Studio Community V3.1 RC prêt sur '+origin);
 process.on('SIGINT',stop);process.on('SIGTERM',stop);process.on('message',m=>{if(m==='stop')stop()});
}catch(e){console.error('Démarrage refusé : '+e.message.slice(0,220));await engine?.stop();release?.();server.close();process.exitCode=1;}
