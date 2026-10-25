// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Montpellier ECU
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const DATA=path.resolve(process.env.MTP_DATA_DIR||path.join(ROOT,'userdata'));
export const CHAIN=2026102502;
export const ENGINE='hardhat-3.21.0';
export function atomic(file,value){const temp=file+'.tmp';const fd=fs.openSync(temp,'w',0o600);try{fs.writeFileSync(fd,value);fs.fsyncSync(fd)}finally{fs.closeSync(fd)}fs.renameSync(temp,file);}
export function protect(mode,buffer){const r=spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command','& { '+fs.readFileSync(path.join(ROOT,'scripts/protect.ps1'),'utf8')+' } '+(mode==='protect'?'protect':'unprotect')],{input:buffer.toString('base64'),encoding:'utf8',windowsHide:true,maxBuffer:64*1024*1024});if(r.status!==0)throw Error('Protection Windows indisponible : utilisateur Windows incorrect ou données altérées.');return Buffer.from(r.stdout.trim(),'base64');}
export function seal(value){return protect('protect',Buffer.from(JSON.stringify(value))).toString('base64')}
export function unseal(value){return JSON.parse(protect('unprotect',Buffer.from(value,'base64')).toString())}
export function diskGuard(dir=DATA,minimum=128*1024*1024,stat=fs.statfsSync){const s=stat(dir);if(s.bavail*s.bsize<minimum)throw Error('Espace disque insuffisant : réserve minimale 128 Mio.');}
export function setup(){fs.mkdirSync(DATA,{recursive:true});fs.mkdirSync(path.join(DATA,'backups'),{recursive:true});const identity=spawnSync('whoami.exe',[],{encoding:'utf8',windowsHide:true}).stdout.trim();const result=spawnSync('icacls.exe',[DATA,'/inheritance:r','/grant:r',identity+':(OI)(CI)F'],{encoding:'utf8',windowsHide:true});if(result.status!==0)throw Error('Impossible de protéger les permissions du dossier de données.');diskGuard();}
export function encodeSnapshot(payload){const body=JSON.stringify(payload);return JSON.stringify({sha256:crypto.createHash('sha256').update(body).digest('hex'),body});}
export function decodeSnapshot(text){if(Buffer.byteLength(text)>64*1024*1024)throw Error('Sauvegarde trop grande');const e=JSON.parse(text);if(typeof e.body!=='string'||crypto.createHash('sha256').update(e.body).digest('hex')!==e.sha256)throw Error('Intégrité de sauvegarde invalide');const s=JSON.parse(e.body);if(s.version!==2||s.chainId!==CHAIN||s.engine!==ENGINE||!Array.isArray(s.transactions)||s.transactions.length>10000||!Array.isArray(s.contracts)||!Array.isArray(s.history)||s.history.length>10000||s.contracts.length>1000)throw Error('Format ou réseau de sauvegarde incompatible');const keys=unseal(s.vault);if(!Array.isArray(keys)||keys.length!==3||keys.some(k=>!/^0x[0-9a-f]{64}$/i.test(k)))throw Error('Clés de démonstration invalides');return s;}
export function checkpoint(s){diskGuard();atomic(path.join(DATA,'checkpoint.json'),encodeSnapshot(s));}
export function load(){const file=path.join(DATA,'checkpoint.json');return fs.existsSync(file)?decodeSnapshot(fs.readFileSync(file,'utf8')):null;}
export function backup(){const s=load();if(!s)throw Error('Aucune chaîne enregistrée');diskGuard();const name='backup-'+Date.now()+'.json';atomic(path.join(DATA,'backups',name),encodeSnapshot(s));return {name,bytes:fs.statSync(path.join(DATA,'backups',name)).size};}
export function acquireLock(){const f=path.join(DATA,'instance.lock');if(fs.existsSync(f)){const pid=Number(fs.readFileSync(f,'utf8'));try{process.kill(pid,0);throw Error('Instance déjà active ou verrou à vérifier.')}catch(e){if(e.code!=='ESRCH')throw e;fs.unlinkSync(f)}}fs.writeFileSync(f,String(process.pid),{flag:'wx'});return ()=>{if(fs.existsSync(f)&&fs.readFileSync(f,'utf8')===String(process.pid))fs.unlinkSync(f)};}
