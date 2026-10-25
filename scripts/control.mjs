// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Montpellier ECU
import fs from 'node:fs';import path from 'node:path';import {spawn} from 'node:child_process';import {ROOT,DATA} from '../src/storage.mjs';
const command=process.argv[2]||'start';process.chdir(ROOT);fs.mkdirSync(DATA,{recursive:true});
const delay=ms=>new Promise(r=>setTimeout(r,ms));
function access(){return JSON.parse(fs.readFileSync(path.join(DATA,'access.json'),'utf8'))}
async function request(endpoint){const a=access();const r=await fetch(`http://127.0.0.1:${a.port}${endpoint}`,{method:endpoint==='/api/stop'?'POST':'GET',headers:{Authorization:'Bearer '+a.token,'Content-Type':'application/json'},...(endpoint==='/api/stop'?{body:'{}'}:{}),signal:AbortSignal.timeout(4000)});if(!r.ok)throw Error('Service non disponible');return r.json();}
async function open(){const a=access();await request('/api/state');if(process.env.MTP_NO_OPEN!=='1'){const p=spawn('powershell.exe',['-NoProfile','-NonInteractive','-Command','Start-Process $env:MTP_OPEN_URL'],{windowsHide:true,stdio:'ignore',env:{...process.env,MTP_OPEN_URL:`http://127.0.0.1:${a.port}/#access=${a.token}`}});p.unref();}console.log(`Studio disponible sur http://127.0.0.1:${a.port} — démonstration locale uniquement.`);}
try{
 if(command==='stop'){await request('/api/stop');console.log('Arrêt propre demandé.');}
 else if(command==='open')await open();
 else if(command==='start'){
  let active=false;try{await request('/api/state');active=true}catch{}
  if(!active){const out=fs.openSync(path.join(DATA,'server.log'),'a');const p=spawn(process.execPath,[path.join(ROOT,'src/server.mjs')],{cwd:ROOT,detached:true,windowsHide:true,stdio:['ignore',out,out],env:process.env});p.unref();fs.closeSync(out);let ready=false;for(let i=0;i<80;i++){await delay(250);try{await request('/api/state');ready=true;break}catch{}}if(!ready)throw Error('Démarrage impossible : consulter userdata/server.log.');}
  await open();
 }else throw Error('Commande inconnue');
}catch(e){console.error(e.message);process.exitCode=1;}
