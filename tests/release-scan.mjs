// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Montpellier ECU
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync,spawnSync} from 'node:child_process';
import Zip from 'adm-zip';
import {ROOT,unseal} from '../src/storage.mjs';
const repo=path.join(ROOT,'repository','mtp-blockchain-studio-community');
const zip=path.join(ROOT,'artifacts','MTP-Blockchain-Studio-Community-V3.1-Windows-x64.zip');
const secrets=new Set(),failures=[],knownPublicDefaults=[];
function walk(dir){if(!fs.existsSync(dir))return [];return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):e.isFile()?[path.join(dir,e.name)]:[])}
const additional=[];
for(const label of ['C','D']){const report=path.join(ROOT,'reports','installation-'+label+'.json');if(fs.existsSync(report))additional.push(...walk(path.join(JSON.parse(fs.readFileSync(report)).destination,'userdata')))}
for(const file of [...walk(path.join(ROOT,'userdata')),...walk(path.join(ROOT,'tests')),...additional]){
 if(path.basename(file)==='checkpoint.json'){
  try{const e=JSON.parse(fs.readFileSync(file,'utf8')),s=JSON.parse(e.body);for(const key of unseal(s.vault)){secrets.add(key);secrets.add(key.slice(2));}secrets.add(s.vault);}catch{}
 }
 if(path.basename(file)==='access.json'){try{secrets.add(JSON.parse(fs.readFileSync(file,'utf8')).token)}catch{}}
}
assert.ok(secrets.size>0,'No local test secrets available for comparison');
const needles=[...secrets].filter(Boolean).map(s=>Buffer.from(s));
const user=(process.env.USERNAME||'').toLowerCase();
const forbiddenRoots=['userdata/','data/','reports/','temp/','.npm-cache/','artifacts/','.git/'];
function inspect(name,data,kind){
 if(forbiddenRoots.some(p=>name.startsWith(p))||['access.json','checkpoint.json'].includes(path.posix.basename(name))||/^\.env(?:\.|$)/.test(path.posix.basename(name)))failures.push({kind,file:name,reason:'Private file or directory'});
 if(needles.some(n=>data.includes(n)))failures.push({kind,file:name,reason:'Generated local secret match'});
 const text=data.toString('utf8');
 if(user.length>=4&&text.toLowerCase().includes(user))failures.push({kind,file:name,reason:'Local operator identifier'});
 if(text.includes('test test test test test test test test test test test junk'))knownPublicDefaults.push({kind,file:name,reason:'Public Hardhat test mnemonic; accounts disabled in app config'});
 if(/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(text))failures.push({kind,file:name,reason:'Private key PEM marker'});
}
const tracked=execFileSync('git',['-C',repo,'ls-files','-z']).toString().split('\0').filter(Boolean);
for(const n of tracked)inspect(n,fs.readFileSync(path.join(repo,n)),'source');
const archive=new Zip(zip);const entries=archive.getEntries().filter(e=>!e.isDirectory);
for(const e of entries)inspect(e.entryName,e.getData(),'portable');
const sourceArchive=new Zip(path.join(ROOT,'artifacts','MTP-Blockchain-Studio-Community-V3.1-Sources.zip'));
const sourceEntries=sourceArchive.getEntries().filter(e=>!e.isDirectory);
assert.deepEqual(sourceEntries.map(e=>e.entryName).sort(),[...tracked].sort());
for(const e of sourceEntries){assert.deepEqual(e.getData(),fs.readFileSync(path.join(repo,e.entryName)));inspect(e.entryName,e.getData(),'sourceArchive')}
assert.equal(execFileSync('git',['-C',repo,'remote']).toString().trim(),'');
const nested=spawnSync('python',[path.join(ROOT,'tests/nested-scan.py')],{cwd:ROOT,input:JSON.stringify({needles:needles.map(n=>n.toString('base64')),operator:user}),encoding:'utf8',windowsHide:true,timeout:600000,maxBuffer:1024*1024});
if(nested.status!==0)failures.push({kind:'nestedSources',reason:'Nested source scan failed; inspect private report',exitCode:nested.status});
console.log(nested.stdout.trim());
const result={nestedSourceScan:nested.status===0?'PASS':'FAIL',status:failures.length?'FAIL':'PASS',sourceFiles:tracked.length,sourceArchiveFiles:sourceEntries.length,portableFiles:entries.length,generatedSecretsCompared:needles.length,failures,knownPublicDefaults,gitRemotes:0,scope:'Content scan of tracked source and both complete ZIPs against generated test secrets, operator identifier, forbidden paths and PEM markers; source archive bytes equal tracked files; not a proof against every unknown credential format'};
fs.writeFileSync(path.join(ROOT,'reports','release-scan.json'),JSON.stringify(result,null,2));
console.log(JSON.stringify(result,null,2));
assert.equal(failures.length,0,'Release scan findings must be resolved');
