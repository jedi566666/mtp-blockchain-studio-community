// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Montpellier ECU
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
let compilerVersion;
function compilerCommand(args,input){
 const result=spawnSync(process.execPath,[path.join(root,'node_modules/solc/solc.js'),...args],{cwd:root,input,encoding:'utf8',windowsHide:true,timeout:60000,maxBuffer:16*1024*1024});
 if(result.error||result.status!==0)throw Error('Compilation locale impossible : '+(result.error?.message||result.stderr||'code '+result.status));
 return result.stdout;
}
export const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export function compile(p){
 const {name,symbol,decimals=18,supply,mode='fixed',cap=supply}=p;
 if(typeof name!=='string'||! /^[A-Za-z0-9 -]{1,40}$/.test(name)||typeof symbol!=='string'||! /^[A-Z0-9]{1,10}$/.test(symbol))throw Error('Nom ASCII 1–40 caractères et symbole A–Z/0–9 requis.');
 if(!Number.isInteger(decimals)||decimals<0||decimals>18||!['fixed','capped'].includes(mode)||!/^\d{1,18}$/.test(String(supply))||!/^\d{1,18}$/.test(String(cap))||BigInt(supply)<=0n||BigInt(cap)<BigInt(supply))throw Error('Offre, plafond ou décimales invalides.');
 const source=`// SPDX-License-Identifier: MIT\npragma solidity ^0.8.30;\nimport "@openzeppelin/contracts/token/ERC20/ERC20.sol";\n${mode==='capped'?'import "@openzeppelin/contracts/access/Ownable.sol";':''}\ncontract DemoToken is ERC20 ${mode==='capped'?', Ownable':''} {\n constructor() ERC20("${name}","${symbol}") ${mode==='capped'?'Ownable(msg.sender)':''} { _mint(msg.sender, ${supply} * 10 ** ${decimals}); }\n function decimals() public pure override returns(uint8){return ${decimals};}\n ${mode==='capped'?`uint256 public constant cap = ${cap} * 10 ** ${decimals};\n function mint(address to,uint256 amount) external onlyOwner {require(totalSupply()+amount<=cap,"Cap exceeded");_mint(to,amount);}`:''}\n}`;
 const input={language:'Solidity',sources:{'DemoToken.sol':{content:source}},settings:{evmVersion:'shanghai',optimizer:{enabled:true,runs:200},outputSelection:{'*':{'*':['abi','evm.bytecode']}}}};
 // Invoke the unmodified GPL compiler as a separate command-line tool using its standard JSON interface.
 const response=compilerCommand(['--standard-json','--base-path',path.join(root,'node_modules')],JSON.stringify(input));
 const jsonStart=response.indexOf('{');if(jsonStart<0)throw Error('Réponse du compilateur invalide');
 const output=JSON.parse(response.slice(jsonStart));
 compilerVersion??=compilerCommand(['--version']).trim();
 const errors=output.errors?.filter(e=>e.severity==='error');if(errors?.length)throw Error(errors.map(e=>e.formattedMessage).join('\n'));
 const c=output.contracts['DemoToken.sol'].DemoToken;return {source,abi:c.abi,bytecode:c.evm.bytecode.object,parameters:p,compiler:compilerVersion};
}
