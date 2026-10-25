// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Montpellier ECU
import fs from 'node:fs';
import path from 'node:path';
import {Wallet,BrowserProvider,Contract,ContractFactory,parseEther,parseUnits,formatEther,formatUnits,Transaction,getCreateAddress} from 'ethers';
import {ROOT,DATA,CHAIN,ENGINE,seal,unseal,checkpoint,load,diskGuard} from './storage.mjs';
import {compile} from './factory.mjs';
export class Engine{
 async start(override=null,persist=true){
  const {createHardhatRuntimeEnvironment}=await import('hardhat/hre');
  const config=(await import('../hardhat.config.mjs')).default;
  this.hre=await createHardhatRuntimeEnvironment(config,{},ROOT);
  this.connection=await this.hre.network.create('local');
  this.rpc=this.connection.provider;
  this.provider=new BrowserProvider(this.rpc,CHAIN,{cacheTimeout:-1});
  this.saved=override||load();
  if(!this.saved){this.saved={version:2,chainId:CHAIN,engine:ENGINE,vault:seal(Array.from({length:3},()=>Wallet.createRandom().privateKey)),transactions:[],contracts:[],history:[]};}
  this.wallets=unseal(this.saved.vault).map(k=>new Wallet(k,this.provider));
  for(const w of this.wallets)await this.call('hardhat_setBalance',[w.address,'0x'+parseEther('1000').toString(16)]);
  await this.assertChain();
  for(const item of this.saved.transactions){
   const tx=Transaction.from(item.raw);
   if(tx.chainId!==BigInt(CHAIN)||!this.wallets.some(w=>w.address.toLowerCase()===tx.from?.toLowerCase()))throw Error('Journal signé incompatible');
   await this.call('evm_setNextBlockTimestamp',[item.timestamp]);
   const hash=await this.call('eth_sendRawTransaction',[item.raw]);
   const receipt=await this.call('eth_getTransactionReceipt',[hash]);
   if(item.receipt&&item.receipt.transactionHash!==receipt.transactionHash)throw Error('Rejeu divergent');
   item.receipt=receipt;
  }
  if(persist)checkpoint(this.saved);
 }
 async call(method,params=[]){return this.rpc.request({method,params});}
 async assertChain(){if(BigInt(await this.call('eth_chainId'))!==BigInt(CHAIN))throw Error('CHAIN_ID_INCORRECT');}
 async snapshot(){await this.assertChain();const height=Number(await this.call('eth_blockNumber'));const blocks=await Promise.all(Array.from({length:Math.min(8,height+1)},(_,i)=>this.call('eth_getBlockByNumber',['0x'+(height-i).toString(16),true])));const accounts=await Promise.all(this.wallets.map(async w=>({address:w.address,balance:formatEther(BigInt(await this.call('eth_getBalance',[w.address,'latest'])))})));const contracts=await Promise.all(this.saved.contracts.map(async c=>{const token=new Contract(c.address,c.abi,this.provider);return {...c,abi:undefined,source:undefined,bytecode:undefined,totalSupply:formatUnits(await token.totalSupply(),c.decimals),balances:await Promise.all(this.wallets.map(async w=>formatUnits(await token.balanceOf(w.address),c.decimals)))}}));return {transactionCount:this.saved.transactions.length,chainId:CHAIN,height,accounts,contracts,blocks,history:this.saved.transactions.map(({raw,contract,...t})=>t).slice(-100).reverse(),engine:ENGINE,mode:'Démonstration mono-nœud — non destinée à la production',rss:process.memoryUsage().rss,uptime:process.uptime()};}
 async transact(kind,request,account=0,extra={}){
  await this.assertChain();diskGuard();if(this.saved.transactions.length>=10000)throw Error('Limite de démonstration : 10 000 transactions');
  if(!Number.isInteger(account)||account<0||account>2)throw Error('Compte invalide');
  const wallet=this.wallets[account];const from=wallet.address;
  const rpcTx={from,...(request.to?{to:request.to}:{}),data:request.data||'0x',value:'0x'+BigInt(request.value||0).toString(16)};
  const gas=BigInt(await this.call('eth_estimateGas',[rpcTx]));
  const nonce=Number(await this.call('eth_getTransactionCount',[from,'latest']));
  const raw=await wallet.signTransaction({to:request.to,data:request.data||'0x',value:BigInt(request.value||0),nonce,chainId:CHAIN,type:0,gasPrice:2000000000n,gasLimit:gas*12n/10n});
  const timestamp=1792886400+this.saved.transactions.length+1;
  const hash=Transaction.from(raw).hash;
  const item={kind,raw,hash,timestamp,from,to:request.to||getCreateAddress({from,nonce}),...extra};
  const next=structuredClone(this.saved);next.transactions.push(item);if(extra.contract)next.contracts.push(extra.contract);
  // Write-ahead: every acknowledged transaction can be replayed, including an interrupted commit.
  checkpoint(next);this.saved=next;
  try{await this.call('evm_setNextBlockTimestamp',[timestamp]);await this.call('eth_sendRawTransaction',[raw]);const receipt=await this.call('eth_getTransactionReceipt',[hash]);if(receipt.status!=='0x1')throw Error('Transaction rejetée');item.receipt=receipt;next.transactions[next.transactions.length-1]=item;checkpoint(next);return {hash,address:item.to,gasUsed:BigInt(receipt.gasUsed).toString(),feeWei:(BigInt(receipt.gasUsed)*BigInt(receipt.effectiveGasPrice)).toString(),blockNumber:Number(receipt.blockNumber)};}catch(e){this.fatal=true;throw Error('Écriture interrompue : arrêter puis redémarrer pour rejouer le journal.');}
 }
 async action(kind,p){if(this.fatal)throw Error('REDÉMARRAGE_REQUIS');if(!p||typeof p!=='object'||Array.isArray(p))throw Error('Objet JSON requis');
  if(kind==='deploy'){
   if(this.saved.contracts.length>=1000)throw Error('Limite contrats atteinte');
   const artifact=compile(p);const nonce=Number(await this.call('eth_getTransactionCount',[this.wallets[0].address,'latest']));const address=getCreateAddress({from:this.wallets[0].address,nonce});
   const contract={address,name:p.name,symbol:p.symbol,decimals:p.decimals,supply:p.supply,cap:p.cap,mode:p.mode,abi:artifact.abi,source:artifact.source,bytecode:artifact.bytecode};
   const request=await new ContractFactory(artifact.abi,artifact.bytecode).getDeployTransaction();return this.transact('deploy',request,0,{contract});
  }
  if(kind==='native')return this.transact('native',{to:this.wallets[1].address,value:parseEther('1')});
  const c=this.saved.contracts.find(c=>c.address===p.address);if(!c)throw Error('Contrat inconnu');
  if(!['transfer','mint'].includes(kind))throw Error('Opération inconnue');
  if(typeof p.amount!=='string'||!/^\d{1,18}(\.\d{1,18})?$/.test(p.amount))throw Error('Montant invalide');
  const amount=parseUnits(p.amount,c.decimals);if(amount<=0n)throw Error('Montant strictement positif requis');
  const account=p.account??0;if(!Number.isInteger(account)||account<0||account>2)throw Error('Compte invalide');
  if(kind==='mint'&&c.mode!=='capped')throw Error('Mint absent sur offre fixe');
  const token=new Contract(c.address,c.abi,this.provider);const req=await token[kind].populateTransaction(this.wallets[1].address,amount);return this.transact(kind,req,account,{symbol:c.symbol,amount:p.amount});
 }
 async stop(){this.provider?.destroy();await this.connection?.close();}
}

